require('dotenv').config();

const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');

const app = express();
const PORT = 3000;
const SECRET_KEY = process.env.SECRET_KEY || 'my_secret_key_12345';

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false,
}));

// =====================================================
// محدودیت کلی API
// =====================================================

const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 200,
    message: { success: false, message: 'تعداد درخواست‌ها زیاد است. کمی صبر کنید.' }
});

app.use('/api/', apiLimiter);

// =====================================================
// محدودیت ویژه صفحه لاگین
// =====================================================

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 20,
    message: { success: false, message: 'تلاش بیش از حد. لطفاً ۱۵ دقیقه صبر کنید.' }
});

app.use('/api/login', loginLimiter);

// =====================================================
// سیستم قفل موقت پس از ۵ تلاش ناموفق
// =====================================================

let loginAttempts = {};

function isLoginBlocked(phone) {
    const record = loginAttempts[phone];
    if (!record) return false;
    if (record.blockedUntil && Date.now() < record.blockedUntil) return true;
    if (record.blockedUntil && Date.now() >= record.blockedUntil) delete loginAttempts[phone];
    return false;
}

function recordLoginFailure(phone) {
    if (!loginAttempts[phone]) loginAttempts[phone] = { count: 0, blockedUntil: null };
    loginAttempts[phone].count += 1;
    if (loginAttempts[phone].count >= 5) {
        loginAttempts[phone].blockedUntil = Date.now() + 15 * 60 * 1000;
        loginAttempts[phone].count = 0;
    }
}

function clearLoginAttempts(phone) {
    delete loginAttempts[phone];
}

// =====================================================
// پوشه‌های اصلی
// =====================================================

const DATA_DIR = path.join(__dirname, 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const USERS_DATA_DIR = path.join(DATA_DIR, 'users_data');

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(USERS_DATA_DIR)) fs.mkdirSync(USERS_DATA_DIR, { recursive: true });

// =====================================================
// توابع عمومی فایل‌ها
// =====================================================

function readUsers() {
    try { return JSON.parse(fs.readFileSync(USERS_FILE, 'utf8')); } catch { return {}; }
}

function writeUsers(users) {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

function getUserFolder(phone) {
    if (!phone) return null;
    const folder = path.join(USERS_DATA_DIR, phone);
    if (!fs.existsSync(folder)) {
        fs.mkdirSync(folder, { recursive: true });
        fs.writeFileSync(path.join(folder, 'customers.json'), '[]');
        fs.writeFileSync(path.join(folder, 'finance.json'), JSON.stringify({
            sales: [], expenses: [], returns: [], wages: [], invoices: []
        }, null, 2));
        fs.writeFileSync(path.join(folder, 'warehouse.json'), JSON.stringify({
            items: [], movements: []
        }, null, 2));
    }
    const uploads = path.join(folder, 'uploads', 'invoices');
    if (!fs.existsSync(uploads)) fs.mkdirSync(uploads, { recursive: true });
    return folder;
}

function readUserData(phone, file) {
    if (!phone) return {};
    const folder = getUserFolder(phone);
    try {
        const data = JSON.parse(fs.readFileSync(path.join(folder, file), 'utf8'));
        if (file === 'finance.json') {
            if (!data.sales) data.sales = [];
            if (!data.expenses) data.expenses = [];
            if (!data.returns) data.returns = [];
            if (!data.wages) data.wages = [];
            if (!data.invoices) data.invoices = [];
        }
        if (file === 'warehouse.json') {
            if (!data.items) data.items = [];
            if (!data.movements) data.movements = [];
        }
        return data;
    } catch {
        if (file === 'customers.json') return [];
        if (file === 'finance.json') return { sales: [], expenses: [], returns: [], wages: [], invoices: [] };
        if (file === 'warehouse.json') return { items: [], movements: [] };
        return {};
    }
}

function writeUserData(phone, file, data) {
    if (!phone) return;
    const folder = getUserFolder(phone);
    fs.writeFileSync(path.join(folder, file), JSON.stringify(data, null, 2));
}

// =====================================================
// احراز هویت (با JWT)
// =====================================================

function authMiddleware(req, res, next) {
    const authHeader = req.headers['authorization'];
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ success: false, message: 'وارد نشده‌اید' });
    }
    const token = authHeader.split(' ')[1];
    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        req.phone = decoded.phone;
        next();
    } catch (error) {
        return res.status(401).json({ success: false, message: 'توکن نامعتبر است. لطفاً دوباره وارد شوید.' });
    }
}

