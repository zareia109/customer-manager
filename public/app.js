// =====================================================
// ╔══════════════════════════════════════════════════════════╗
// ║              بخش ۱: متغیرهای اصلی                     ║
// ╚══════════════════════════════════════════════════════════╝
// =====================================================

let customers = [];
let map = null;
let markers = {};
let selectedCustomerId = null;
let editingCustomerId = null;
let selectingLocation = false;
let selectedLocation = null;
let invoiceEditingId = null;
let invoiceCustomerId = null;
let invoiceImages = [];
let invoiceRemovedImages = [];
let locationPickerMap = null;
let locationPickerMarker = null;
let tempLocation = null;
let warehouseData = { items: [], movements: [] };

// =====================================================
// ╔══════════════════════════════════════════════════════════╗
// ║              بخش ۲: انواع مشتری و توکن                ║
// ╚══════════════════════════════════════════════════════════╝
// =====================================================

const customerTypes = {
    male: { name: "مشتری", icon: "👤" },
    female: { name: "مشتری", icon: "👤" },
    bakery: { name: "شیرینی", icon: "🍰" },
    flower: { name: "گل", icon: "🌸" },
    birthday: { name: "تم تولد", icon: "🎂" },
    cafe: { name: "کافه", icon: "☕" },
    grocery: { name: "بقال", icon: "🥫" },
    supermarket: { name: "سوپرمارکت", icon: "🛒" },
    carpenter: { name: "نجار", icon: "🪚" },
    blacksmith: { name: "آهنگر", icon: "⚒️" },
    baker: { name: "نانوا", icon: "🥖" },
    barber: { name: "آرایشگر", icon: "💈" },
    tailor: { name: "خیاط", icon: "🧵" },
    shoemaker: { name: "کفاش", icon: "👞" },
    electrician: { name: "برق‌کار", icon: "⚡" },
    plumber: { name: "لوله‌کش", icon: "🔧" },
    mechanic: { name: "مکانیک", icon: "🔩" },
    painter: { name: "نقاش ساختمان", icon: "🎨" },
    doctor: { name: "پزشک", icon: "🩺" },
    dentist: { name: "دندانپزشک", icon: "🦷" },
    pharmacy: { name: "داروخانه", icon: "💊" },
    restaurant: { name: "رستوران", icon: "🍽️" },
    fastfood: { name: "فست‌فود", icon: "🍔" },
    pizzeria: { name: "پیتزا", icon: "🍕" },
    kebab: { name: "کبابی", icon: "🍢" },
    icecream: { name: "بستنی", icon: "🍦" },
    juice: { name: "آبمیوه", icon: "🥤" },
    confectionery: { name: "قنادی", icon: "🍬" },
    clothing: { name: "پوشاک", icon: "👕" },
    shoes: { name: "کفش", icon: "👟" },
    bags: { name: "کیف و کفش", icon: "👜" },
    jewelry: { name: "طلا و جواهر", icon: "💍" },
    watch: { name: "ساعت", icon: "⌚" },
    electronics: { name: "لوازم الکترونیکی", icon: "📱" },
    mobile: { name: "موبایل", icon: "📲" },
    computer: { name: "کامپیوتر", icon: "💻" },
    hardware: { name: "ابزارفروشی", icon: "🔨" },
    paint: { name: "رنگ‌فروشی", icon: "🖌️" },
    building: { name: "مصالح ساختمانی", icon: "🧱" },
    realestate: { name: "املاک", icon: "🏠" },
    travel: { name: "آژانس مسافرتی", icon: "✈️" },
    hotel: { name: "هتل", icon: "🏨" },
    gym: { name: "باشگاه ورزشی", icon: "🏋️" },
    beauty: { name: "سالن زیبایی", icon: "💅" },
    spa: { name: "اسپا", icon: "🌿" },
    laundry: { name: "خشکشویی", icon: "👔" },
    garage: { name: "گاراژ", icon: "🚗" },
    carwash: { name: "کارواش", icon: "🚿" },
    stationery: { name: "نوشت‌افزار", icon: "✏️" },
    bookstore: { name: "کتاب‌فروشی", icon: "📚" },
    tobacco: { name: "دخانیات", icon: "🚬" },
    pet: { name: "پت‌شاپ", icon: "🐾" },
    veterinarian: { name: "دامپزشک", icon: "🐕" },
    optician: { name: "عینک‌فروشی", icon: "👓" },
    photography: { name: "عکاسی", icon: "📷" },
    printing: { name: "چاپ و کپی", icon: "🖨️" },
    advertising: { name: "تبلیغات", icon: "📢" },
    lawyer: { name: "وکیل", icon: "⚖️" },
    accountant: { name: "حسابدار", icon: "📊" },
    bank: { name: "بانک", icon: "🏦" },
    insurance: { name: "بیمه", icon: "🛡️" },
    tax: { name: "مالیات", icon: "🧾" },
    notary: { name: "دفتر اسناد رسمی", icon: "📜" },
    shipping: { name: "باربری", icon: "🚚" },
    courier: { name: "پیک", icon: "🛵" },
    taxi: { name: "تاکسی", icon: "🚕" },
    bus: { name: "اتوبوس", icon: "🚌" },
    truck: { name: "کامیون", icon: "🚛" },
    farmer: { name: "کشاورز", icon: "🌾" },
    gardener: { name: "باغبان", icon: "🌻" },
    butcher: { name: "قصاب", icon: "🥩" },
    chicken: { name: "مرغ‌فروشی", icon: "🍗" },
    fish: { name: "ماهی‌فروشی", icon: "🐟" },
    dairy: { name: "لبنیات", icon: "🥛" },
    nuts: { name: "خشکبار", icon: "🥜" },
    spices: { name: "عطاری", icon: "🌶️" },
    vegetables: { name: "میوه و سبزیجات", icon: "🥦" },
    flowershop: { name: "گل‌فروشی", icon: "💐" },
    perfumery: { name: "عطرفروشی", icon: "🌺" },
    cosmetics: { name: "لوازم آرایشی", icon: "💄" },
    sanitary: { name: "بهداشتی", icon: "🧻" },
    homeappliance: { name: "لوازم خانگی", icon: "🧺" },
    furniture: { name: "مبلمان", icon: "🛋️" },
    mattress: { name: "تشک", icon: "🛏️" },
    curtain: { name: "پرده", icon: "🪟" },
    carpet: { name: "فرش", icon: "🧶" },
    dishes: { name: "ظروف", icon: "🍽️" },
    kitchen: { name: "لوازم آشپزخانه", icon: "🍳" },
    tiles: { name: "کاشی و سرامیک", icon: "🧱" },
    flooring: { name: "کفپوش", icon: "🪵" },
    door: { name: "درب و پنجره", icon: "🚪" },
    welding: { name: "جوشکار", icon: "🔥" },
    tailor2: { name: "خیاط زنانه", icon: "🧵" },
    menclothing: { name: "لباس مردانه", icon: "👔" },
    womenclothing: { name: "لباس زنانه", icon: "👗" },
    baby: { name: "سیسمونی", icon: "🍼" },
    toy: { name: "اسباب‌بازی", icon: "🧸" },
    sport: { name: "لوازم ورزشی", icon: "⚽" },
    musical: { name: "ساز", icon: "🎸" },
    art: { name: "لوازم هنری", icon: "🎨" },
    antique: { name: "عتیقه", icon: "🏺" },
    handicraft: { name: "صنایع دستی", icon: "🧵" },
    stone: { name: "سنگ‌فروشی", icon: "🪨" },
    construction: { name: "پیمانکار ساختمان", icon: "🏗️" },
    engineer: { name: "مهندس", icon: "📐" },
    architect: { name: "معمار", icon: "📏" },
    school: { name: "مدرسه", icon: "🏫" },
    university: { name: "دانشگاه", icon: "🎓" },
    institute: { name: "آموزشگاه", icon: "📖" },
    language: { name: "آموزش زبان", icon: "🌐" },
    music: { name: "آموزش موسیقی", icon: "🎵" },
    driving: { name: "آموزش رانندگی", icon: "🚗" },
    cooking: { name: "آموزش آشپزی", icon: "👨‍🍳" },
    computer2: { name: "آموزش کامپیوتر", icon: "💻" },
    martial: { name: "باشگاه رزمی", icon: "🥋" },
    yoga: { name: "یوگا", icon: "🧘" },
    swimming: { name: "استخر", icon: "🏊" },
    football: { name: "آکادمی فوتبال", icon: "⚽" },
    volleyball: { name: "باشگاه والیبال", icon: "🏐" },
    basketball: { name: "باشگاه بسکتبال", icon: "🏀" },
    tennis: { name: "باشگاه تنیس", icon: "🎾" },
    salon2: { name: "سالن زیبایی زنانه", icon: "💇‍♀️" },
    barber2: { name: "آرایشگاه مردانه", icon: "💇‍♂️" },
    nails: { name: "سالن ناخن", icon: "💅" },
    hair: { name: "سالن مو", icon: "✂️" },
    laser: { name: "لیزر", icon: "✨" },
    skin: { name: "پوست", icon: "🧖" },
    bridal: { name: "آرایش عروس", icon: "👰" },
    makeup: { name: "آرایشگر صورت", icon: "💄" },
    furniture2: { name: "دکوراسیون", icon: "🪑" },
    lighting: { name: "لوستر", icon: "💡" },
    ceramic: { name: "سرامیک", icon: "🏺" },
    mosaic: { name: "موزائیک", icon: "🧩" },
    facade: { name: "نما", icon: "🏢" },
    glass: { name: "شیشه‌فروشی", icon: "🪟" },
    aluminum: { name: "آلومینیوم", icon: "🛠️" },
    upvc: { name: "UPVC", icon: "🚪" },
    wood: { name: "چوب‌فروشی", icon: "🪵" },
    metal: { name: "فلزات", icon: "🔩" },
    plastic: { name: "پلاستیک", icon: "♻️" },
    rubber: { name: "لاستیک", icon: "🛞" },
    glue: { name: "چسب", icon: "🧴" },
    chemical: { name: "مواد شیمیایی", icon: "🧪" },
    laboratory: { name: "آزمایشگاه", icon: "🔬" },
    hospital: { name: "بیمارستان", icon: "🏥" },
    clinic: { name: "کلینیک", icon: "🩺" },
    emergency: { name: "اورژانس", icon: "🚑" },
    ambulance: { name: "آمبولانس", icon: "🚑" },
    physiotherapy: { name: "فیزیوتراپی", icon: "🦴" },
    radiology: { name: "رادیولوژی", icon: "📡" },
    sonography: { name: "سونوگرافی", icon: "📡" },
    vaccination: { name: "واکسیناسیون", icon: "💉" },
    nurse: { name: "پرستار", icon: "👩‍⚕️" },
    midwife: { name: "ماما", icon: "👶" },
    psychology: { name: "روانشناس", icon: "🧠" },
    counseling: { name: "مشاوره", icon: "🗣️" },
    nutrition: { name: "تغذیه", icon: "🥗" },
    fitness: { name: "مربی بدنسازی", icon: "🏋️" },
    pilates: { name: "پیلاتس", icon: "🤸" },
    meditation: { name: "مدیتیشن", icon: "🧘" },
    massage: { name: "ماساژ", icon: "💆" },
    acupuncture: { name: "طب سوزنی", icon: "📿" },
    herb: { name: "گیاهان دارویی", icon: "🌿" },
    traditional: { name: "طب سنتی", icon: "🍵" },
    therapy: { name: "کاردرمانی", icon: "🦽" },
    speech: { name: "گفتاردرمانی", icon: "🗣️" },
    hearing: { name: "شنوایی‌سنجی", icon: "👂" },
    vision: { name: "بینایی‌سنجی", icon: "👁️" },
    orthopedics: { name: "ارتز", icon: "🦾" },
    prosthetics: { name: "پروتز", icon: "🦿" },
    dental2: { name: "لابراتوار دندان", icon: "🦷" },
    pharmacy2: { name: "داروخانه شبانه‌روزی", icon: "💊" },
    herbal2: { name: "عطاری", icon: "🌿" },
    medical: { name: "تجهیزات پزشکی", icon: "⚕️" },
    clinic2: { name: "درمانگاه", icon: "🏥" },
    rehab: { name: "توانبخشی", icon: "🦽" },
    paramedical: { name: "پیراپزشکی", icon: "🩹" },
    laboratory2: { name: "لابراتوار", icon: "🧪" },
    radiographer: { name: "رادیولوژیست", icon: "📡" },
    dentist2: { name: "جراح دندان", icon: "🦷" },
    surgeon: { name: "جراح", icon: "🔪" },
    dermatologist: { name: "پوست", icon: "🧖" },
    cardiologist: { name: "قلب", icon: "❤️" },
    neurologist: { name: "مغز و اعصاب", icon: "🧠" },
    pediatrician: { name: "کودکان", icon: "👶" },
    gynecologist: { name: "زنان", icon: "🤰" },
    urologist: { name: "کلیه", icon: "🫘" },
    ophthalmologist: { name: "چشم", icon: "👁️" },
    ent: { name: "گوش و حلق", icon: "👂" },
    orthopedist: { name: "ارتوپد", icon: "🦴" },
    psychiatrist: { name: "روانپزشک", icon: "🧠" }
};

const customerTypesList = Object.keys(customerTypes).map(key => ({
    key,
    name: customerTypes[key].name,
    icon: customerTypes[key].icon
}));

function getToken() {
    return localStorage.getItem('token');
}

function getHeaders() {
    return {
        'Authorization': 'Bearer ' + getToken(),
        'Content-Type': 'application/json'
    };
}

// =====================================================
// ╔══════════════════════════════════════════════════════════╗
// ║              بخش ۳: عناصر اصلی صفحه                   ║
// ╚══════════════════════════════════════════════════════════╝
// =====================================================