// =====================================================
// تنظیمات آپلود عکس فاکتور
// =====================================================

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const phone = req.phone;
        if (!phone) return cb(new Error('کاربر وارد نشده است'), null);
        const folder = path.join(USERS_DATA_DIR, phone, 'uploads', 'invoices');
        if (!fs.existsSync(folder)) fs.mkdirSync(folder, { recursive: true });
        cb(null, folder);
    },
    filename: function (req, file, cb) {
        const originalName = file.originalname.replace(/\s/g, '_').replace(/[^\w\u0600-\u06FF.\-]/g, '_');
        cb(null, Date.now() + '-' + originalName);
    }
});

const upload = multer({ storage: storage, limits: { fileSize: 5 * 1024 * 1024 } });

// =====================================================
// API ورود
// =====================================================

app.post('/api/login', (req, res) => {
    const { phone, password } = req.body;
    if (!phone || !password) return res.status(400).json({ success: false, message: 'لطفاً همه فیلدها را پر کنید.' });
    if (isLoginBlocked(phone)) return res.status(429).json({ success: false, message: 'این شماره به دلیل تلاش‌های ناموفق به مدت ۱۵ دقیقه قفل شده است.' });
    const users = readUsers();
    if (!users[phone]) { recordLoginFailure(phone); return res.status(401).json({ success: false, message: 'شماره موبایل یا رمز اشتباه است' }); }
    const user = users[phone];
    if (!bcrypt.compareSync(password, user.password)) { recordLoginFailure(phone); return res.status(401).json({ success: false, message: 'شماره موبایل یا رمز اشتباه است' }); }
    clearLoginAttempts(phone);
    const token = jwt.sign({ phone }, SECRET_KEY, { expiresIn: '7d' });
    res.json({ success: true, message: 'ورود موفق', token, user: { phone, name: user.name, isAdmin: user.isAdmin || false } });
});

app.post('/api/logout', (req, res) => res.json({ success: true, message: 'خروج موفق' }));

app.get('/api/session', authMiddleware, (req, res) => {
    const users = readUsers();
    const user = users[req.phone];
    if (!user) return res.status(404).json({ success: false, message: 'کاربر پیدا نشد' });
    res.json({ success: true, user: { phone: req.phone, name: user.name, isAdmin: user.isAdmin || false } });
});

// =====================================================
// مدیریت کاربران (فقط ادمین)
// =====================================================

app.get('/api/admin/users', authMiddleware, (req, res) => {
    const users = readUsers();
    if (!users[req.phone] || !users[req.phone].isAdmin) return res.status(403).json({ success: false, message: 'دسترسی ندارید' });
    const list = Object.keys(users).map(phone => ({ phone, name: users[phone].name, isAdmin: users[phone].isAdmin || false, createdAt: users[phone].createdAt || new Date().toISOString() }));
    res.json({ success: true, data: list });
});

app.post('/api/admin/users', authMiddleware, (req, res) => {
    const users = readUsers();
    if (!users[req.phone] || !users[req.phone].isAdmin) return res.status(403).json({ success: false, message: 'دسترسی ندارید' });
    const { phone, name, password, isAdmin } = req.body;
    if (!phone || !name || !password) return res.status(400).json({ success: false, message: 'اطلاعات کامل نیست' });
    if (users[phone]) return res.status(400).json({ success: false, message: 'این شماره قبلاً ثبت شده' });
    users[phone] = { name, password: bcrypt.hashSync(password, 10), isAdmin: isAdmin || false, createdAt: new Date().toISOString() };
    writeUsers(users);
    getUserFolder(phone);
    res.json({ success: true, message: 'کاربر اضافه شد' });
});

app.put('/api/admin/users/:phone', authMiddleware, (req, res) => {
    const users = readUsers();
    if (!users[req.phone] || !users[req.phone].isAdmin) return res.status(403).json({ success: false, message: 'دسترسی ندارید' });
    const phone = req.params.phone;
    if (!users[phone]) return res.status(404).json({ success: false, message: 'کاربر پیدا نشد' });
    if (phone === process.env.ADMIN_PHONE) return res.status(400).json({ success: false, message: 'ادمین اصلی قابل ویرایش نیست' });
    const { name, password } = req.body;
    if (name) users[phone].name = name;
    if (password) users[phone].password = bcrypt.hashSync(password, 10);
    writeUsers(users);
    res.json({ success: true, message: 'کاربر ویرایش شد' });
});