const modal = document.getElementById("customerModal");
const openAddCustomer = document.getElementById("openAddCustomer");
const closeCustomerModal = document.getElementById("closeCustomerModal");
const editCustomerButton = document.getElementById("editCustomer");
const deleteCustomerButton = document.getElementById("deleteCustomer");
const selectLocationButton = document.getElementById("selectLocation");
const customerForm = document.getElementById("customerForm");
const invoiceModal = document.getElementById("invoiceModal");
const invoiceForm = document.getElementById("invoiceForm");
const closeInvoiceButton = document.getElementById("closeInvoiceModal");
const addInvoiceItemButton = document.getElementById("addInvoiceItem");
const invoiceDiscount = document.getElementById("invoiceDiscount");
const hamburgerMenu = document.getElementById("hamburgerMenu");
const exportModal = document.getElementById("exportModal");
const closeExportModal = document.getElementById("closeExportModal");
const exportOptions = document.querySelectorAll(".export-option");

const customersListSection = document.getElementById("customersListSection");
const customersListContainer = document.getElementById("customersListContainer");

const locationModal = document.getElementById("locationModal");
const closeLocationModalBtn = document.getElementById("closeLocationModal");
const locationMapDiv = document.getElementById("locationMap");
const locationConfirm = document.getElementById("locationConfirm");
const btnConfirmYes = document.getElementById("btnConfirmYes");
const btnConfirmNo = document.getElementById("btnConfirmNo");

const customerTypeDropdown = document.getElementById('customerTypeDropdown');
const customerTypeSelected = document.getElementById('customerTypeSelected');
const customerTypeSelectedIcon = document.getElementById('customerTypeSelectedIcon');
const customerTypeSelectedName = document.getElementById('customerTypeSelectedName');
const customerTypeList = document.getElementById('customerTypeList');
const customerTypeSearch = document.getElementById('customerTypeSearch');
const newCustomerTypeInput = document.getElementById('newCustomerType');

// =====================================================
// ╔══════════════════════════════════════════════════════════╗
// ║              بخش ۴: اعلان‌ها و تأیید                  ║
// ╚══════════════════════════════════════════════════════════╝
// =====================================================

function showNotification(message, type = 'info', title = '') {
    const container = document.getElementById('notificationContainer');
    if (!container) { alert(message); return; }

    const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
    const titles = { success: 'موفق', error: 'خطا', warning: 'هشدار', info: 'اطلاع' };

    const notif = document.createElement('div');
    notif.className = 'notification ' + type;
    notif.innerHTML = `
        <span class="notif-icon">${icons[type] || 'ℹ️'}</span>
        <div class="notif-content">
            <div class="notif-title">${title || titles[type] || 'اطلاع'}</div>
            <div class="notif-message">${message}</div>
        </div>
        <button class="notif-close">×</button>
        <div class="notif-progress"><div class="bar"></div></div>
    `;
    container.appendChild(notif);

    const closeBtn = notif.querySelector('.notif-close');
    closeBtn.addEventListener('click', function() {
        const n = this.closest('.notification');
        if (n) { n.classList.add('hiding'); setTimeout(() => { if (n.parentNode) n.remove(); }, 400); }
    });

    setTimeout(() => {
        if (notif.parentNode) {
            notif.classList.add('hiding');
            setTimeout(() => { if (notif.parentNode) notif.remove(); }, 400);
        }
    }, 4000);
}

function confirmAction(title, message, onConfirm) {
    const modal = document.getElementById('confirmModal');
    const titleEl = document.getElementById('confirmTitle');
    const msgEl = document.getElementById('confirmMessage');
    const okBtn = document.getElementById('confirmOk');
    const cancelBtn = document.getElementById('confirmCancel');

    if (!modal) { if (confirm(message)) onConfirm(); return; }

    titleEl.textContent = title;
    msgEl.textContent = message;
    modal.classList.add('show');

    const cleanup = () => { modal.classList.remove('show'); okBtn.onclick = null; cancelBtn.onclick = null; };
    okBtn.onclick = () => { cleanup(); onConfirm(); };
    cancelBtn.onclick = cleanup;
    modal.onclick = (e) => { if (e.target === modal) cleanup(); };
}

// =====================================================
// ╔══════════════════════════════════════════════════════════╗
// ║              بخش ۵: تاریخ و ساعت                      ║
// ╚══════════════════════════════════════════════════════════╝
// =====================================================

function updateDateTime() {
    const now = new Date();
    const options = { timeZone: 'Asia/Tehran', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
    const formatter = new Intl.DateTimeFormat('fa-IR', options);
    const parts = formatter.formatToParts(now);
    const dateParts = {};
    parts.forEach(p => { if (p.type !== 'literal') dateParts[p.type] = p.value; });

    const weekDays = ['یک‌شنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه', 'شنبه'];
    const dayEl = document.getElementById('dayName');
    if (dayEl) dayEl.textContent = weekDays[now.getDay()];

    const dateEl = document.getElementById('persianDate');
    if (dateEl) dateEl.textContent = dateParts.year + '/' + dateParts.month + '/' + dateParts.day;

    const months = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'];
    const monthEl = document.getElementById('monthName');
    if (monthEl) monthEl.textContent = months[(parseInt(dateParts.month) || 1) - 1] || '';

    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    if (hoursEl) hoursEl.textContent = dateParts.hour || '00';
    if (minutesEl) minutesEl.textContent = dateParts.minute || '00';
    if (secondsEl) secondsEl.textContent = dateParts.second || '00';
}

updateDateTime();
setInterval(updateDateTime, 1000);

// =====================================================
// ╔══════════════════════════════════════════════════════════╗
// ║              بخش ۶: توابع کمکی                        ║
// ╚══════════════════════════════════════════════════════════╝
// =====================================================

function escapeHtml(text) {
    return String(text ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}

function formatMoney(value) {
    const number = Number(value) || 0;
    return number.toLocaleString("en-US");
}

function normalizeDigits(value) {
    return String(value ?? "").replace(/[۰-۹]/g, function(char) {
        return String("۰۱۲۳۴۵۶۷۸۹".indexOf(char));
    }).replace(/[٠-٩]/g, function(char) {
        return String("٠١٢٣٤٥٦٧٨٩".indexOf(char));
    });
}

function parseMoney(value) {
    const normalized = normalizeDigits(value).replace(/,/g, "").replace(/٬/g, "").replace(/\s/g, "").replace(/تومان/g, "").replace(/ریال/g, "");
    return Number(normalized) || 0;
}

function findCustomer(id) {
    if (id === null || id === undefined) return null;
    return customers.find(function(customer) {
        return String(customer.id) === String(id);
    }) || null;
}

function getCustomerStatusFromForm() {
    const selected = document.querySelector('input[name="customerStatus"]:checked');
    return selected ? selected.value : 'active';
}

function getStatusText(customer) {
    if (customer.noCooperation) return '<span style="background:#f9fafb;color:#9ca3af;padding:4px 14px;border-radius:20px;font-weight:700;">🚫 عدم همکاری</span>';
    if (customer.active) return '<span style="background:#d1fae5;color:#065f46;padding:4px 14px;border-radius:20px;font-weight:700;">✅ فعال</span>';
    if (customer.identified) return '<span style="background:#fef9c3;color:#92400e;padding:4px 14px;border-radius:20px;font-weight:700;">🔶 شناسایی‌شده</span>';
    return '<span style="background:#f9fafb;color:#9ca3af;padding:4px 14px;border-radius:20px;font-weight:700;">⚪ غیرفعال</span>';
}

// =====================================================
// ╔══════════════════════════════════════════════════════════╗
// ║              بخش ۷: نقشه اصلی و آیکون‌ها               ║
// ╚══════════════════════════════════════════════════════════╝
// =====================================================

function initializeMap() {
    if (typeof L === "undefined") { setTimeout(initializeMap, 500); return; }

    map = L.map("map", {
        center: [35.8327, 50.9916],
        zoom: 13,
        zoomControl: false,
        attributionControl: false
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: ''
    }).addTo(map);

    const locateControl = L.control({ position: 'bottomright' });

    locateControl.onAdd = function() {
        const button = L.DomUtil.create('button', 'leaflet-bar leaflet-control leaflet-control-custom');
        button.title = 'موقعیت من';
        button.style.cssText = 'width:48px;height:48px;background:white;border:2px solid #0a1628;cursor:pointer;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 20px rgba(10,22,40,0.12);';
        button.innerHTML = '<span style="display:block;width:24px;height:24px;border:3px solid #0a1628;border-radius:50%;position:relative;"><span style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:8px;height:8px;background:#0a1628;border-radius:50%;"></span></span>';

        L.DomEvent.disableClickPropagation(button);
        L.DomEvent.on(button, 'click', function() {
            if (!navigator.geolocation) {
                showNotification("مرورگر شما از GPS پشتیبانی نمی‌کند.", "warning", "⚠️ هشدار");
                return;
            }
            showNotification("در حال دریافت موقعیت...", "info", "📍 GPS");
            navigator.geolocation.getCurrentPosition(
                function(position) {
                    const lat = position.coords.latitude;
                    const lng = position.coords.longitude;
                    map.setView([lat, lng], 16);
                    showNotification("موقعیت شما روی نقشه نمایش داده شد.", "success", "✅ موفق");
                },
                function(error) {
                    let msg = "دریافت موقعیت ناموفق بود.";
                    if (error.code === error.PERMISSION_DENIED) msg = "دسترسی به GPS رد شد.";
                    else if (error.code === error.TIMEOUT) msg = "دریافت موقعیت زمان برد.";
                    showNotification(msg, "error", "❌ خطا");
                },
                { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
            );
        });

        return button;
    };

    locateControl.addTo(map);

    map.on("click", function(event) {
        clearSelectedCustomer();
    });

    setTimeout(() => {
        if (map) map.invalidateSize();
    }, 100);
    window.addEventListener('resize', () => {
        if (map) map.invalidateSize();
    });
}

function createCustomerIcon(customer) {
    const type = customerTypes[customer.type] || customerTypes.male;
    let bgColor = '#ffffff';
    let borderColor = '#1a1a2e';
    let iconStyle = '';

    if (customer.noCooperation) {
        bgColor = '#f9fafb';
        borderColor = '#e5e7eb';
        iconStyle = 'filter:grayscale(1); opacity:0.4;';
    } else if (customer.identified) {
        bgColor = '#fef9c3';
        borderColor = '#facc15';
    } else if (customer.active) {
        bgColor = '#ffffff';
        borderColor = '#1a1a2e';
    }

    const isSelected = String(customer.id) === String(selectedCustomerId);

    return L.divIcon({
        className: "",
        html: `<div class="customer-marker${isSelected ? ' selected' : ''}" style="border-radius:50% 50% 50% 0;transform:rotate(-45deg);width:36px;height:36px;display:flex;align-items:center;justify-content:center;background:${bgColor};border:3px solid ${borderColor};box-shadow:0 4px 15px rgba(0,0,0,0.12);"><span style="transform:rotate(45deg);font-size:18px;${iconStyle}">${type.icon}</span></div>`,
        iconSize: [36, 36],
        iconAnchor: [18, 36],
        popupAnchor: [0, -36]
    });
}

function addCustomerToMap(customer) {
    if (customer.lat === undefined || customer.lng === undefined || customer.lat === null || customer.lng === null) return;
    const marker = L.marker([Number(customer.lat), Number(customer.lng)], { icon: createCustomerIcon(customer) }).addTo(map);

    marker.bindPopup(`<div style="min-width:120px;text-align:right;direction:rtl;font-size:11px;line-height:1.6;"><strong style="color:#d4a847;">${escapeHtml(customer.name)}</strong><br>📞 ${escapeHtml(customer.phone || "-")}</div>`);

    marker.on("click", function(e) {
        if (e.originalEvent) L.DomEvent.stopPropagation(e.originalEvent);
        showCustomer(customer.id);
    });
    markers[String(customer.id)] = marker;
}

function clearMarkers() {
    if (!map) return;
    Object.values(markers).forEach(function(marker) { map.removeLayer(marker); });
    markers = {};
}

function renderCustomers() {
    clearMarkers();
    customers.forEach(function(customer) { addCustomerToMap(customer); });
    updateCustomerCount();
    renderCustomersList();
}

function updateCustomerCount() {
    const element = document.getElementById("customerCount");
    if (element) element.textContent = customers.length + " مشتری";
}

// =====================================================
// ╔══════════════════════════════════════════════════════════╗
// ║          بخش ۷-۱: رندر لیست مشتریان پایین صفحه        ║
// ╚══════════════════════════════════════════════════════════╝
// =====================================================

function renderCustomersList() {
    if (!customersListSection || !customersListContainer) return;

    const searchTerm = document.getElementById('customerSearchInput')?.value.trim().toLowerCase() || '';
    const statusFilter = document.getElementById('customerStatusFilter')?.value || 'all';

    let filteredCustomers = customers;
    if (searchTerm) {
        filteredCustomers = filteredCustomers.filter(c => 
            (c.name || '').toLowerCase().includes(searchTerm) || 
            (c.phone || '').toLowerCase().includes(searchTerm)
        );
    }

    if (statusFilter !== 'all') {
        if (statusFilter === 'active') filteredCustomers = filteredCustomers.filter(c => c.active);
        else if (statusFilter === 'identified') filteredCustomers = filteredCustomers.filter(c => c.identified);
        else if (statusFilter === 'no-cooperation') filteredCustomers = filteredCustomers.filter(c => c.noCooperation);
    }

    if (filteredCustomers.length > 0) {
        customersListSection.style.display = "block";
        customersListContainer.innerHTML = "";
        filteredCustomers.forEach(function(customer) {
            const type = customerTypes[customer.type] || customerTypes.male;
            const item = document.createElement("div");
            item.className = "customer-list-item";
            item.setAttribute("data-customer-id", customer.id);
            const noLoc = (customer.lat === null || customer.lng === null);
            item.innerHTML = `
                <span class="mini-icon">${type.icon}</span>
                <span class="list-customer-name">${escapeHtml(customer.name)}${noLoc ? ' <span class="no-location-icon">📍</span>' : ''}</span>
                <span class="list-customer-phone">${escapeHtml(customer.phone || '')}</span>
            `;
            item.addEventListener("click", function() {
                const customerId = this.getAttribute("data-customer-id");
                const selectedCustomer = findCustomer(customerId);
                if (!selectedCustomer) return;

                showCustomer(customerId);

                if (selectedCustomer.lat !== null && selectedCustomer.lng !== null && map) {
                    map.setView([Number(selectedCustomer.lat), Number(selectedCustomer.lng)], 16, { animate: true });
                }
            });
            customersListContainer.appendChild(item);
        });
        updateCustomerListActive();
    } else {
        if (customers.length > 0) {
            customersListSection.style.display = "block";
            customersListContainer.innerHTML = `<div style="text-align:center;padding:20px;color:#999;">هیچ مشتری‌ای مطابق جستجو یا فیلتر پیدا نشد.</div>`;
        } else {
            customersListSection.style.display = "none";
        }
    }
}

function updateCustomerListActive() {
    if (!customersListContainer) return;
    const items = customersListContainer.querySelectorAll(".customer-list-item");
    items.forEach(item => {
        const customerId = item.getAttribute("data-customer-id");
        if (customerId === String(selectedCustomerId)) {
            item.classList.add("active");
        } else {
            item.classList.remove("active");
        }
    });
}

// =====================================================
// ╔══════════════════════════════════════════════════════════╗
// ║              بخش ۸: مدیریت مشتریان                    ║
// ╚══════════════════════════════════════════════════════════╝
// =====================================================

function resetForm() {
    document.getElementById("newCustomerName").value = "";
    document.getElementById("newCustomerPhone").value = "";
    document.getElementById("newCustomerAddress").value = "";
    const activeRadio = document.querySelector('input[name="customerStatus"][value="active"]');
    if (activeRadio) activeRadio.checked = true;
    const locEl = document.getElementById("selectedLocation");
    if (locEl) locEl.innerHTML = '<span style="color:red;">✗</span> هنوز انتخاب نشده';
    selectedLocation = null;

    setCustomerType('male');
}

function setCustomerType(typeKey) {
    const type = customerTypes[typeKey] || customerTypes.male;
    if (newCustomerTypeInput) newCustomerTypeInput.value = typeKey;
    if (customerTypeSelectedIcon) customerTypeSelectedIcon.textContent = type.icon;
    if (customerTypeSelectedName) customerTypeSelectedName.textContent = type.name;
}

async function saveCustomersToServer() {
    try {
        const response = await fetch("/api/customers", {
            method: "POST",
            headers: getHeaders(),
            body: JSON.stringify(customers)
        });
        const result = await response.json();
        if (!response.ok || !result.success) throw new Error(result.message || "خطا در ذخیره");
        return true;
    } catch (error) {
        console.error("خطا در ذخیره:", error);
        showNotification("اطلاعات ذخیره نشد. مطمئن شو سرور در حال اجراست.", "error", "❌ خطا");
        return false;
    }
}

async function loadCustomers() {
    try {
        const response = await fetch("/api/customers", { headers: getHeaders() });
        if (!response.ok) throw new Error("Server error");
        const result = await response.json();
        if (!result.success || !Array.isArray(result.data)) throw new Error("فرمت اطلاعات صحیح نیست.");
        customers = result.data;
        customers.forEach(function(customer) {
            if (!Array.isArray(customer.invoices)) customer.invoices = [];
            if (!Array.isArray(customer.comments)) customer.comments = [];
            customer.invoices.forEach(function(invoice) {
                if (!Array.isArray(invoice.images)) invoice.images = [];
            });
        });
        renderCustomers();
    } catch (error) {
        console.error("خطا در دریافت مشتری‌ها:", error);
        showNotification("ارتباط با سرور برقرار نشد.", "error", "❌ خطا");
    }
}

// =====================================================
// ╔══════════════════════════════════════════════════════════╗
// ║              بخش ۹: نمایش مشتری و فاکتورها           ║
// ╚══════════════════════════════════════════════════════════╝
// =====================================================

function showCustomer(id) {
    const customer = findCustomer(id);
    if (!customer) { showNotification("مشتری موردنظر پیدا نشد.", "warning", "⚠️ هشدار"); return; }

    const prevId = selectedCustomerId;
    selectedCustomerId = customer.id;

    if (prevId !== null && String(prevId) !== String(customer.id)) {
        const prevCustomer = findCustomer(prevId);
        if (prevCustomer && markers[String(prevId)]) {
            markers[String(prevId)].setIcon(createCustomerIcon(prevCustomer));
        }
    }
    if (markers[String(customer.id)]) {
        markers[String(customer.id)].setIcon(createCustomerIcon(customer));
    }

    const emptyCustomer = document.getElementById("emptyCustomer");
    const customerDetails = document.getElementById("customerDetails");
    if (emptyCustomer) emptyCustomer.style.display = "none";
    if (customerDetails) { customerDetails.style.display = "block"; customerDetails.classList.add("active"); }

    const type = customerTypes[customer.type] || customerTypes.male;
    document.getElementById("customerIcon").textContent = type.icon;
    document.getElementById("customerName").textContent = customer.name || "-";
    document.getElementById("customerType").textContent = type.name;
    document.getElementById("customerPhone").textContent = customer.phone || "-";
    document.getElementById("customerAddress").textContent = customer.address || "-";
    document.getElementById("customerStatus").innerHTML = getStatusText(customer);

    const marker = markers[String(customer.id)];
    if (marker) marker.openPopup();

    renderInvoiceSection(customer);
    updateCustomerListActive();
}

function clearSelectedCustomer() {
    if (selectedCustomerId === null) return;
    const prevId = selectedCustomerId;
    selectedCustomerId = null;

    const prevCustomer = findCustomer(prevId);
    if (prevCustomer && markers[String(prevId)]) {
        markers[String(prevId)].setIcon(createCustomerIcon(prevCustomer));
    }

    if (map) map.closePopup();

    const emptyCustomer = document.getElementById("emptyCustomer");
    const customerDetails = document.getElementById("customerDetails");
    if (emptyCustomer) emptyCustomer.style.display = "flex";
    if (customerDetails) {
        customerDetails.style.display = "none";
        customerDetails.classList.remove("active");
    }
    updateCustomerListActive();
}

// =====================================================
// ╔══════════════════════════════════════════════════════════╗
// ║     بخش ۹-۱: رندر بخش فاکتور و یادداشت (کامنت)      ║
// ╚══════════════════════════════════════════════════════════╝
// =====================================================

function renderInvoiceSection(customer) {
    const invoiceSection = document.getElementById("invoiceManagementSection");
    if (!invoiceSection) return;

    if (!Array.isArray(customer.comments)) customer.comments = [];

    const combinedItems = [];

    (Array.isArray(customer.invoices) ? customer.invoices : []).forEach(invoice => {
        combinedItems.push({
            type: 'invoice',
            data: invoice,
            createdAt: new Date(invoice.createdAt || 0).getTime()
        });
    });

    customer.comments.forEach(comment => {
        combinedItems.push({
            type: 'comment',
            data: comment,
            createdAt: new Date(comment.createdAt || 0).getTime()
        });
    });

    combinedItems.sort((a, b) => b.createdAt - a.createdAt);

    const maxVisible = 6;
    const visibleItems = combinedItems.slice(0, maxVisible);
    const hiddenCount = combinedItems.length - visibleItems.length;

    let html = `
        <div style="border-top:1px solid #e7e9ee;padding-top:20px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:15px;flex-wrap:wrap;">
                <div>
                    <strong>فاکتورها و یادداشت‌ها</strong>
                    <div style="color:#737b8c;font-size:11px;margin-top:5px;">
                        ${customer.invoices.length} فاکتور | ${customer.comments.length} یادداشت
                    </div>
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <button id="newCommentButton" type="button" style="background:#f0ad4e;color:white;border:0;border-radius:12px;padding:10px 18px;cursor:pointer;font-family:inherit;font-weight:600;">💬 ثبت یادداشت</button>
                    <button id="newInvoiceButton" type="button" style="background:#0a1628;color:white;border:0;border-radius:12px;padding:10px 18px;cursor:pointer;font-family:inherit;font-weight:600;">➕ ثبت فاکتور جدید</button>
                </div>
            </div>
    `;

    html += `
        <div id="commentInputArea" style="display:none;margin-bottom:15px;animation:fadeInUp 0.3s ease;">
            <div style="display:flex;gap:8px;">
                <input type="text" id="commentTextInput" placeholder="یادداشت خود را بنویسید..." style="flex:1;padding:12px 16px;border:2px solid rgba(10,22,40,0.08);border-radius:10px;font-family:inherit;font-size:13px;outline:none;">
                <button id="submitCommentButton" type="button" style="background:#0a1628;color:white;border:0;border-radius:10px;padding:0 20px;font-weight:700;cursor:pointer;font-family:inherit;">ثبت</button>
            </div>
        </div>
    `;

    if (visibleItems.length === 0) {
        html += `
            <div style="background:#f8f9fb;border:1px solid #e7e9ee;border-radius:12px;padding:15px;color:#737b8c;font-size:12px;text-align:center;">
                هنوز فاکتور یا یادداشتی برای این مشتری ثبت نشده است.
            </div>
        `;
    } else {
        visibleItems.forEach(item => {
            if (item.type === 'invoice') {
                const invoice = item.data;
                const typeLabel = invoice.type === 'return' ? '🔄 مرجوعی' : (invoice.type === 'sale' ? '✅ فروش' : '📄 فاکتور');
                html += `
                    <div style="background:linear-gradient(135deg,#faf8f5,#ffffff);border:1px solid #e8e2d8;border-radius:16px;padding:16px;margin-bottom:15px;">
                        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
                            <span style="color:#8b7a5a;font-weight:bold;font-size:13px;">${typeLabel}</span>
                            <span style="font-size:11px;color:#999;">${escapeHtml(invoice.date || '-')}</span>
                        </div>
                        <div style="font-size:13px;margin-bottom:7px;">شماره: ${escapeHtml(invoice.invoiceNumber || "-")}</div>
                        <div style="font-size:13px;margin-bottom:7px;">شرح: ${escapeHtml(invoice.description || "-")}</div>
                        <div style="font-size:16px;font-weight:bold;">مبلغ: ${formatMoney(invoice.total)} تومان</div>
                        ${Array.isArray(invoice.images) && invoice.images.length ? `
                            <div style="margin-top:12px;color:#666;font-size:12px;">📷 ${invoice.images.length} عکس محصول</div>
                        ` : ""}
                        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
                            <button type="button" data-invoice-id="${invoice.id}" class="view-invoice-button" style="flex:1;min-width:80px;padding:10px;border:0;border-radius:10px;background:#f1f3f6;cursor:pointer;font-family:inherit;font-weight:600;">✏️ ویرایش</button>
                            <button type="button" data-invoice-id="${invoice.id}" class="delete-invoice-button" style="flex:1;min-width:80px;padding:10px;border:0;border-radius:10px;background:#fbecec;color:#b83232;cursor:pointer;font-family:inherit;font-weight:600;">🗑️ حذف</button>
                            <button type="button" data-invoice-id="${invoice.id}" class="export-invoice-button" style="flex:1;min-width:80px;padding:10px;border:0;border-radius:10px;background:#e8f0fe;color:#1a56db;cursor:pointer;font-family:inherit;font-weight:600;">🖼️ خروجی</button>
                        </div>
                    </div>
                `;
            } else if (item.type === 'comment') {
                const comment = item.data;
                html += `
                    <div class="comment-item" style="background:#f8f9fb;border-right:3px solid #d4a847;border-radius:10px;padding:12px 16px;margin-bottom:10px;">
                        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                            <div style="flex:1;">
                                <div class="comment-text" style="color:#2a3a5a;font-size:13px;line-height:1.6;margin-bottom:4px;">${escapeHtml(comment.text || '')}</div>
                                <div style="color:#999;font-size:11px;">${new Date(comment.createdAt).toLocaleDateString('fa-IR')}</div>
                            </div>
                            <button type="button" data-comment-id="${comment.id}" class="delete-comment-button" style="background:none;border:none;color:#b83232;cursor:pointer;font-size:18px;padding:4px;">×</button>
                        </div>
                    </div>
                `;
            }
        });

        if (hiddenCount > 0) {
            html += `
                <div style="text-align:center;margin-top:10px;">
                    <button id="showAllInvoicesButton" type="button" style="background:#0a1628;color:white;border:0;border-radius:12px;padding:12px 24px;cursor:pointer;font-family:inherit;font-weight:600;">
                        📄 مشاهده همه فاکتورها (${hiddenCount} مورد دیگر)
                    </button>
                </div>
            `;
        }
    }
    html += `</div>`;

    invoiceSection.innerHTML = html;

    const newInvoiceButton = document.getElementById("newInvoiceButton");
    if (newInvoiceButton) {
        newInvoiceButton.onclick = function() {
            const realCustomer = findCustomer(customer.id);
            if (!realCustomer) {
                showNotification("مشتری پیدا نشد.", "warning", "⚠️ هشدار");
                return;
            }
            openInvoiceModal(realCustomer.id, null);
        };
    }

    const newCommentButton = document.getElementById("newCommentButton");
    if (newCommentButton) {
        newCommentButton.onclick = function() {
            const commentArea = document.getElementById("commentInputArea");
            if (commentArea) {
                commentArea.style.display = commentArea.style.display === 'none' ? 'block' : 'none';
            }
        };
    }

    const submitCommentButton = document.getElementById("submitCommentButton");
    if (submitCommentButton) {
        submitCommentButton.onclick = async function() {
            const commentInput = document.getElementById("commentTextInput");
            const text = commentInput ? commentInput.value.trim() : '';
            if (!text) {
                showNotification("لطفاً متن یادداشت را وارد کنید.", "warning", "⚠️ هشدار");
                return;
            }
            const realCustomer = findCustomer(customer.id);
            if (!realCustomer) {
                showNotification("مشتری پیدا نشد.", "warning", "⚠️ هشدار");
                return;
            }

            const newComment = {
                id: Date.now(),
                text: text,
                createdAt: new Date().toISOString()
            };
            if (!Array.isArray(realCustomer.comments)) realCustomer.comments = [];
            realCustomer.comments.push(newComment);

            const saved = await saveCustomersToServer();
            if (!saved) return;

            if (commentInput) commentInput.value = '';
            const commentArea = document.getElementById("commentInputArea");
            if (commentArea) commentArea.style.display = 'none';

            renderInvoiceSection(realCustomer);
            showNotification("یادداشت با موفقیت ثبت شد.", "success", "✅ موفق");
        };
    }

    const showAllInvoicesButton = document.getElementById("showAllInvoicesButton");
    if (showAllInvoicesButton) {
        showAllInvoicesButton.onclick = function() {
            window.location.href = `/customer-invoices.html?id=${encodeURIComponent(customer.id)}`;
        };
    }

    document.querySelectorAll(".delete-comment-button").forEach(function(button) {
        button.onclick = async function() {
            const commentId = button.getAttribute("data-comment-id");
            const realCustomer = findCustomer(customer.id);
            if (!realCustomer) {
                showNotification("مشتری پیدا نشد.", "warning", "⚠️ هشدار");
                return;
            }
            confirmAction("حذف یادداشت", "آیا مطمئن هستید این یادداشت حذف شود؟", async function() {
                realCustomer.comments = realCustomer.comments.filter(c => String(c.id) !== String(commentId));
                const saved = await saveCustomersToServer();
                if (!saved) return;
                renderInvoiceSection(realCustomer);
                showNotification("یادداشت حذف شد.", "success", "✅ موفق");
            });
        };
    });

    document.querySelectorAll(".view-invoice-button").forEach(function(button) {
        button.onclick = function() {
            const invoiceId = button.getAttribute("data-invoice-id");
            const realCustomer = findCustomer(customer.id);
            if (!realCustomer) {
                showNotification("مشتری پیدا نشد.", "warning", "⚠️ هشدار");
                return;
            }
            openInvoiceModal(realCustomer.id, invoiceId);
        };
    });

    document.querySelectorAll(".delete-invoice-button").forEach(function(button) {
        button.onclick = function() {
            const invoiceId = button.getAttribute("data-invoice-id");
            deleteInvoice(customer.id, invoiceId);
        };
    });

    document.querySelectorAll(".export-invoice-button").forEach(function(button) {
        button.onclick = function() {
            const invoiceId = button.getAttribute("data-invoice-id");
            const realCustomer = findCustomer(customer.id);
            if (!realCustomer) {
                showNotification("مشتری پیدا نشد.", "warning", "⚠️ هشدار");
                return;
            }
            const invoice = realCustomer.invoices.find(inv => String(inv.id) === String(invoiceId));
            if (!invoice) {
                showNotification("فاکتور پیدا نشد.", "warning", "⚠️ هشدار");
                return;
            }
            generateInvoiceImage(invoice, realCustomer);
        };
    });
}

// =====================================================
// ╔══════════════════════════════════════════════════════════╗
// ║              بخش ۱۰: حذف فاکتور                       ║
// ╚══════════════════════════════════════════════════════════╝
// =====================================================

async function deleteInvoice(customerId, invoiceId) {
    const customer = findCustomer(customerId);
    if (!customer) {
        showNotification("مشتری پیدا نشد.", "warning", "⚠️ هشدار");
        return;
    }
    if (!Array.isArray(customer.invoices)) return;

    const invoice = customer.invoices.find(item => String(item.id) === String(invoiceId));
    if (!invoice) {
        showNotification("فاکتور پیدا نشد.", "warning", "⚠️ هشدار");
        return;
    }

    const invoiceNumber = invoice.invoiceNumber || "-";

    confirmAction(
        "حذف فاکتور",
        `آیا مطمئن هستید فاکتور شماره «${invoiceNumber}» حذف شود؟\nاین عملیات قابل بازگشت نیست.`,
        async function() {
            try {
                if (Array.isArray(invoice.images) && invoice.images.length > 0) {
                    await deleteInvoiceImagesFromDisk(invoice.images);
                }

                await deleteFinanceItemByInvoiceId(invoiceId);

                customer.invoices = customer.invoices.filter(item => String(item.id) !== String(invoiceId));

                customer.invoices.sort((a, b) => new Date(a.createdAt || 0) - new Date(b.createdAt || 0));
                customer.invoices.forEach((inv, index) => {
                    inv.invoiceNumber = String(index + 1);
                });

                const saved = await saveCustomersToServer();
                if (!saved) {
                    showNotification('خطا در ذخیره تغییرات.', 'error', '❌ خطا');
                    return;
                }

                renderInvoiceSection(customer);
                showNotification("فاکتور با موفقیت حذف شد.", "success", "✅ موفق");

            } catch (error) {
                console.error("خطا در حذف فاکتور:", error);
                showNotification(error.message || "حذف فاکتور انجام نشد.", "error", "❌ خطا");
            }
        }
    );
}

// =====================================================
// ╔══════════════════════════════════════════════════════════╗
// ║              بخش ۱۱: دکمه‌های فرم مشتری               ║
// ╚══════════════════════════════════════════════════════════╝
// =====================================================

if (openAddCustomer) {
    openAddCustomer.addEventListener("click", function() {
        editingCustomerId = null;
        selectedLocation = null;
        resetForm();
        const title = document.getElementById("modalTitle");
        if (title) title.textContent = "افزودن مشتری جدید";
        modal.classList.add("show");
    });
}

if (closeCustomerModal) {
    closeCustomerModal.addEventListener("click", function() {
        modal.classList.remove("show");
    });
}
if (modal) {
    modal.addEventListener("click", function(event) {
        if (event.target === modal) {
            modal.classList.remove("show");
        }
    });
}

if (selectLocationButton) {
    selectLocationButton.addEventListener("click", function() {
        openLocationModal();
    });
}

const clearLocationBtn = document.getElementById("clearLocationButton");
if (clearLocationBtn) {
    clearLocationBtn.addEventListener("click", function() {
        confirmAction("پاک کردن موقعیت", "آیا مطمئن هستید موقعیت مشتری پاک شود؟", function() {
            selectedLocation = null;
            const locEl = document.getElementById("selectedLocation");
            if (locEl) locEl.innerHTML = '<span style="color:red;">✗</span> هنوز انتخاب نشده';
            showNotification("موقعیت پاک شد.", "success", "✅ موفق");
        });
    });
}

function openLocationModal() {
    if (!locationModal || !locationMapDiv) {
        showNotification("مودال نقشه یافت نشد.", "error", "❌ خطا");
        return;
    }
    locationModal.classList.add("show");
    if (locationConfirm) locationConfirm.style.display = "none";
    tempLocation = null;
    if (locationPickerMarker) {
        if (locationPickerMap) locationPickerMap.removeLayer(locationPickerMarker);
        locationPickerMarker = null;
    }

    if (!locationPickerMap) {
        locationPickerMap = L.map("locationMap", {
            center: [35.8327, 50.9916],
            zoom: 13,
            zoomControl: true,
            attributionControl: false
        });
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            maxZoom: 19,
            attribution: ''
        }).addTo(locationPickerMap);

        const locControl = L.control({ position: 'bottomright' });
        locControl.onAdd = function() {
            const btn = L.DomUtil.create('button', 'leaflet-bar leaflet-control leaflet-control-custom');
            btn.title = 'موقعیت من';
            btn.style.cssText = 'width:48px;height:48px;background:white;border:2px solid #0a1628;cursor:pointer;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 20px rgba(10,22,40,0.12);';
            btn.innerHTML = '<span style="display:block;width:24px;height:24px;border:3px solid #0a1628;border-radius:50%;position:relative;"><span style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:8px;height:8px;background:#0a1628;border-radius:50%;"></span></span>';
            L.DomEvent.disableClickPropagation(btn);
            L.DomEvent.on(btn, 'click', function() {
                if (!navigator.geolocation) { alert('مرورگر شما GPS ندارد'); return; }
                navigator.geolocation.getCurrentPosition(
                    function(pos) {
                        const lat = pos.coords.latitude, lng = pos.coords.longitude;
                        locationPickerMap.setView([lat, lng], 16);
                        if (locationPickerMarker) locationPickerMap.removeLayer(locationPickerMarker);
                        locationPickerMarker = L.marker([lat, lng], { draggable: true }).addTo(locationPickerMap);
                        tempLocation = { lat, lng };
                        if (locationConfirm) {
                            locationConfirm.style.display = "block";
                            const p = locationConfirm.querySelector('p');
                            if (p) p.textContent = "✅ موقعیت با GPS انتخاب شد";
                        }
                    },
                    function(err) { alert('خطا در دریافت موقعیت'); },
                    { enableHighAccuracy: true }
                );
            });
            return btn;
        };
        locControl.addTo(locationPickerMap);

        locationPickerMap.on("click", function(e) {
            if (locationPickerMarker) locationPickerMap.removeLayer(locationPickerMarker);
            locationPickerMarker = L.marker([e.latlng.lat, e.latlng.lng]).addTo(locationPickerMap);
            tempLocation = { lat: e.latlng.lat, lng: e.latlng.lng };
            if (locationConfirm) {
                locationConfirm.style.display = "block";
                const p = locationConfirm.querySelector('p');
                if (p) p.textContent = "📍 این موقعیت انتخاب شد";
            }
        });
    } else {
        setTimeout(() => locationPickerMap.invalidateSize(), 100);
    }
}

function closeLocationModal() {
    if (locationModal) locationModal.classList.remove("show");
    if (locationConfirm) locationConfirm.style.display = "none";
}

function confirmLocation() {
    if (!tempLocation) return;
    selectedLocation = tempLocation;
    const el = document.getElementById("selectedLocation");
    if (el) el.innerHTML = '<span style="color:green;">✓</span> موقعیت انتخاب شد';
    closeLocationModal();
    modal.classList.add("show");
}

function resetLocation() {
    if (locationPickerMarker) {
        if (locationPickerMap) locationPickerMap.removeLayer(locationPickerMarker);
        locationPickerMarker = null;
    }
    tempLocation = null;
    if (locationConfirm) locationConfirm.style.display = "none";
}

if (closeLocationModalBtn) {
    closeLocationModalBtn.addEventListener("click", closeLocationModal);
}
if (locationModal) {
    locationModal.addEventListener("click", function(e) {
        if (e.target === locationModal) closeLocationModal();
    });
}
if (btnConfirmYes) {
    btnConfirmYes.addEventListener("click", confirmLocation);
}
if (btnConfirmNo) {
    btnConfirmNo.addEventListener("click", resetLocation);
}

// ✅ ویرایش مشتری
if (editCustomerButton) {
    editCustomerButton.addEventListener("click", function() {
        if (selectedCustomerId === null) {
            showNotification("لطفاً ابتدا یک مشتری را انتخاب کنید.", "warning", "⚠️ هشدار");
            return;
        }
        const customer = findCustomer(selectedCustomerId);
        if (!customer) {
            showNotification("مشتری پیدا نشد.", "warning", "⚠️ هشدار");
            return;
        }

        editingCustomerId = customer.id;
        document.getElementById("modalTitle").textContent = "ویرایش مشتری";
        document.getElementById("newCustomerName").value = customer.name || "";
        document.getElementById("newCustomerPhone").value = customer.phone || "";
        document.getElementById("newCustomerAddress").value = customer.address || "";

        setCustomerType(customer.type || 'male');

        if (customer.noCooperation) {
            const radio = document.querySelector('input[name="customerStatus"][value="no-cooperation"]');
            if (radio) radio.checked = true;
        } else if (customer.identified) {
            const radio = document.querySelector('input[name="customerStatus"][value="identified"]');
            if (radio) radio.checked = true;
        } else {
            const radio = document.querySelector('input[name="customerStatus"][value="active"]');
            if (radio) radio.checked = true;
        }

        selectedLocation = (customer.lat && customer.lng) ? { lat: customer.lat, lng: customer.lng } : null;
        const locEl = document.getElementById("selectedLocation");
        if (locEl) {
            locEl.innerHTML = selectedLocation ? '<span style="color:green;">✓</span> موقعیت فعلی مشتری' : '<span style="color:red;">✗</span> هنوز انتخاب نشده';
        }
        modal.classList.add("show");
    });
}

// =====================================================
// ╔══════════════════════════════════════════════════════════╗
// ║              بخش ۱۲: حذف مشتری با همه فاکتورها        ║
// ╚══════════════════════════════════════════════════════════╝
// =====================================================

if (deleteCustomerButton) {
    deleteCustomerButton.addEventListener("click", function() {
        if (selectedCustomerId === null) {
            showNotification("لطفاً ابتدا یک مشتری را انتخاب کنید.", "warning", "⚠️ هشدار");
            return;
        }
        const customer = findCustomer(selectedCustomerId);
        if (!customer) {
            showNotification("مشتری پیدا نشد.", "warning", "⚠️ هشدار");
            return;
        }

        const customerInvoices = Array.isArray(customer.invoices) ? customer.invoices : [];
        const invoiceCount = customerInvoices.length;

        let confirmMessage;
        if (invoiceCount > 0) {
            confirmMessage = `مشتری «${customer.name}» دارای ${invoiceCount} فاکتور است.` +
                `\n\n⚠️ با حذف مشتری، فاکتورهای او در گزارش مالی باقی می‌ماند اما به‌صورت «مشتری حذف شده» نمایش داده می‌شود.` +
                `\n\nآیا مطمئن هستید می‌خواهید مشتری حذف شود؟`;
        } else {
            confirmMessage = `آیا مطمئن هستید مشتری «${customer.name}» حذف شود؟`;
        }

        confirmAction(
            "حذف مشتری",
            confirmMessage,
            async function() {
                try {
                    for (const invoice of customerInvoices) {
                        if (Array.isArray(invoice.images) && invoice.images.length > 0) {
                            try { await deleteInvoiceImagesFromDisk(invoice.images); } catch (imageError) { console.error("خطا در حذف عکس‌های فاکتور:", imageError); }
                        }
                    }

                    const response = await fetch('/api/customers/' + encodeURIComponent(selectedCustomerId), {
                        method: 'DELETE',
                        headers: getHeaders()
                    });

                    const result = await response.json();

                    if (!response.ok || !result.success) {
                        throw new Error(result.message || 'حذف مشتری انجام نشد');
                    }

                    customers = customers.filter(item => String(item.id) !== String(selectedCustomerId));
                    renderCustomers();
                    selectedCustomerId = null;

                    const emptyCustomer = document.getElementById("emptyCustomer");
                    const customerDetails = document.getElementById("customerDetails");
                    if (emptyCustomer) emptyCustomer.style.display = "flex";
                    if (customerDetails) {
                        customerDetails.style.display = "none";
                        customerDetails.classList.remove("active");
                    }

                    showNotification(
                        invoiceCount > 0 ? `مشتری «${customer.name}» حذف شد. فاکتورهای او در مالی باقی ماند.` : "مشتری با موفقیت حذف شد.",
                        "success",
                        "✅ موفق"
                    );

                } catch (error) {
                    console.error("خطا در حذف مشتری:", error);
                    showNotification(error.message || "حذف مشتری انجام نشد.", "error", "❌ خطا");
                }
            }
        );
    });
}

// =====================================================
// ╔══════════════════════════════════════════════════════════╗
// ║              بخش ۱۳: ذخیره مشتری (فرم)                ║
// ╚══════════════════════════════════════════════════════════╝
// =====================================================

if (customerForm) {
    customerForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const name = document.getElementById("newCustomerName").value.trim();
        const phone = document.getElementById("newCustomerPhone").value.trim();
        const address = document.getElementById("newCustomerAddress").value.trim();
        const type = newCustomerTypeInput ? newCustomerTypeInput.value : 'male';

        const statusValue = getCustomerStatusFromForm();
        const identified = statusValue === "identified";
        const active = statusValue === "active";
        const noCooperation = statusValue === "no-cooperation";

        if (!name) {
            showNotification("لطفاً نام مشتری را وارد کنید.", "warning", "⚠️ هشدار");
            return;
        }

        let customer;

        if (editingCustomerId !== null) {
            customer = findCustomer(editingCustomerId);
            if (!customer) {
                showNotification("مشتری برای ویرایش پیدا نشد.", "warning", "⚠️ هشدار");
                return;
            }
            customer.name = name;
            customer.phone = phone;
            customer.address = address;
            customer.type = type;
            customer.identified = identified;
            customer.active = active;
            customer.noCooperation = noCooperation;
            customer.lat = selectedLocation ? selectedLocation.lat : null;
            customer.lng = selectedLocation ? selectedLocation.lng : null;
            if (!Array.isArray(customer.invoices)) customer.invoices = [];
            if (!Array.isArray(customer.comments)) customer.comments = [];
        } else {
            customer = {
                id: Date.now(),
                name: name,
                phone: phone,
                address: address,
                type: type,
                identified: identified,
                active: active,
                noCooperation: noCooperation,
                lat: selectedLocation ? selectedLocation.lat : null,
                lng: selectedLocation ? selectedLocation.lng : null,
                invoices: [],
                comments: []
            };
            customers.push(customer);
        }

        const saved = await saveCustomersToServer();
        if (!saved) return;

        renderCustomers();
        modal.classList.remove("show");
        showCustomer(customer.id);

        showNotification(
            editingCustomerId !== null ? "مشتری ویرایش شد." : "مشتری اضافه شد.",
            "success",
            "✅ موفق"
        );
        editingCustomerId = null;
    });
}