app.delete('/api/admin/users/:phone', authMiddleware, (req, res) => {
    const users = readUsers();
    if (!users[req.phone] || !users[req.phone].isAdmin) return res.status(403).json({ success: false, message: 'دسترسی ندارید' });
    const phone = req.params.phone;
    if (phone === process.env.ADMIN_PHONE) return res.status(400).json({ success: false, message: 'ادمین اصلی قابل حذف نیست' });
    if (!users[phone]) return res.status(404).json({ success: false, message: 'کاربر پیدا نشد' });
    delete users[phone];
    writeUsers(users);
    const folder = path.join(USERS_DATA_DIR, phone);
    if (fs.existsSync(folder)) fs.rmSync(folder, { recursive: true, force: true });
    res.json({ success: true, message: 'کاربر حذف شد' });
});

// =====================================================
// API مشتری‌ها
// =====================================================

app.get('/api/customers', authMiddleware, (req, res) => {
    const data = readUserData(req.phone, 'customers.json');
    res.json({ success: true, data });
});

app.post('/api/customers', authMiddleware, (req, res) => {
    const data = req.body;
    if (!Array.isArray(data)) return res.status(400).json({ success: false, message: 'داده باید آرایه باشد' });
    writeUserData(req.phone, 'customers.json', data);
    res.json({ success: true, message: 'ذخیره شد' });
});

// =====================================================
// API مالی
// =====================================================

app.get('/api/finance', authMiddleware, (req, res) => {
    const data = readUserData(req.phone, 'finance.json');
    res.json({ success: true, data });
});

app.post('/api/finance', authMiddleware, (req, res) => {
    const data = req.body;
    if (!data) return res.status(400).json({ success: false, message: 'داده ارسال نشده' });
    if (!Array.isArray(data.invoices)) data.invoices = [];
    if (!Array.isArray(data.sales)) data.sales = [];
    if (!Array.isArray(data.expenses)) data.expenses = [];
    if (!Array.isArray(data.returns)) data.returns = [];
    if (!Array.isArray(data.wages)) data.wages = [];
    writeUserData(req.phone, 'finance.json', data);
    res.json({ success: true, message: 'ذخیره شد' });
});

// =====================================================
// ثبت تراکنش مالی دستی
// =====================================================

app.post('/api/finance/:type', authMiddleware, (req, res) => {
    try {
        const { type } = req.params;
        const { amount, description, date } = req.body;
        if (!['sales', 'expenses', 'returns', 'wages'].includes(type)) return res.status(400).json({ success: false, message: 'نوع مالی نامعتبر است' });
        const finance = readUserData(req.phone, 'finance.json');
        if (!finance[type]) finance[type] = [];
        const newItem = { id: Date.now(), amount: Number(amount), description: description || '', date: date || new Date().toLocaleDateString('fa-IR'), createdAt: new Date().toISOString() };
        finance[type].push(newItem);
        writeUserData(req.phone, 'finance.json', finance);
        res.json({ success: true, message: 'آیتم مالی اضافه شد', data: newItem });
    } catch (error) {
        console.error('خطا در اضافه کردن آیتم مالی:', error);
        res.status(500).json({ success: false, message: 'خطا در اضافه کردن آیتم مالی' });
    }
});

// =====================================================
// حذف تراکنش مالی دستی
// =====================================================

app.delete('/api/finance/:type/:id', authMiddleware, (req, res) => {
    try {
        const { type, id } = req.params;
        if (!['sales', 'expenses', 'returns', 'wages'].includes(type)) return res.status(400).json({ success: false, message: 'نوع مالی نامعتبر است' });
        const finance = readUserData(req.phone, 'finance.json');
        if (!finance[type]) finance[type] = [];
        const initialLength = finance[type].length;
        finance[type] = finance[type].filter(item => String(item.id) !== String(id));
        if (finance[type].length === initialLength) return res.status(404).json({ success: false, message: 'آیتم مالی پیدا نشد' });
        writeUserData(req.phone, 'finance.json', finance);
        res.json({ success: true, message: 'آیتم مالی حذف شد' });
    } catch (error) {
        console.error('خطا در حذف آیتم مالی:', error);
        res.status(500).json({ success: false, message: 'خطا در حذف آیتم مالی' });
    }
});

// =====================================================
// API انبار
// =====================================================

app.get('/api/warehouse', authMiddleware, (req, res) => {
    const data = readUserData(req.phone, 'warehouse.json');
    res.json({ success: true, data });
});

app.post('/api/warehouse', authMiddleware, (req, res) => {
    const data = req.body;
    if (!data) return res.status(400).json({ success: false, message: 'داده ارسال نشده' });
    if (!Array.isArray(data.items)) data.items = [];
    if (!Array.isArray(data.movements)) data.movements = [];
    writeUserData(req.phone, 'warehouse.json', data);
    res.json({ success: true, message: 'ذخیره شد' });
});

// =====================================================
// آپلود عکس
// =====================================================