// =====================================================
// ╔══════════════════════════════════════════════════════════╗
// ║              بخش ۱۴: منوی سه‌خط و خروجی               ║
// ╚══════════════════════════════════════════════════════════╝
// =====================================================

if (hamburgerMenu) {
    hamburgerMenu.addEventListener("click", function(e) {
        e.stopPropagation();
        this.classList.toggle("open");
        exportModal.classList.add("show");
    });
}

if (closeExportModal) {
    closeExportModal.addEventListener("click", function() {
        exportModal.classList.remove("show");
        hamburgerMenu.classList.remove("open");
    });
}

if (exportModal) {
    exportModal.addEventListener("click", function(event) {
        if (event.target === exportModal) {
            exportModal.classList.remove("show");
            hamburgerMenu.classList.remove("open");
        }
    });
}

exportOptions.forEach(function(option) {
    option.addEventListener("click", function() {
        const type = this.dataset.export;
        exportModal.classList.remove("show");
        hamburgerMenu.classList.remove("open");

        if (type === 'logout') {
            logoutUser();
            return;
        }
        if (type === 'all' || type === 'excel') {
            exportAllDataExcel();
            return;
        }
        if (type === 'dashboard') {
            window.location.href = '/dashboard.html';
            return;
        }
        if (type === 'customers') {
            window.location.href = '/';
            return;
        }
        if (type === 'finance') {
            window.location.href = '/finance.html';
            return;
        }
        if (type === 'messaging') {
            window.location.href = '/messaging.html';
            return;
        }
        if (type === 'contact') {
            window.location.href = '/contact.html';
            return;
        }

        showNotification("این بخش در دست تعمیر است.", "info", "ℹ️");
    });
});

function logoutUser() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login.html';
}

async function exportAllDataExcel() {
    try {
        const [customersRes, financeRes, warehouseRes] = await Promise.all([
            fetch('/api/customers', { headers: getHeaders() }),
            fetch('/api/finance', { headers: getHeaders() }),
            fetch('/api/warehouse', { headers: getHeaders() })
        ]);
        const customersResult = await customersRes.json();
        const financeResult = await financeRes.json();
        const warehouseResult = await warehouseRes.json();
        const customersData = customersResult.data || [];
        const finance = financeResult.data || { sales: [], expenses: [], returns: [], wages: [], invoices: [] };
        const warehouse = warehouseResult.data || { items: [], movements: [] };

        let html = `<html dir="rtl"><head><meta charset="UTF-8"><title>گزارش کامل</title></head><body>`;
        html += `<h2>👥 مشتریان</h2><table border="1" cellspacing="0" cellpadding="5"><tr><th>نام</th><th>شماره</th><th>آدرس</th><th>نوع</th><th>وضعیت</th><th>تعداد فاکتور</th><th>مجموع فروش</th></tr>`;
        customersData.forEach(c => {
            const total = (c.invoices || []).reduce((s, inv) => s + (Number(inv.total) || 0), 0);
            const status = c.active ? 'فعال' : c.identified ? 'شناسایی‌شده' : c.noCooperation ? 'عدم همکاری' : 'غیرفعال';
            html += `<tr><td>${escapeHtml(c.name || '')}</td><td>${escapeHtml(c.phone || '')}</td><td>${escapeHtml(c.address || '')}</td><td>${escapeHtml(c.type || '')}</td><td>${status}</td><td>${(c.invoices || []).length}</td><td>${formatMoney(total)}</td></tr>`;
        });
        html += `</table><hr>`;

        html += `<h2>📄 فاکتورها</h2><table border="1" cellspacing="0" cellpadding="5"><tr><th>مشتری</th><th>شماره فاکتور</th><th>تاریخ</th><th>مبلغ</th><th>توضیحات</th></tr>`;
        customersData.forEach(c => (c.invoices || []).forEach(inv => {
            html += `<tr><td>${escapeHtml(c.name || '')}</td><td>${escapeHtml(inv.invoiceNumber || '')}</td><td>${escapeHtml(inv.date || '')}</td><td>${formatMoney(inv.total || 0)}</td><td>${escapeHtml(inv.description || '')}</td></tr>`;
        }));
        finance.invoices.forEach(inv => {
            html += `<tr><td>${escapeHtml(inv.customerName || (inv.isOrphan ? 'مشتری حذف شده' : 'نامشخص'))}</td><td>${escapeHtml(inv.invoiceNumber || '')}</td><td>${escapeHtml(inv.date || '')}</td><td>${formatMoney(inv.total || 0)}</td><td>${escapeHtml(inv.description || '')}</td></tr>`;
        });
        html += `</table><hr>`;

        html += `<h2>💰 مالی</h2><table border="1" cellspacing="0" cellpadding="5"><tr><th>تاریخ</th><th>نوع</th><th>شرح</th><th>مبلغ</th></tr>`;
        const allFinance = [];
        finance.sales.forEach(f => allFinance.push({ ...f, typeName: 'فروش' }));
        finance.expenses.forEach(f => allFinance.push({ ...f, typeName: 'هزینه' }));
        finance.returns.forEach(f => allFinance.push({ ...f, typeName: 'مرجوعی' }));
        finance.wages.forEach(f => allFinance.push({ ...f, typeName: 'دستمزد' }));
        allFinance.forEach(f => html += `<tr><td>${escapeHtml(f.date || '')}</td><td>${f.typeName}</td><td>${escapeHtml(f.description || '')}</td><td>${formatMoney(f.amount || 0)}</td></tr>`);
        html += `</table><hr>`;

        html += `<h2>📦 انبار - کالاها</h2><table border="1" cellspacing="0" cellpadding="5"><tr><th>نام</th><th>کد</th><th>موجودی</th><th>قیمت</th><th>حداقل موجودی</th><th>توضیحات</th></tr>`;
        (warehouse.items || []).forEach(item => {
            html += `<tr><td>${escapeHtml(item.name || '')}</td><td>${escapeHtml(item.sku || '-')}</td><td>${item.quantity || 0}</td><td>${formatMoney(item.price || 0)}</td><td>${item.minStock || 0}</td><td>${escapeHtml(item.description || '')}</td></tr>`;
        });
        html += `</table><hr>`;

        html += `<h2>📦 انبار - حرکات</h2><table border="1" cellspacing="0" cellpadding="5"><tr><th>تاریخ</th><th>کالا</th><th>نوع</th><th>تعداد</th><th>فاکتور</th><th>مشتری</th><th>توضیحات</th></tr>`;
        (warehouse.movements || []).forEach(m => {
            const item = (warehouse.items || []).find(i => String(i.id) === String(m.itemId));
            const itemName = item ? item.name : 'کالای حذف‌شده';
            html += `<tr><td>${escapeHtml(m.date || '')}</td><td>${escapeHtml(itemName)}</td><td>${escapeHtml(m.type || '')}</td><td>${m.quantity || 0}</td><td>${escapeHtml(m.invoiceNumber || '-')}</td><td>${escapeHtml(m.customerName || '')}</td><td>${escapeHtml(m.description || '')}</td></tr>`;
        });
        html += `</table></body></html>`;

        const blob = new Blob(['\uFEFF' + html], { type: 'application/vnd.ms-excel;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'گزارش-پیوما.xls';
        document.body.appendChild(a);
        a.click();
        setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 100);
        showNotification('گزارش اکسل با موفقیت دانلود شد.', 'success', '✅ موفق');
    } catch (error) {
        console.error('خطا در خروجی اکسل:', error);
        showNotification('خطا در ایجاد خروجی اکسل', 'error', '❌ خطا');
    }
}

function downloadFile(content, fileName, mimeType) {
    if (!mimeType) mimeType = 'text/plain';
    const blob = new Blob([content], { type: mimeType + ';charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
}

// =====================================================
// ╔══════════════════════════════════════════════════════════╗
// ║              بخش ۱۵: فاکتورها (اصلی)                  ║
// ╚══════════════════════════════════════════════════════════╝
// =====================================================

function addInvoiceItem(item = {}) {
    const invoiceItems = document.getElementById("invoiceItems");
    if (!invoiceItems) return;

    const row = document.createElement("div");
    row.className = "invoice-item-row";
    row.style.cssText = `
        display:grid;
        grid-template-columns:1.4fr 0.9fr 0.7fr 1.1fr 1.1fr auto;
        gap:8px;
        margin-bottom:10px;
        align-items:center;
        animation: fadeInUp 0.3s ease;
    `;

    row.innerHTML = `
        <input type="text" class="invoice-item-name" placeholder="نام کالا" value="${escapeHtml(item.name || "")}" style="padding:10px;border:2px solid rgba(10,22,40,0.06);border-radius:10px;font-family:inherit;min-width:0;">
        <input type="text" class="invoice-item-code" placeholder="کد" value="${escapeHtml(item.code || item.sku || "")}" style="padding:10px;border:2px solid rgba(10,22,40,0.06);border-radius:10px;font-family:inherit;min-width:0;">
        <input type="number" min="1" class="invoice-item-quantity" placeholder="تعداد" value="${item.quantity || 1}" style="padding:10px;border:2px solid rgba(10,22,40,0.06);border-radius:10px;font-family:inherit;min-width:0;">
        <input type="text" inputmode="numeric" class="invoice-item-price" placeholder="قیمت واحد (تومان)" value="${item.price ? formatMoney(item.price) : ""}" style="padding:10px;border:2px solid rgba(10,22,40,0.06);border-radius:10px;font-family:inherit;min-width:0; font-family:'Orbitron', 'Montserrat', sans-serif; font-weight:700;">
        <div class="invoice-item-total" style="padding:10px;background:#f7f8fa;border:1px solid #e7e9ee;border-radius:10px;font-family:inherit;font-weight:bold;font-size:12px;text-align:center;white-space:nowrap;overflow:hidden;">
            ${formatMoney((Number(item.quantity) || 1) * (Number(item.price) || 0))} تومان
        </div>
        <button type="button" class="remove-invoice-item" style="width:38px;height:38px;border:0;border-radius:10px;background:#f4e8e8;color:#b33a3a;cursor:pointer;font-size:18px;">×</button>
    `;

    invoiceItems.appendChild(row);

    const quantity = row.querySelector(".invoice-item-quantity");
    const price = row.querySelector(".invoice-item-price");
    const name = row.querySelector(".invoice-item-name");
    const code = row.querySelector(".invoice-item-code");

    quantity.addEventListener("input", calculateInvoiceTotal);
    price.addEventListener("input", function() {
        const digits = this.value.replace(/[^\d]/g, '');
        if (digits) {
            this.value = Number(digits).toLocaleString('en-US');
        } else {
            this.value = '';
        }
        calculateInvoiceTotal();
    });
    name.addEventListener("input", calculateInvoiceTotal);
    code.addEventListener("input", calculateInvoiceTotal);

    row.querySelector(".remove-invoice-item").addEventListener("click", function() {
        row.remove();
        calculateInvoiceTotal();
    });

    calculateInvoiceTotal();
}

// تابع جدید برای افزودن از انبار با پر کردن ردیف خالی
function addInvoiceItemFromWarehouse(item) {
    const rows = document.querySelectorAll(".invoice-item-row");
    for (const row of rows) {
        const nameInput = row.querySelector(".invoice-item-name");
        if (nameInput && nameInput.value.trim() === "") {
            nameInput.value = item.name || "";
            const codeInput = row.querySelector(".invoice-item-code");
            if (codeInput) codeInput.value = item.code || item.sku || "";
            const quantityInput = row.querySelector(".invoice-item-quantity");
            const priceInput = row.querySelector(".invoice-item-price");
            if (quantityInput) quantityInput.value = 1;
            if (priceInput) priceInput.value = item.price ? formatMoney(item.price) : "";
            calculateInvoiceTotal();
            return;
        }
    }
    addInvoiceItem(item);
}

function calculateInvoiceTotal() {
    const rows = document.querySelectorAll(".invoice-item-row");
    let subtotal = 0;

    rows.forEach(function(row) {
        const quantity = Number(row.querySelector(".invoice-item-quantity")?.value) || 0;
        const price = parseMoney(row.querySelector(".invoice-item-price")?.value);
        const rowTotal = quantity * price;
        subtotal += rowTotal;
        const rowTotalElement = row.querySelector(".invoice-item-total");
        if (rowTotalElement) {
            rowTotalElement.textContent = formatMoney(rowTotal) + " تومان";
        }
    });

    const discountInput = document.getElementById("invoiceDiscount");
    const discount = parseMoney(discountInput?.value);
    const total = Math.max(0, subtotal - discount);

    const subtotalElement = document.getElementById("invoiceSubtotal");
    const totalElement = document.getElementById("invoiceTotal");

    if (subtotalElement) subtotalElement.textContent = formatMoney(subtotal) + " تومان";
    if (totalElement) totalElement.textContent = formatMoney(total) + " تومان";

    return { subtotal, discount, total };
}

function getInvoiceItems() {
    const rows = document.querySelectorAll(".invoice-item-row");
    const items = [];
    rows.forEach(function(row) {
        const name = row.querySelector(".invoice-item-name")?.value.trim() || "";
        const code = row.querySelector(".invoice-item-code")?.value.trim() || "";
        const quantity = Number(row.querySelector(".invoice-item-quantity")?.value) || 0;
        const price = parseMoney(row.querySelector(".invoice-item-price")?.value);
        if (name || code || quantity || price) {
            items.push({ name, code, quantity, price, total: quantity * price });
        }
    });
    return items;
}

// =====================================================
// ╔══════════════════════════════════════════════════════════╗
// ║              بخش ۱۶: باز و بسته کردن مودال فاکتور     ║
// ╚══════════════════════════════════════════════════════════╝
// =====================================================

function openInvoiceModal(customerId, invoiceId = null) {
    const customer = findCustomer(customerId);
    if (!customer) {
        showNotification("مشتری پیدا نشد.", "warning", "⚠️ هشدار");
        return;
    }

    invoiceCustomerId = customer.id;
    invoiceEditingId = invoiceId;
    invoiceImages = [];
    invoiceRemovedImages = [];

    const modalElement = document.getElementById("invoiceModal");
    const title = document.getElementById("invoiceModalTitle");
    const customerName = document.getElementById("invoiceCustomerName");
    const number = document.getElementById("invoiceNumber");
    const date = document.getElementById("invoiceDate");
    const description = document.getElementById("invoiceDescription");
    const discount = document.getElementById("invoiceDiscount");
    const itemsContainer = document.getElementById("invoiceItems");

    if (!modalElement) {
        showNotification("پنجره فاکتور یافت نشد. لطفاً صفحه را رفرش کنید.", "error", "❌ خطا");
        return;
    }

    if (!title || !customerName || !number || !date || !description || !discount || !itemsContainer) {
        showNotification("ساختار پنجره فاکتور ناقص است.", "error", "❌ خطا");
        return;
    }

    customerName.textContent = customer.name || "-";
    itemsContainer.innerHTML = "";

    const today = new Date();
    const persianDate = new Intl.DateTimeFormat('fa-IR', {
        year: 'numeric', month: '2-digit', day: '2-digit'
    }).format(today);
    date.value = persianDate;

    const existingInvoices = Array.isArray(customer.invoices) ? customer.invoices : [];
    const nextNumber = existingInvoices.length + 1;

    if (invoiceId !== null && invoiceId !== undefined) {
        const invoice = existingInvoices.find(item => String(item.id) === String(invoiceId));
        if (!invoice) {
            showNotification("فاکتور موردنظر پیدا نشد.", "warning", "⚠️ هشدار");
            return;
        }

        title.textContent = "ویرایش فاکتور";
        number.value = invoice.invoiceNumber || "";
        number.disabled = true;
        number.style.background = "#f5f5f5";
        number.style.cursor = "not-allowed";

        if (invoice.date) date.value = invoice.date;
        description.value = invoice.description || "";
        discount.value = invoice.discount ? formatMoney(invoice.discount) : "";

        const invoiceType = invoice.type || 'sale';
        const statusRadio = document.querySelector(`input[name="invoiceStatus"][value="${invoiceType}"]`);
        if (statusRadio) statusRadio.checked = true;
        else {
            const saleRadio = document.querySelector('input[name="invoiceStatus"][value="sale"]');
            if (saleRadio) saleRadio.checked = true;
        }

        if (Array.isArray(invoice.items) && invoice.items.length > 0) {
            invoice.items.forEach(item => addInvoiceItem(item));
        } else {
            addInvoiceItem();
        }

        if (Array.isArray(invoice.images)) {
            invoiceImages = invoice.images.map(image => ({ id: image.id || Date.now() + Math.random(), name: image.name || "عکس محصول", data: image.data || "", url: image.url || "" }));
            renderInvoiceImagePreview();
        }
    } else {
        title.textContent = "ثبت فاکتور جدید";
        number.value = String(nextNumber);
        number.disabled = true;
        number.style.background = "#f5f5f5";
        number.style.cursor = "not-allowed";
        description.value = "";
        discount.value = "";
        const saleRadio = document.querySelector('input[name="invoiceStatus"][value="sale"]');
        if (saleRadio) saleRadio.checked = true;
        addInvoiceItem();
    }

    calculateInvoiceTotal();
    ensureInvoiceImageSection();
    renderInvoiceImagePreview();
    setupWarehouseSelector();
    modalElement.classList.add("show");
    setTimeout(() => date.focus(), 100);
}

function closeInvoiceModal() {
    const modalElement = document.getElementById("invoiceModal");
    if (modalElement) modalElement.classList.remove("show");
    invoiceEditingId = null;
    invoiceCustomerId = null;
    invoiceImages = [];
    invoiceRemovedImages = [];
}

if (closeInvoiceButton) closeInvoiceButton.addEventListener("click", closeInvoiceModal);
if (invoiceModal) invoiceModal.addEventListener("click", event => { if (event.target === invoiceModal) closeInvoiceModal(); });
if (addInvoiceItemButton) addInvoiceItemButton.addEventListener("click", () => addInvoiceItem());
if (invoiceDiscount) {
    invoiceDiscount.addEventListener("input", function() {
        const digits = this.value.replace(/[^\d]/g, '');
        if (digits) {
            this.value = Number(digits).toLocaleString('en-US');
        } else {
            this.value = '';
        }
        calculateInvoiceTotal();
    });
}
if (invoiceForm) invoiceForm.addEventListener("submit", event => { event.preventDefault(); saveInvoice(); });

// =====================================================
// ╔══════════════════════════════════════════════════════════╗
// ║              بخش ۱۷: عکس‌های فاکتور                   ║
// ╚══════════════════════════════════════════════════════════╝
// =====================================================

function ensureInvoiceImageSection() {
    if (!invoiceForm) return;
    let section = document.getElementById("invoiceImageSection");
    if (section) return section;
    section = document.createElement("div");
    section.id = "invoiceImageSection";
    section.style.cssText = `margin-top:18px;padding:16px;border:1px solid #e4e7ec;border-radius:14px;background:#fafbfc;direction:rtl;animation: fadeInUp 0.4s ease;`;
    section.innerHTML = `
        <div style="font-weight:bold;font-size:14px;margin-bottom:6px;">📷 عکس محصولات تحویل‌شده</div>
        <div style="color:#737b8c;font-size:11px;line-height:1.8;margin-bottom:12px;">عکس محصولاتی که به مشتری تحویل داده‌ای را انتخاب کن تا همراه فاکتور ذخیره شوند. (می‌توانید چند عکس انتخاب کنید)</div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <label for="invoiceImageInput" style="flex:1;min-width:120px;padding:13px;text-align:center;background:#0a1628;color:white;border-radius:10px;cursor:pointer;font-size:13px;font-weight:bold;">📁 انتخاب از گالری</label>
            <label for="invoiceCameraInput" style="flex:1;min-width:120px;padding:13px;text-align:center;background:#2563eb;color:white;border-radius:10px;cursor:pointer;font-size:13px;font-weight:bold;">📸 گرفتن با دوربین</label>
        </div>
        <input id="invoiceImageInput" type="file" accept="image/*" multiple style="display:none;">
        <input id="invoiceCameraInput" type="file" accept="image/*" capture="environment" multiple style="display:none;">
        <div id="invoiceImagePreview" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:10px;margin-top:14px;"></div>
    `;
    invoiceForm.appendChild(section);
    const input = document.getElementById("invoiceImageInput");
    const cameraInput = document.getElementById("invoiceCameraInput");
    if (input) input.addEventListener("change", handleInvoiceImages);
    if (cameraInput) cameraInput.addEventListener("change", handleInvoiceImages);
    renderInvoiceImagePreview();
    return section;
}

function compressImage(file, maxWidth = 1280, maxHeight = 1280, quality = 0.7) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = function(e) {
            const img = new Image();
            img.onload = function() {
                let width = img.width, height = img.height;
                if (width > maxWidth || height > maxHeight) {
                    const ratio = Math.min(maxWidth / width, maxHeight / height);
                    width = Math.round(width * ratio);
                    height = Math.round(height * ratio);
                }
                const canvas = document.createElement('canvas');
                canvas.width = width; canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);
                const dataUrl = canvas.toDataURL('image/jpeg', quality);
                resolve({ dataUrl, width, height });
            };
            img.onerror = reject;
            img.src = e.target.result;
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

function handleInvoiceImages(event) {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;
    const promises = files.map(async file => {
        if (!file.type.startsWith("image/")) return null;
        try {
            const compressed = await compressImage(file, 1280, 1280, 0.7);
            return { id: Date.now() + "_" + Math.random().toString(36).slice(2), name: file.name, data: compressed.dataUrl, url: "" };
        } catch (error) { console.error('خطا در فشرده‌سازی عکس:', error); return null; }
    });
    Promise.all(promises).then(results => {
        results.forEach(result => { if (result) invoiceImages.push(result); });
        renderInvoiceImagePreview();
    });
    event.target.value = "";
}

function renderInvoiceImagePreview() {
    const container = document.getElementById("invoiceImagePreview");
    if (!container) return;
    container.innerHTML = "";
    if (!invoiceImages.length) {
        container.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:#999;font-size:11px;padding:15px;">هنوز عکسی انتخاب نشده است.</div>`;
        return;
    }
    invoiceImages.forEach(function(image, index) {
        const box = document.createElement("div");
        box.style.cssText = `position:relative;background:white;border:1px solid #e0e3e8;border-radius:10px;overflow:hidden;animation: fadeInScale 0.3s ease;`;
        const imageSource = image.data || image.url || "";
        box.innerHTML = `
            <img src="${imageSource}" alt="" style="display:block;width:100%;height:110px;object-fit:cover;" onerror="this.style.display='none'">
            <button type="button" data-index="${index}" class="remove-image-btn" style="position:absolute;top:5px;left:5px;width:28px;height:28px;border:0;border-radius:50%;background:#b83232;color:white;cursor:pointer;font-size:17px;z-index:10;">×</button>
            <div style="padding:6px;font-size:9px;color:#666;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;direction:rtl;">${escapeHtml(image.name || "عکس محصول")}</div>
        `;
        box.querySelector(".remove-image-btn").addEventListener("click", function() {
            const idx = parseInt(this.getAttribute("data-index"));
            const removedImage = invoiceImages[idx];
            if (removedImage && removedImage.url) invoiceRemovedImages.push(removedImage);
            invoiceImages.splice(idx, 1);
            renderInvoiceImagePreview();
            calculateInvoiceTotal();
        });
        container.appendChild(box);
    });
}

// =====================================================
// ╔══════════════════════════════════════════════════════════╗
// ║              بخش ۱۸: ذخیره فاکتور                     ║
// ╚══════════════════════════════════════════════════════════╝
// =====================================================

async function saveInvoice() {
    const customer = findCustomer(invoiceCustomerId);
    if (!customer) {
        showNotification("مشتری پیدا نشد.", "warning", "⚠️ هشدار");
        return;
    }
    if (!Array.isArray(customer.invoices)) customer.invoices = [];

    const invoiceNumber = document.getElementById("invoiceNumber").value.trim();
    const persianDate = document.getElementById("invoiceDate").value.trim();
    const description = document.getElementById("invoiceDescription").value.trim();
    const discount = parseMoney(document.getElementById("invoiceDiscount").value);
    const items = getInvoiceItems();
    const totals = calculateInvoiceTotal();

    const statusRadio = document.querySelector('input[name="invoiceStatus"]:checked');
    const statusValue = statusRadio ? statusRadio.value : 'sale';

    const editing = invoiceEditingId !== null && invoiceEditingId !== undefined;

    if (!warehouseData.items || warehouseData.items.length === 0) {
        await loadWarehouseData();
    }

    let originalItems = [];
    let originalType = 'sale';

    if (editing) {
        const originalInvoice = customer.invoices.find(inv => String(inv.id) === String(invoiceEditingId));
        if (originalInvoice) {
            originalItems = Array.isArray(originalInvoice.items) ? originalInvoice.items : [];
            originalType = originalInvoice.type || 'sale';
        }
    }

    for (const item of items) {
        const product = warehouseData.items.find(p => (p.name || '').toLowerCase() === (item.name || '').toLowerCase());
        if (!product) continue;

        let available = Number(product.quantity) || 0;

        if (editing) {
            const originalItem = originalItems.find(oi => (oi.name || '').toLowerCase() === (item.name || '').toLowerCase());
            if (originalItem) {
                const origQty = Number(originalItem.quantity) || 0;
                if (originalType === 'sale') {
                    available += origQty;
                } else if (originalType === 'return') {
                    available -= origQty;
                }
            }
        }

        if (statusValue === 'sale' && Number(item.quantity) > available) {
            showNotification(`موجودی محصول «${item.name}» کافی نیست. موجودی فعلی: ${available}`, 'error', '❌ خطا');
            return;
        }
    }

    if (!invoiceNumber) { showNotification("شماره فاکتور نامعتبر است.", "warning", "⚠️ هشدار"); return; }
    if (!persianDate) { showNotification("لطفاً تاریخ فاکتور را وارد کنید.", "warning", "⚠️ هشدار"); return; }
    if (items.length === 0) { showNotification("حداقل یک کالا در فاکتور وارد کنید.", "warning", "⚠️ هشدار"); return; }

    let newInvoiceId = null;
    const imagesToSave = [];

    for (let i = 0; i < invoiceImages.length; i++) {
        const image = invoiceImages[i];
        if (image.url) {
            imagesToSave.push({ id: image.id, name: image.name || 'image.jpg', url: image.url, data: image.data || "" });
            continue;
        }
        if (!image.data) continue;
        try {
            const formData = new FormData();
            const blob = await fetch(image.data).then(r => r.blob());
            formData.append('image', blob, (image.name || 'image.jpg').replace(/\s/g, '_'));
            const response = await fetch('/api/upload', { method: 'POST', headers: { 'Authorization': 'Bearer ' + getToken() }, body: formData });
            const result = await response.json();
            if (result.success) {
                imagesToSave.push({ id: image.id, name: image.name || 'image.jpg', url: result.url, data: image.data });
            } else {
                showNotification("آپلود عکس انجام نشد.", "error", "❌ خطا");
                return;
            }
        } catch (error) {
            console.error("خطا در آپلود عکس:", error);
            showNotification("آپلود عکس انجام نشد.", "error", "❌ خطا");
            return;
        }
    }

    if (invoiceRemovedImages.length > 0) {
        for (const removedImage of invoiceRemovedImages) {
            if (!removedImage || !removedImage.url) continue;
            try {
                const fileName = removedImage.url.split('/').pop();
                if (fileName) await fetch('/api/delete-invoice-image', { method: 'POST', headers: getHeaders(), body: JSON.stringify({ fileName }) });
            } catch (error) { console.error("خطا در حذف عکس قدیمی:", error); }
        }
    }

    if (editing) {
        const invoice = customer.invoices.find(item => String(item.id) === String(invoiceEditingId));
        if (!invoice) { showNotification("فاکتور پیدا نشد.", "warning", "⚠️ هشدار"); return; }
        invoice.invoiceNumber = invoiceNumber;
        invoice.date = persianDate;
        invoice.description = description;
        invoice.items = items;
        invoice.subtotal = totals.subtotal;
        invoice.discount = discount;
        invoice.total = totals.total;
        invoice.images = imagesToSave;
        invoice.updatedAt = new Date().toISOString();
        invoice.type = statusValue;
        newInvoiceId = invoice.id;
    } else {
        newInvoiceId = Date.now();
        const newInvoice = {
            id: newInvoiceId,
            invoiceNumber,
            date: persianDate,
            description,
            items,
            subtotal: totals.subtotal,
            discount,
            total: totals.total,
            images: imagesToSave,
            createdAt: new Date().toISOString(),
            type: statusValue
        };
        customer.invoices.push(newInvoice);
    }

    const saved = await saveCustomersToServer();
    if (!saved) return;

    await updateWarehouseForInvoice(items, statusValue, newInvoiceId, customer.name, invoiceNumber);

    try {
        const financeRes = await fetch('/api/finance', { headers: getHeaders() });
        const financeResult = await financeRes.json();
        let financeData = financeResult.data || { sales: [], expenses: [], returns: [], wages: [], invoices: [] };
        financeData.invoices = financeData.invoices || [];
        financeData.sales = financeData.sales || [];
        financeData.returns = financeData.returns || [];
        if (editing) financeData.invoices = financeData.invoices.filter(inv => String(inv.id) !== String(newInvoiceId));
        const invoiceToSave = {
            id: newInvoiceId,
            invoiceNumber,
            date: persianDate,
            description,
            items,
            subtotal: totals.subtotal,
            discount,
            total: totals.total,
            images: imagesToSave,
            customerId: customer.id,
            customerName: customer.name,
            customerPhone: customer.phone,
            customerAddress: customer.address || '',
            createdAt: new Date().toISOString(),
            isOrphan: false,
            type: statusValue
        };
        financeData.invoices.push(invoiceToSave);
        await fetch('/api/finance', { method: 'POST', headers: getHeaders(), body: JSON.stringify(financeData) });
    } catch (error) {
        console.error('خطا در ثبت مالی:', error);
        showNotification("فاکتور ذخیره شد ولی بخش مالی با مشکل مواجه شد.", "warning", "⚠️ هشدار");
    }

    invoiceRemovedImages = [];
    closeInvoiceModal();
    showCustomer(customer.id);
    showNotification(editing ? "فاکتور ویرایش شد." : "فاکتور جدید ذخیره شد.", "success", "✅ موفق");
}

// =====================================================
// ╔══════════════════════════════════════════════════════════╗
// ║              بخش ۱۹: توابع انبار                      ║
// ╚══════════════════════════════════════════════════════════╝
// =====================================================

async function loadWarehouseData() {
    try {
        const response = await fetch('/api/warehouse', { headers: getHeaders() });
        const result = await response.json();
        if (result.success) {
            warehouseData = result.data;
            if (!warehouseData.items) warehouseData.items = [];
            if (!warehouseData.movements) warehouseData.movements = [];
        }
    } catch (error) {
        console.error('خطا در بارگذاری انبار:', error);
    }
}

async function saveWarehouseData() {
    try {
        const response = await fetch('/api/warehouse', {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(warehouseData)
        });
        const result = await response.json();
        return result.success;
    } catch (error) {
        console.error('خطا در ذخیره انبار:', error);
        return false;
    }
}

function setupWarehouseSelector() {
    const invoiceItemsSection = document.querySelector('.invoice-items-section');
    if (!invoiceItemsSection) return;

    let selector = document.getElementById('warehouseSelectorContainer');
    if (selector) selector.remove();

    selector = document.createElement('div');
    selector.id = 'warehouseSelectorContainer';
    selector.style.cssText = 'margin-bottom:12px;padding:12px;background:linear-gradient(135deg, rgba(212,168,71,0.15), rgba(212,168,71,0.05));border-radius:14px;display:flex;align-items:center;gap:8px;';

    const select = document.createElement('select');
    select.id = 'warehouseSelect';
    select.style.cssText = 'flex:1;min-width:150px;padding:10px 14px;border:2px solid rgba(10,22,40,0.1);border-radius:10px;font-family:inherit;font-size:13px;outline:none;background:white;cursor:pointer;';

    // گزینه پیش‌فرض
    const defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.textContent = '🔍 انتخاب از انبار...';
    select.appendChild(defaultOption);

    warehouseData.items.forEach(item => {
        const optionText = `${item.name}${item.sku ? ' | کد: ' + item.sku : ''} | موجودی: ${item.quantity}${item.price ? ' | قیمت: ' + formatMoney(item.price) : ''}`;
        const option = document.createElement('option');
        option.value = item.id;
        option.textContent = optionText;
        select.appendChild(option);
    });

    select.addEventListener('change', function() {
        const selectedId = this.value;
        if (!selectedId) return;
        const matchingItem = warehouseData.items.find(item => String(item.id) === String(selectedId));
        if (matchingItem) {
            addInvoiceItemFromWarehouse({
                name: matchingItem.name,
                code: matchingItem.sku || '',
                quantity: 1,
                price: matchingItem.price || 0
            });
        }
        // برگرداندن به گزینه پیش‌فرض
        this.value = '';
    });

    selector.appendChild(select);
    invoiceItemsSection.insertBefore(selector, document.getElementById('invoiceItems'));
}

async function updateWarehouseForInvoice(items, invoiceType, invoiceId, customerName, invoiceNumber) {
    if (!items || items.length === 0) return;

    if (!warehouseData.items || warehouseData.items.length === 0) {
        await loadWarehouseData();
    }

    for (const item of items) {
        const productName = (item.name || '').toLowerCase();
        const product = warehouseData.items.find(p => (p.name || '').toLowerCase() === productName);
        if (!product) continue;

        const quantity = Number(item.quantity) || 0;
        if (quantity <= 0) continue;

        if (invoiceType === 'sale') {
            product.quantity -= quantity;
        } else if (invoiceType === 'return') {
            product.quantity += quantity;
        }

        warehouseData.movements.push({
            id: Date.now() + Math.random().toString(36).slice(2),
            itemId: product.id,
            type: invoiceType,
            quantity: quantity,
            invoiceId: invoiceId || null,
            invoiceNumber: invoiceNumber || null,
            customerName: customerName || '',
            description: `${invoiceType === 'sale' ? 'فروش' : 'مرجوعی'} - فاکتور ${invoiceNumber || ''}`,
            date: new Date().toLocaleDateString('fa-IR'),
            createdAt: new Date().toISOString()
        });
    }

    await saveWarehouseData();
}

async function reverseWarehouseChangesForInvoice(invoice) {
    if (!invoice || !Array.isArray(invoice.items)) return;

    if (!warehouseData.items || warehouseData.items.length === 0) {
        await loadWarehouseData();
    }

    const reverseType = invoice.type === 'sale' ? 'return' : 'sale';
    for (const item of invoice.items) {
        const productName = (item.name || '').toLowerCase();
        const product = warehouseData.items.find(p => (p.name || '').toLowerCase() === productName);
        if (!product) continue;

        const quantity = Number(item.quantity) || 0;
        if (quantity <= 0) continue;

        if (reverseType === 'sale') {
            product.quantity -= quantity;
        } else {
            product.quantity += quantity;
        }

        warehouseData.movements.push({
            id: Date.now() + Math.random().toString(36).slice(2),
            itemId: product.id,
            type: invoice.type === 'sale' ? 'reverse-sale' : 'reverse-return',
            quantity: quantity,
            description: `حذف فاکتور ${invoice.id}`,
            date: new Date().toLocaleDateString('fa-IR'),
            createdAt: new Date().toISOString()
        });
    }

    await saveWarehouseData();
}

// =====================================================
// ╔══════════════════════════════════════════════════════════╗
// ║              بخش ۲۰: حذف مالی بر اساس فاکتور          ║
// ╚══════════════════════════════════════════════════════════╝
// =====================================================

async function deleteFinanceItemByInvoiceId(invoiceId) {
    try {
        const financeRes = await fetch('/api/finance', { headers: getHeaders() });
        const financeResult = await financeRes.json();
        let financeData = financeResult.data || { sales: [], expenses: [], returns: [], wages: [], invoices: [] };
        financeData.invoices = financeData.invoices || [];
        financeData.sales = financeData.sales || [];
        financeData.returns = financeData.returns || [];
        financeData.invoices = financeData.invoices.filter(inv => String(inv.id) !== String(invoiceId));
        financeData.sales = financeData.sales.filter(item => String(item.invoiceId) !== String(invoiceId));
        financeData.returns = financeData.returns.filter(item => String(item.invoiceId) !== String(invoiceId));
        const response = await fetch('/api/finance', { method: 'POST', headers: getHeaders(), body: JSON.stringify(financeData) });
        const result = await response.json();
        if (!response.ok || !result.success) throw new Error(result.message || "حذف اطلاعات مالی فاکتور انجام نشد.");
        return true;
    } catch (error) {
        console.error("خطا در حذف اطلاعات مالی فاکتور:", error);
        throw error;
    }
}

// =====================================================
// ╔══════════════════════════════════════════════════════════╗
// ║              بخش ۲۱: حذف عکس‌ها از دیسک               ║
// ╚══════════════════════════════════════════════════════════╝
// =====================================================

async function deleteInvoiceImagesFromDisk(images) {
    if (!Array.isArray(images) || images.length === 0) return;
    for (let i = 0; i < images.length; i++) {
        const image = images[i];
        if (image.url) {
            try {
                const fileName = image.url.split('/').pop();
                if (fileName) await fetch('/api/delete-invoice-image', { method: 'POST', headers: getHeaders(), body: JSON.stringify({ fileName }) });
            } catch (error) { console.error('خطا در حذف عکس:', error); }
        }
    }
}

// =====================================================
// ╔══════════════════════════════════════════════════════════╗
// ║          بخش ۲۲: خروجی عکس فاکتور (طراحی جدید)       ║
// ╚══════════════════════════════════════════════════════════╝
// =====================================================

async function generateInvoiceImage(invoiceData, customerData = null) {
    let invoice = invoiceData;
    let customer = customerData || (invoiceCustomerId ? findCustomer(invoiceCustomerId) : null);

    if (!invoice) {
        invoice = {
            invoiceNumber: document.getElementById("invoiceNumber")?.value.trim() || "-",
            date: document.getElementById("invoiceDate")?.value.trim() || "-",
            description: document.getElementById("invoiceDescription")?.value.trim() || "-",
            items: getInvoiceItems(),
            images: Array.isArray(invoiceImages) ? invoiceImages : []
        };
        const totals = calculateInvoiceTotal();
        invoice.subtotal = totals.subtotal;
        invoice.discount = totals.discount;
        invoice.total = totals.total;
    }

    invoice.invoiceNumber = invoice.invoiceNumber || "-";
    invoice.date = invoice.date || "-";
    invoice.description = invoice.description || "-";
    invoice.items = Array.isArray(invoice.items) ? invoice.items : [];
    invoice.images = Array.isArray(invoice.images) ? invoice.images : [];
    invoice.subtotal = invoice.subtotal || 0;
    invoice.discount = invoice.discount || 0;
    invoice.total = invoice.total || (invoice.subtotal - invoice.discount);

    const width = 1100;
    const margin = 40;
    const fontTitle = 'bold 32px Vazir, Tahoma, sans-serif';
    const fontHeader = 'bold 20px Vazir, Tahoma, sans-serif';
    const fontBody = '14px Vazir, Tahoma, sans-serif';
    const fontSmall = '12px Vazir, Tahoma, sans-serif';

    const tempCanvas = document.createElement('canvas');
    const tempCtx = tempCanvas.getContext('2d');
    tempCtx.font = fontBody;

    function wrapText(text, maxWidth) {
        if (!text) return [''];
        const chars = String(text).split('');
        const lines = [];
        let line = '';
        for (const ch of chars) {
            const test = line + ch;
            if (tempCtx.measureText(test).width > maxWidth && line.length > 0) {
                lines.push(line);
                line = ch;
            } else {
                line = test;
            }
        }
        if (line) lines.push(line);
        return lines;
    }

    const tableLeft = margin;
    const tableRight = width - margin;
    const tableWidth = tableRight - tableLeft;
    const colName = 240;
    const colCode = 70;
    const colQty = 50;
    const colPrice = 90;
    const colTotal = 100;
    const colGap = (tableWidth - (colName + colCode + colQty + colPrice + colTotal)) / 4;

    const itemNameMaxWidth = colName - 10;
    const descMaxWidth = tableWidth - 20;

    const itemLineCounts = invoice.items.map(item => Math.max(1, wrapText(item.name || '-', itemNameMaxWidth).length));
    const itemAreaHeight = invoice.items.reduce((sum, _, i) => sum + (itemLineCounts[i] * 24) + 6, 0) + 20;
    const descLines = invoice.description && invoice.description !== '-' ? wrapText(invoice.description, descMaxWidth).length : 0;
    const descHeight = descLines * 20 + 20;
    const imageAreaHeight = invoice.images.length ? Math.ceil(invoice.images.length / 3) * 150 + 40 : 0;
    const headerHeight = 140;
    const customerBoxHeight = 80;
    const tableHeaderHeight = 45;
    const summaryHeight = 140;
    const footerHeight = 30;

    const totalHeight = margin * 2 + headerHeight + customerBoxHeight + tableHeaderHeight + itemAreaHeight + descHeight + imageAreaHeight + summaryHeight + footerHeight + 30;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = Math.max(800, totalHeight);
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#f8f9fb';
    ctx.fillRect(0, 0, width, canvas.height);
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = 'rgba(0,0,0,0.06)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 2;
    ctx.fillRect(margin - 5, margin - 5, width - 2 * margin + 10, canvas.height - 2 * margin + 10);
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;

    ctx.fillStyle = '#d4a847';
    ctx.fillRect(margin, margin, width - 2 * margin, 5);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#0a1628';
    ctx.font = fontTitle;
    ctx.fillText('piuuma', width - margin - 15, margin + 50);
    ctx.font = fontHeader;
    ctx.fillStyle = '#2a3a5a';
    ctx.fillText('فاکتور رسمی فروش', width - margin - 15, margin + 80);
    ctx.font = fontSmall;
    ctx.fillStyle = '#666';
    ctx.fillText('شماره: ' + invoice.invoiceNumber, width - margin - 15, margin + 105);
    ctx.fillText('تاریخ: ' + invoice.date, width - margin - 15, margin + 125);

    ctx.strokeStyle = '#e2e5ea';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(margin, margin + headerHeight);
    ctx.lineTo(width - margin, margin + headerHeight);
    ctx.stroke();

    let y = margin + headerHeight + 8;
    ctx.fillStyle = '#f8f9fb';
    ctx.fillRect(margin, y, width - 2 * margin, customerBoxHeight);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#0a1628';
    ctx.font = 'bold 18px Vazir, Tahoma, sans-serif';
    ctx.fillText('مشتری: ' + (customer ? customer.name : '-'), margin + 15, y + 25);
    ctx.fillStyle = '#555';
    ctx.font = fontSmall;
    ctx.fillText('تلفن: ' + (customer ? customer.phone : '-'), margin + 15, y + 48);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#555';
    ctx.fillText('نوع: ' + (customer ? (customerTypes[customer.type]?.name || '-') : '-'), width - margin - 15, y + 25);

    y += customerBoxHeight + 15;

    ctx.fillStyle = '#0a1628';
    ctx.fillRect(tableLeft, y, tableWidth, tableHeaderHeight);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 14px Vazir, Tahoma, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('نام کالا', tableLeft + colName, y + 28);
    ctx.textAlign = 'center';
    ctx.fillText('کد', tableLeft + colName + colGap + colCode / 2, y + 28);
    ctx.fillText('تعداد', tableLeft + colName + colGap + colCode + colGap + colQty / 2, y + 28);
    ctx.fillText('قیمت واحد', tableLeft + colName + colGap + colCode + colGap + colQty + colGap + colPrice / 2, y + 28);
    ctx.fillText('جمع', tableLeft + colName + colGap + colCode + colGap + colQty + colGap + colPrice + colGap + colTotal / 2, y + 28);

    y += tableHeaderHeight;
    ctx.font = fontBody;
    const rowHeight = 24;

    invoice.items.forEach((item, index) => {
        if (index % 2 === 0) {
            ctx.fillStyle = '#f8f9fb';
            ctx.fillRect(tableLeft, y, tableWidth, itemLineCounts[index] * rowHeight + 4);
        }
        ctx.fillStyle = '#333';
        ctx.textAlign = 'right';
        const nameLines = wrapText(item.name || '-', itemNameMaxWidth);
        nameLines.forEach((line, lineIndex) => {
            ctx.fillText(line, tableLeft + colName, y + 16 + lineIndex * rowHeight);
        });

        ctx.textAlign = 'center';
        ctx.fillText(escapeHtml(item.code || '-'), tableLeft + colName + colGap + colCode / 2, y + 16);
        ctx.fillText(formatMoney(item.quantity), tableLeft + colName + colGap + colCode + colGap + colQty / 2, y + 16);
        ctx.fillText(formatMoney(item.price), tableLeft + colName + colGap + colCode + colGap + colQty + colGap + colPrice / 2, y + 16);
        ctx.fillText(formatMoney(item.total), tableLeft + colName + colGap + colCode + colGap + colQty + colGap + colPrice + colGap + colTotal / 2, y + 16);

        y += itemLineCounts[index] * rowHeight + 4;
    });

    if (invoice.description && invoice.description !== '-') {
        y += 8;
        ctx.textAlign = 'right';
        ctx.fillStyle = '#666';
        ctx.font = fontSmall;
        const descLinesArr = wrapText(invoice.description, descMaxWidth);
        descLinesArr.forEach(line => {
            ctx.fillText('توضیحات: ' + line, margin + 8, y);
            y += 20;
        });
    }

    if (invoice.images.length > 0) {
        y += 8;
        ctx.strokeStyle = '#e2e5ea';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(margin, y);
        ctx.lineTo(width - margin, y);
        ctx.stroke();
        y += 18;

        ctx.fillStyle = '#0a1628';
        ctx.font = 'bold 18px Vazir, Tahoma, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('عکس محصولات تحویل‌شده', margin + 8, y);
        y += 12;

        const imageWidth = 220;
        const imageHeight = 140;
        const maxColumns = 3;
        const gap = 10;
        for (let i = 0; i < invoice.images.length; i++) {
            try {
                const img = await loadImageForCanvas(invoice.images[i].data || invoice.images[i].url);
                const column = i % maxColumns;
                const row = Math.floor(i / maxColumns);
                const imageX = margin + column * (imageWidth + gap);
                const imageY = y + row * (imageHeight + gap);

                ctx.save();
                ctx.beginPath();
                ctx.rect(imageX, imageY, imageWidth, imageHeight);
                ctx.clip();
                const scale = Math.max(imageWidth / img.width, imageHeight / img.height);
                const drawWidth = img.width * scale;
                const drawHeight = img.height * scale;
                const drawX = imageX + (imageWidth - drawWidth) / 2;
                const drawY = imageY + (imageHeight - drawHeight) / 2;
                ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
                ctx.restore();
                ctx.strokeStyle = '#ddd';
                ctx.lineWidth = 1;
                ctx.strokeRect(imageX, imageY, imageWidth, imageHeight);
            } catch (error) {
                console.error('خطا در بارگذاری عکس:', error);
            }
        }
        y += Math.ceil(invoice.images.length / maxColumns) * (imageHeight + gap);
    }

    y += 10;
    const summaryBoxY = y;
    ctx.fillStyle = '#f8f9fb';
    ctx.fillRect(margin, summaryBoxY, width - 2 * margin, summaryHeight);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#0a1628';
    ctx.font = 'bold 18px Vazir, Tahoma, sans-serif';
    ctx.fillText('جمع کالاها:', margin + 20, summaryBoxY + 30);
    ctx.textAlign = 'left';
    ctx.fillText(formatMoney(invoice.subtotal) + ' تومان', width - margin - 20, summaryBoxY + 30);

    ctx.textAlign = 'right';
    ctx.fillText('تخفیف:', margin + 20, summaryBoxY + 60);
    ctx.textAlign = 'left';
    ctx.fillText(formatMoney(invoice.discount) + ' تومان', width - margin - 20, summaryBoxY + 60);

    ctx.fillStyle = '#d4a847';
    ctx.font = 'bold 22px Vazir, Tahoma, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('مبلغ نهایی:', margin + 20, summaryBoxY + 100);
    ctx.textAlign = 'left';
    ctx.fillText(formatMoney(invoice.total) + ' تومان', width - margin - 20, summaryBoxY + 100);

    ctx.fillStyle = '#999';
    ctx.font = '12px Vazir, Tahoma, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('تشکر از خرید شما | piuuma | باشگاه مشتریان', width / 2, canvas.height - 20);

    try {
        const image = canvas.toDataURL('image/png', 1.0);
        const link = document.createElement('a');
        link.href = image;
        link.download = 'فاکتور-' + invoice.invoiceNumber + '.png';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showNotification('تصویر فاکتور با موفقیت ساخته شد.', 'success', '✅ موفق');
    } catch (error) {
        console.error('خطا در ساخت تصویر:', error);
        showNotification('ساخت تصویر فاکتور با خطا مواجه شد.', 'error', '❌ خطا');
    }
}

function loadImageForCanvas(src) {
    return new Promise(function(resolve, reject) {
        const image = new Image();
        image.onload = function() { resolve(image); };
        image.onerror = function(error) { reject(error); };
        image.src = src;
    });
}

// =====================================================
// ╔══════════════════════════════════════════════════════════╗
// ║              بخش ۲۳: راه‌اندازی اولیه                 ║
// ╚══════════════════════════════════════════════════════════╝
// =====================================================

document.addEventListener("DOMContentLoaded", async function() {
    console.log("piuuma | باشگاه مشتریان - شروع...");
    initializeMap();
    await loadCustomers();
    await loadWarehouseData();
    ensureInvoiceImageSection();
    initializeCustomerTypeDropdown();

    const urlParams = new URLSearchParams(window.location.search);
    const customerParam = urlParams.get('customer') || urlParams.get('customerId');
    if (customerParam) {
        const customerFromUrl = findCustomer(customerParam);
        if (customerFromUrl) {
            showCustomer(customerFromUrl.id);
            if (customerFromUrl.lat !== null && customerFromUrl.lng !== null && map) {
                map.setView([Number(customerFromUrl.lat), Number(customerFromUrl.lng)], 16, { animate: true });
            }
        }
    }

    const searchInput = document.getElementById('customerSearchInput');
    const statusFilter = document.getElementById('customerStatusFilter');
    if (searchInput && statusFilter) {
        searchInput.addEventListener('input', renderCustomersList);
        statusFilter.addEventListener('change', renderCustomersList);
    }

    console.log("piuuma | باشگاه مشتریان - آماده است.");
});

if (!CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function(x, y, w, h, radii) {
        const r = typeof radii === 'number' ? radii : (radii || 0);
        this.moveTo(x + r, y);
        this.arcTo(x + w, y, x + w, y + h, r);
        this.arcTo(x + w, y + h, x, y + h, r);
        this.arcTo(x, y + h, x, y, r);
        this.arcTo(x, y, x + w, y, r);
        return this;
    };
}

// =====================================================
// ╔══════════════════════════════════════════════════════════╗
// ║              بخش ۲۴: منطق نشان مشتری                  ║
// ╚══════════════════════════════════════════════════════════╝
// =====================================================

function initializeCustomerTypeDropdown() {
    if (!customerTypeDropdown) return;

    const list = customerTypeList;
    const pinnedValues = ['male', 'female'];

    customerTypesList.forEach(type => {
        if (pinnedValues.includes(type.key)) return;
        const option = document.createElement('div');
        option.className = 'customer-type-option';
        option.dataset.value = type.key;
        option.innerHTML = `
            <span class="type-icon">${type.icon}</span>
            <span class="type-name">${escapeHtml(type.name)}</span>
        `;
        option.addEventListener('click', function() {
            selectCustomerType(type.key, type.name, type.icon);
        });
        list.appendChild(option);
    });

    customerTypeSelected.addEventListener('click', function(e) {
        e.stopPropagation();
        customerTypeDropdown.classList.toggle('open');
    });

    document.addEventListener('click', function(e) {
        if (!customerTypeDropdown.contains(e.target)) {
            customerTypeDropdown.classList.remove('open');
        }
    });

    if (customerTypeSearch) {
        customerTypeSearch.addEventListener('input', function() {
            const query = this.value.trim();
            filterCustomerTypeOptions(query);
        });
    }

    const pinnedOptions = list.querySelectorAll('.customer-type-option.pinned');
    pinnedOptions.forEach(option => {
        option.addEventListener('click', function() {
            const key = this.dataset.value;
            const type = customerTypes[key];
            selectCustomerType(key, type.name, type.icon);
        });
    });

    setCustomerType('male');
}

function filterCustomerTypeOptions(query) {
    const options = customerTypeList.querySelectorAll('.customer-type-option:not(.pinned)');
    const trimmedQuery = query.trim();
    options.forEach(option => {
        const name = option.querySelector('.type-name').textContent;
        if (!trimmedQuery || name.includes(trimmedQuery)) {
            option.style.display = 'flex';
        } else {
            option.style.display = 'none';
        }
    });
    const pinned = customerTypeList.querySelectorAll('.customer-type-option.pinned');
    pinned.forEach(option => option.style.display = 'flex');
}

function selectCustomerType(key, name, icon) {
    if (newCustomerTypeInput) newCustomerTypeInput.value = key;
    if (customerTypeSelectedIcon) customerTypeSelectedIcon.textContent = icon;
    if (customerTypeSelectedName) customerTypeSelectedName.textContent = name;
    if (customerTypeDropdown) customerTypeDropdown.classList.remove('open');
    if (customerTypeSearch) customerTypeSearch.value = '';
    const options = customerTypeList.querySelectorAll('.customer-type-option');
    options.forEach(option => option.style.display = 'flex');
}