app.post('/api/upload', authMiddleware, upload.single('image'), (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ success: false, message: 'عکسی ارسال نشد' });
        const url = `/data/users_data/${req.phone}/uploads/invoices/${req.file.filename}`;
        res.json({ success: true, url, fileName: req.file.filename });
    } catch (error) {
        console.error('خطا در آپلود عکس:', error);
        if (error.code === 'LIMIT_FILE_SIZE') return res.status(400).json({ success: false, message: 'حجم عکس نباید بیشتر از ۵ مگابایت باشد.' });
        res.status(500).json({ success: false, message: 'خطا در آپلود عکس' });
    }
});

app.post('/api/delete-invoice-image', authMiddleware, (req, res) => {
    try {
        const { fileName } = req.body;
        if (!fileName) return res.status(400).json({ success: false, message: 'نام فایل ارسال نشده' });
        const filePath = path.join(USERS_DATA_DIR, req.phone, 'uploads', 'invoices', path.basename(fileName));
        if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
        res.json({ success: true, message: 'عکس حذف شد' });
    } catch (error) {
        console.error('خطا در حذف عکس:', error);
        res.status(500).json({ success: false, message: 'خطا در حذف عکس' });
    }
});

// =====================================================
// حذف کامل فاکتور
// =====================================================

app.delete('/api/invoices/:id', authMiddleware, (req, res) => {
    try {
        const invoiceId = req.params.id;
        const phone = req.phone;
        let customers = readUserData(phone, 'customers.json');
        if (!Array.isArray(customers)) customers = [];
        let found = false;
        let invoiceImages = [];
        customers = customers.map(customer => {
            if (Array.isArray(customer.invoices)) {
                const beforeLength = customer.invoices.length;
                const invoiceToRemove = customer.invoices.find(inv => String(inv.id) === String(invoiceId));
                if (invoiceToRemove && Array.isArray(invoiceToRemove.images)) invoiceImages = invoiceToRemove.images;
                customer.invoices = customer.invoices.filter(inv => String(inv.id) !== String(invoiceId));
                if (customer.invoices.length !== beforeLength) {
                    found = true;
                    customer.invoices.sort((a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0));
                    customer.invoices.forEach((inv, index) => inv.invoiceNumber = String(index + 1));
                }
            }
            return customer;
        });
        if (found) {
            writeUserData(phone, 'customers.json', customers);
        }
        if (invoiceImages.length) {
            for (const image of invoiceImages) {
                if (image && image.url) {
                    try {
                        const fileName = image.url.split('/').pop();
                        if (fileName) {
                            const filePath = path.join(USERS_DATA_DIR, phone, 'uploads', 'invoices', path.basename(fileName));
                            if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
                        }
                    } catch (err) { console.error('خطا در حذف عکس:', err); }
                }
            }
        }

        // حذف از مالی حتی اگر در مشتری‌ها یافت نشد
        let finance = readUserData(phone, 'finance.json');
        let financeFound = false;
        if (finance) {
            const initialInvoiceCount = Array.isArray(finance.invoices) ? finance.invoices.length : 0;
            if (Array.isArray(finance.invoices)) finance.invoices = finance.invoices.filter(inv => String(inv.id) !== String(invoiceId));
            if (Array.isArray(finance.sales)) finance.sales = finance.sales.filter(item => String(item.invoiceId) !== String(invoiceId));
            if (Array.isArray(finance.returns)) finance.returns = finance.returns.filter(item => String(item.invoiceId) !== String(invoiceId));
            if (finance.invoices && finance.invoices.length !== initialInvoiceCount) financeFound = true;
            writeUserData(phone, 'finance.json', finance);
        }

        if (!found && !financeFound) {
            return res.status(404).json({ success: false, message: 'فاکتور پیدا نشد' });
        }

        res.json({ success: true, message: 'فاکتور با موفقیت حذف شد' });
    } catch (error) {
        console.error('خطا در حذف فاکتور:', error);
        res.status(500).json({ success: false, message: 'خطا در حذف فاکتور' });
    }
});

// =====================================================
// حذف مشتری با همه فاکتورها
// =====================================================

app.delete('/api/customers/:id', authMiddleware, (req, res) => {
    try {
        const customerId = req.params.id;
        const phone = req.phone;
        let customers = readUserData(phone, 'customers.json');
        if (!Array.isArray(customers)) return res.status(404).json({ success: false, message: 'مشتری پیدا نشد' });
        const customerIndex = customers.findIndex(c => String(c.id) === String(customerId));
        if (customerIndex === -1) return res.status(404).json({ success: false, message: 'مشتری پیدا نشد' });
        const customer = customers[customerIndex];
        const invoices = Array.isArray(customer.invoices) ? customer.invoices : [];
        const invoiceIds = invoices.map(inv => String(inv.id));

        // حذف عکس‌های فاکتور از دیسک
        for (const invoice of invoices) {
            if (Array.isArray(invoice.images) && invoice.images.length) {
                for (const image of invoice.images) {
                    if (image && image.url) {
                        try {
                            const fileName = image.url.split('/').pop();
                            if (fileName) {
                                const filePath = path.join(USERS_DATA_DIR, phone, 'uploads', 'invoices', path.basename(fileName));
                                if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
                            }
                        } catch (err) { console.error('خطا در حذف عکس:', err); }
                    }
                }
            }
        }

        // حذف مشتری
        customers.splice(customerIndex, 1);
        writeUserData(phone, 'customers.json', customers);

        // به‌روزرسانی مالی: علامت‌گذاری فاکتورها به عنوان یتیم
        if (invoiceIds.length) {
            let finance = readUserData(phone, 'finance.json');
            if (finance) {
                if (Array.isArray(finance.invoices)) {
                    finance.invoices.forEach(inv => {
                        if (invoiceIds.includes(String(inv.id))) {
                            inv.isOrphan = true;
                            // حفظ customerName برای نمایش در صورت نیاز، اما مشتری حذف شده است
                            // می‌توان customerId را null کرد
                            inv.customerId = null;
                        }
                    });
                }
                // همچنین آیتم‌های sales/returns مرتبط (اگر وجود دارد) را دست نزن، اما آن‌ها احتمالاً وجود ندارند
                writeUserData(phone, 'finance.json', finance);
            }
        }

        res.json({ success: true, message: 'مشتری حذف شد. فاکتورهای او در مدیریت مالی باقی ماند.', deletedInvoices: invoiceIds.length });
    } catch (error) {
        console.error('خطا در حذف مشتری:', error);
        res.status(500).json({ success: false, message: 'خطا در حذف مشتری' });
    }
});

// =====================================================
// سرویس فایل‌های استاتیک
// =====================================================

app.use('/data/users_data', (req, res, next) => {
    if (req.path.endsWith('.json')) return res.status(403).json({ success: false, message: 'دسترسی غیرمجاز' });
    next();
}, express.static(USERS_DATA_DIR));

app.use((req, res, next) => {
    if (req.path.startsWith('/data') || req.path.startsWith('/backup')) return res.status(403).json({ success: false, message: 'دسترسی غیرمجاز' });
    next();
});

app.use(express.static(path.join(__dirname, 'public')));

// =====================================================
// بکاپ روزانه
// =====================================================

const BACKUP_DIR = path.join(__dirname, 'backup');

function createBackup() {
    try {
        if (!fs.existsSync(BACKUP_DIR)) fs.mkdirSync(BACKUP_DIR, { recursive: true });
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const backupFolder = path.join(BACKUP_DIR, 'backup-' + timestamp);
        fs.cpSync(DATA_DIR, backupFolder, { recursive: true });
        console.log('✅ بکاپ جدید ساخته شد:', backupFolder);
        const backups = fs.readdirSync(BACKUP_DIR).filter(name => name.startsWith('backup-'));
        if (backups.length > 5) {
            backups.sort();
            const oldOnes = backups.slice(0, backups.length - 5);
            oldOnes.forEach(old => fs.rmSync(path.join(BACKUP_DIR, old), { recursive: true, force: true }));
        }
    } catch (error) {
        console.error('❌ خطا در ساخت بکاپ:', error);
    }
}

setInterval(createBackup, 24 * 60 * 60 * 1000);

// =====================================================
// اجرای سرور
// =====================================================

app.listen(PORT, () => {
    console.log('====================================');
    console.log('🚀 پیوما | باشگاه مشتریان');
    console.log(`📡 http://localhost:${PORT}`);
    console.log('====================================');
});

// =====================================================
// ایجاد ادمین اصلی
// =====================================================

const users = readUsers();
const adminPhone = process.env.ADMIN_PHONE || '09934499039';
const adminPassword = process.env.ADMIN_PASSWORD || 'Zareia109';
const adminName = process.env.ADMIN_NAME || 'ادمین';

if (!users[adminPhone]) {
    users[adminPhone] = {
        name: adminName,
        password: bcrypt.hashSync(adminPassword, 10),
        isAdmin: true,
        createdAt: new Date().toISOString()
    };
    writeUsers(users);
    getUserFolder(adminPhone);
    console.log(`✅ ادمین اصلی: ${adminPhone}`);
}