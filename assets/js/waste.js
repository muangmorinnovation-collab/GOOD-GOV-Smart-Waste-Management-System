/**
 * waste.js — Waste Fee Collection System
 * Mock Data + Core Logic + localStorage Helpers
 * GOOD GOV Municipality Platform
 */

// ============================================
// MOCK DATA — ข้อมูลตัวอย่าง 30 ครัวเรือน
// ============================================
const WASTE_DEFAULT_FEE_TYPES = [
    { id: 'FT01', type: 'บ้านพัก', fee: 40 },
    { id: 'FT02', type: 'ร้านค้า', fee: 120 },
    { id: 'FT03', type: 'อาคาร', fee: 300 },
    { id: 'FT04', type: 'โรงงาน', fee: 2500 }
];

const WASTE_DEFAULT_CUSTOMERS = [
    { id:'WC001', house_no:'12/1', moo:'1', name:'นายสมควร ขยัน', id_card:'1100700123456', phone:'081-234-5601', type:'บ้านพัก', fee:40, start_date:'2023-10-01', status:'active', lat:14.8820, lng:102.0150, note:'' },
    { id:'WC002', house_no:'12/2', moo:'1', name:'นางสมหญิง รักสะอาด', id_card:'1100700123457', phone:'081-234-5602', type:'ร้านค้า', fee:120, start_date:'2023-10-01', status:'active', lat:14.8825, lng:102.0155, note:'' },
    { id:'WC003', house_no:'15/5', moo:'2', name:'บจก. เจริญพาณิชย์', id_card:'0105549000001', phone:'044-256-789', type:'โรงงาน', fee:2500, start_date:'2023-10-01', status:'active', lat:14.8830, lng:102.0160, note:'โรงงานผลิตน้ำดื่ม' },
    { id:'WC004', house_no:'33/1', moo:'3', name:'นางประนอม ใจบุญ', id_card:'1100700123458', phone:'081-234-5604', type:'บ้านพัก', fee:40, start_date:'2023-10-01', status:'active', lat:14.8835, lng:102.0165, note:'' },
    { id:'WC005', house_no:'45/2', moo:'1', name:'นายชัยวัฒน์ มั่นคง', id_card:'1100700123459', phone:'081-234-5605', type:'บ้านพัก', fee:40, start_date:'2023-10-01', status:'active', lat:14.8840, lng:102.0170, note:'' },
    { id:'WC006', house_no:'50/1', moo:'2', name:'นางวิไลวรรณ งามตา', id_card:'1100700123460', phone:'081-234-5606', type:'บ้านพัก', fee:40, start_date:'2024-01-01', status:'active', lat:14.8845, lng:102.0175, note:'' },
    { id:'WC007', house_no:'55/3', moo:'1', name:'นายชูชาติ มั่งมี', id_card:'1100700123461', phone:'081-234-5607', type:'ร้านค้า', fee:150, start_date:'2023-10-01', status:'active', lat:14.8850, lng:102.0180, note:'ร้านชำ' },
    { id:'WC008', house_no:'60/1', moo:'3', name:'นายสมพงษ์ ยินดี', id_card:'1100700123462', phone:'081-234-5608', type:'บ้านพัก', fee:40, start_date:'2023-10-01', status:'active', lat:14.8855, lng:102.0185, note:'' },
    { id:'WC009', house_no:'62/4', moo:'2', name:'นางสุภาพร ดีใจ', id_card:'1100700123463', phone:'081-234-5609', type:'บ้านพัก', fee:40, start_date:'2023-10-01', status:'active', lat:14.8860, lng:102.0190, note:'' },
    { id:'WC010', house_no:'70/2', moo:'1', name:'นายวิชัย เก่งกล้า', id_card:'1100700123464', phone:'081-234-5610', type:'อาคาร', fee:300, start_date:'2023-10-01', status:'active', lat:14.8865, lng:102.0195, note:'อาคารพาณิชย์' },
    { id:'WC011', house_no:'71/1', moo:'1', name:'นางมาลี สวยงาม', id_card:'1100700123465', phone:'081-234-5611', type:'บ้านพัก', fee:40, start_date:'2023-10-01', status:'active', lat:14.8870, lng:102.0200, note:'' },
    { id:'WC012', house_no:'80/5', moo:'2', name:'นายประสิทธิ์ ทำดี', id_card:'1100700123466', phone:'081-234-5612', type:'บ้านพัก', fee:40, start_date:'2024-04-01', status:'active', lat:14.8875, lng:102.0205, note:'' },
    { id:'WC013', house_no:'85/1', moo:'3', name:'นางนภา ท้องฟ้า', id_card:'1100700123467', phone:'081-234-5613', type:'ร้านค้า', fee:100, start_date:'2023-10-01', status:'active', lat:14.8880, lng:102.0210, note:'ร้านเสริมสวย' },
    { id:'WC014', house_no:'90/2', moo:'1', name:'นายสุรชัย อดทน', id_card:'1100700123468', phone:'081-234-5614', type:'บ้านพัก', fee:40, start_date:'2023-10-01', status:'active', lat:14.8885, lng:102.0215, note:'' },
    { id:'WC015', house_no:'95/3', moo:'2', name:'นางจันทร์ สว่าง', id_card:'1100700123469', phone:'081-234-5615', type:'บ้านพัก', fee:40, start_date:'2023-10-01', status:'active', lat:14.8890, lng:102.0220, note:'' },
    { id:'WC016', house_no:'100/1', moo:'3', name:'นายทองดี มีทรัพย์', id_card:'1100700123470', phone:'081-234-5616', type:'ร้านค้า', fee:200, start_date:'2023-10-01', status:'active', lat:14.8895, lng:102.0225, note:'ร้านอาหาร' },
    { id:'WC017', house_no:'105/2', moo:'1', name:'นางรัตนา สดใส', id_card:'1100700123471', phone:'081-234-5617', type:'บ้านพัก', fee:40, start_date:'2023-10-01', status:'active', lat:14.8900, lng:102.0230, note:'' },
    { id:'WC018', house_no:'110/4', moo:'2', name:'นายวิทยา ปราชญ์', id_card:'1100700123472', phone:'081-234-5618', type:'บ้านพัก', fee:40, start_date:'2023-10-01', status:'active', lat:14.8905, lng:102.0235, note:'' },
    { id:'WC019', house_no:'115/1', moo:'3', name:'นางพิมพ์ บุษบา', id_card:'1100700123473', phone:'081-234-5619', type:'บ้านพัก', fee:40, start_date:'2023-10-01', status:'active', lat:14.8910, lng:102.0240, note:'' },
    { id:'WC020', house_no:'120/3', moo:'1', name:'นายบุญมี โชคดี', id_card:'1100700123474', phone:'081-234-5620', type:'อาคาร', fee:500, start_date:'2023-10-01', status:'active', lat:14.8915, lng:102.0245, note:'หอพัก' },
    { id:'WC021', house_no:'125/2', moo:'2', name:'นางสายใจ อ่อนหวาน', id_card:'1100700123475', phone:'081-234-5621', type:'บ้านพัก', fee:40, start_date:'2023-10-01', status:'active', lat:14.8920, lng:102.0250, note:'' },
    { id:'WC022', house_no:'130/1', moo:'3', name:'นายสมศักดิ์ รุ่งเรือง', id_card:'1100700123476', phone:'081-234-5622', type:'ร้านค้า', fee:80, start_date:'2023-10-01', status:'active', lat:14.8925, lng:102.0255, note:'ร้านซ่อมรถ' },
    { id:'WC023', house_no:'135/4', moo:'1', name:'นางอรุณ แจ่มใส', id_card:'1100700123477', phone:'081-234-5623', type:'บ้านพัก', fee:40, start_date:'2024-07-01', status:'active', lat:14.8930, lng:102.0260, note:'' },
    { id:'WC024', house_no:'140/2', moo:'2', name:'นายอนันต์ ยืนยง', id_card:'1100700123478', phone:'081-234-5624', type:'บ้านพัก', fee:40, start_date:'2023-10-01', status:'active', lat:14.8935, lng:102.0265, note:'' },
    { id:'WC025', house_no:'145/1', moo:'3', name:'นางลำดวน หอมกลิ่น', id_card:'1100700123479', phone:'081-234-5625', type:'บ้านพัก', fee:40, start_date:'2023-10-01', status:'active', lat:14.8940, lng:102.0270, note:'' },
    { id:'WC026', house_no:'150/3', moo:'1', name:'นายกิตติ ชาญชัย', id_card:'1100700123480', phone:'081-234-5626', type:'โรงงาน', fee:1500, start_date:'2023-10-01', status:'active', lat:14.8945, lng:102.0275, note:'โรงสีข้าว' },
    { id:'WC027', house_no:'155/2', moo:'2', name:'นางเพ็ญ นวล', id_card:'1100700123481', phone:'081-234-5627', type:'บ้านพัก', fee:40, start_date:'2023-10-01', status:'active', lat:14.8950, lng:102.0280, note:'' },
    { id:'WC028', house_no:'160/1', moo:'3', name:'นายสำเริง ขำขัน', id_card:'1100700123482', phone:'081-234-5628', type:'บ้านพัก', fee:40, start_date:'2023-10-01', status:'cancelled', lat:14.8955, lng:102.0285, note:'ย้ายออก 2025' },
    { id:'WC029', house_no:'165/4', moo:'1', name:'นางกัลยา ภักดี', id_card:'1100700123483', phone:'081-234-5629', type:'ร้านค้า', fee:100, start_date:'2023-10-01', status:'active', lat:14.8960, lng:102.0290, note:'ร้านขายยา' },
    { id:'WC030', house_no:'170/2', moo:'2', name:'นายเสรี ปลอดภัย', id_card:'1100700123484', phone:'081-234-5630', type:'บ้านพัก', fee:40, start_date:'2023-10-01', status:'active', lat:14.8965, lng:102.0295, note:'' },
];

const WASTE_MONTHS = ['ต.ค.','พ.ย.','ธ.ค.','ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.'];
const WASTE_MONTH_KEYS = ['oct','nov','dec','jan','feb','mar','apr','may','jun','jul','aug','sep'];

function applyStartDateExemptions(ms, customerList = null) {
    const customers = Array.isArray(customerList)
        ? customerList
        : (typeof getWasteCustomers === 'function' ? getWasteCustomers() : []);
    const now = new Date();
    const currentFy = now.getMonth() >= 9 ? now.getFullYear() + 544 : now.getFullYear() + 543;
    
    customers.forEach(c => {
        if (!c.start_date || c.start_date === '') return;
        
        const d = new Date(c.start_date);
        if (isNaN(d.getTime())) return;
        
        const startYear = d.getFullYear(); 
        const startMonth = d.getMonth(); 
        const startFy = startMonth >= 9 ? startYear + 544 : startYear + 543;
        
        if (!ms[c.id]) ms[c.id] = {};
        
        for (let fy = 2567; fy <= currentFy + 2; fy++) {
            if (!ms[c.id][fy]) ms[c.id][fy] = {};
            
            WASTE_MONTH_KEYS.forEach((mk, i) => {
                if (ms[c.id][fy][mk] === 'paid' || ms[c.id][fy][mk] === 'pending') return;
                
                if (fy < startFy) {
                    ms[c.id][fy][mk] = 'exempted';
                } else if (fy === startFy) {
                    const keyMonth = i < 3 ? i + 9 : i - 3;
                    
                    if (startMonth >= 9) {
                        if (keyMonth >= 9 && keyMonth < startMonth) {
                            ms[c.id][fy][mk] = 'exempted';
                        }
                    } else {
                        if (keyMonth >= 9 || keyMonth < startMonth) {
                            ms[c.id][fy][mk] = 'exempted';
                        }
                    }
                }
            });
        }
    });
    return ms;
}

// Generate monthly status for each customer with Fiscal Year support
function generateDefaultMonthlyStatus() {
    const statuses = {};
    const years = ['2567', '2568'];
    WASTE_DEFAULT_CUSTOMERS.forEach(c => {
        if (c.status === 'cancelled') return;
        statuses[c.id] = {};
        
        years.forEach(year => {
            const s = {};
            WASTE_MONTH_KEYS.forEach((mk, i) => {
                if (year === '2567') {
                    s[mk] = 'paid'; // All paid in previous year
                } else {
                    // For 2568 (current year)
                    if (i < 6) s[mk] = 'paid';
                    else if (i === 6) s[mk] = Math.random() > 0.3 ? 'paid' : 'unpaid';
                    else s[mk] = 'unpaid';
                }
            });
            statuses[c.id][year] = s;
        });
        
        // Some customers fully paid for 2568
        if (['WC001','WC004','WC005','WC008','WC011','WC014','WC017'].includes(c.id)) {
            WASTE_MONTH_KEYS.forEach(mk => statuses[c.id]['2568'][mk] = 'paid');
        }
        // Some have pending
        if (['WC003','WC010'].includes(c.id)) { statuses[c.id]['2568']['apr'] = 'pending'; }
    });
    return statuses;
}

// Default payments mock
function generateDefaultPayments() {
    const payments = [];
    const now = new Date();
    const names = WASTE_DEFAULT_CUSTOMERS.filter(c=>c.status==='active').slice(0,15);
    names.forEach((c, i) => {
        const d = new Date(now);
        d.setDate(d.getDate() - i);
        payments.push({
            id: 'PAY' + String(i+1).padStart(4,'0'),
            receipt_no: `REC-${String(i+1).padStart(5,'0')}/${now.getMonth() >= 9 ? now.getFullYear() + 543 + 1 : now.getFullYear() + 543}`,
            customer_id: c.id, customer_name: c.name, house_no: c.house_no + ' ม.' + c.moo,
            amount: c.fee, months_paid: ['เม.ย.'], method: i%3===0?'เงินสด':i%3===1?'โอน':'QR PromptPay',
            date: d.toISOString().split('T')[0], time: `${9+i%8}:${String(i*7%60).padStart(2,'0')}`,
            status: 'completed', staff: 'นายอำนวย การเงิน', source: i<3?'citizen-portal':'walk-in'
        });
    });
    return payments;
}

const WASTE_DEFAULT_STAFF = [
    { id:'WS001', name:'นายอำนวย การเงิน', position:'หัวหน้างานจัดเก็บรายได้', username:'amnuay', role:'Admin', phone:'081-999-0001', status:'active' },
    { id:'WS002', name:'นางสาวพรทิพย์ รักษ์เงิน', position:'นักวิชาการเงินและบัญชี', username:'porntip', role:'Finance Officer', phone:'081-999-0002', status:'active' },
    { id:'WS003', name:'นายสุริยา เที่ยงธรรม', position:'เจ้าพนักงานจัดเก็บรายได้', username:'suriya', role:'Collector', phone:'081-999-0003', status:'active' },
    { id:'WS004', name:'นางสาวนันทนา ยิ้มแย้ม', position:'เจ้าพนักงานจัดเก็บรายได้', username:'nantana', role:'Collector', phone:'081-999-0004', status:'active' },
    { id:'WS005', name:'นายประเสริฐ มุ่งมั่น', position:'พนักงานจ้าง', username:'prasert', role:'Collector', phone:'081-999-0005', status:'inactive' },
];

const WASTE_DEFAULT_REGISTER_REQUESTS = [
    { id:'REG001', name:'นายใหม่ มาแรง', house_no:'180/1', moo:'1', phone:'089-111-2222', type:'บ้านพัก', date:'2026-04-20', status:'pending', note:'' },
    { id:'REG002', name:'นางสาวดาว สวรรค์', house_no:'185/3', moo:'2', phone:'089-333-4444', type:'ร้านค้า', date:'2026-04-18', status:'approved', note:'อนุมัติแล้ว' },
    { id:'REG003', name:'บจก. ทองคำ', house_no:'200/1', moo:'3', phone:'044-999-888', type:'โรงงาน', date:'2026-04-25', status:'pending', note:'' },
    { id:'REG004', name:'นายสดใส จิตดี', house_no:'190/2', moo:'1', phone:'089-555-6666', type:'บ้านพัก', date:'2026-05-01', status:'pending', note:'' },
    { id:'REG005', name:'นางพิศมัย รักเรียน', house_no:'195/4', moo:'2', phone:'089-777-8888', type:'อาคาร', date:'2026-05-03', status:'rejected', note:'ข้อมูลไม่ครบ' },
];

const WASTE_DEFAULT_CANCEL_REQUESTS = [
    { id:'CAN001', customer_id:'WC028', name:'นายสำเริง ขำขัน', house_no:'160/1 ม.3', reason:'ย้ายออก', date:'2025-09-15', status:'approved', note:'' },
    { id:'CAN002', customer_id:'WC015', name:'นางจันทร์ สว่าง', house_no:'95/3 ม.2', reason:'ไม่มีผู้อยู่อาศัย', date:'2026-04-10', status:'pending', note:'' },
    { id:'CAN003', customer_id:'WC018', name:'นายวิทยา ปราชญ์', house_no:'110/4 ม.2', reason:'รื้อถอนอาคาร', date:'2026-04-28', status:'pending', note:'' },
];

// ============================================
// localStorage CRUD Helpers
// ============================================
const STORAGE_KEYS = {
    customers: 'waste_customers',
    feeTypes: 'waste_fee_types',
    payments: 'waste_payments',
    monthlyStatus: 'waste_monthly_status',
    staff: 'waste_staff',
    registerReqs: 'waste_register_requests',
    cancelReqs: 'waste_cancel_requests',
    receiptCounter: 'waste_receipt_counter',
    customYears: 'waste_custom_years',
    exemptions: 'waste_exemptions',
    settings: 'waste_settings',
    feeHistory: 'waste_fee_history'
};

function isSupabaseConnected() {
    return typeof supabaseClient !== 'undefined' && !!supabaseClient;
}

let stateSettings = null;
async function fetchWasteSettings() {
    if (isSupabaseConnected()) {
        const { data, error } = await supabaseClient.from('waste_settings').select('*').limit(1);
        if (!error && data && data.length > 0) {
            stateSettings = data[0];
            return stateSettings;
        }
        if (error) console.warn('Supabase fetch waste_settings error:', error);
        stateSettings = stateSettings || {};
        return stateSettings;
    }
    stateSettings = JSON.parse(localStorage.getItem(STORAGE_KEYS.settings) || '{}');
    return stateSettings;
}

function getWasteSettings() {
    if (stateSettings !== null) return stateSettings;
    if (isSupabaseConnected()) return {};
    try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.settings) || '{}'); }
    catch (e) { return {}; }
}

function initWasteData() {
    if (isSupabaseConnected()) {
        // When connected to Supabase, never seed mock data into localStorage
        // and remove stale heavy caches so payment/fee data always comes live from Supabase
        const staleKeys = [
            STORAGE_KEYS.customers,
            STORAGE_KEYS.feeTypes,
            STORAGE_KEYS.payments,
            STORAGE_KEYS.monthlyStatus,
            STORAGE_KEYS.staff,
            STORAGE_KEYS.registerReqs,
            STORAGE_KEYS.cancelReqs,
            STORAGE_KEYS.exemptions,
            STORAGE_KEYS.feeHistory
        ];
        staleKeys.forEach(k => {
            try { localStorage.removeItem(k); } catch (e) {}
        });
        return;
    }
    if (!localStorage.getItem(STORAGE_KEYS.feeTypes)) localStorage.setItem(STORAGE_KEYS.feeTypes, JSON.stringify(WASTE_DEFAULT_FEE_TYPES));
    if (!localStorage.getItem(STORAGE_KEYS.customers)) localStorage.setItem(STORAGE_KEYS.customers, JSON.stringify(WASTE_DEFAULT_CUSTOMERS));
    if (!localStorage.getItem(STORAGE_KEYS.payments)) localStorage.setItem(STORAGE_KEYS.payments, JSON.stringify(generateDefaultPayments()));
    if (!localStorage.getItem(STORAGE_KEYS.monthlyStatus)) localStorage.setItem(STORAGE_KEYS.monthlyStatus, JSON.stringify(generateDefaultMonthlyStatus()));
    if (!localStorage.getItem(STORAGE_KEYS.staff)) localStorage.setItem(STORAGE_KEYS.staff, JSON.stringify(WASTE_DEFAULT_STAFF));
    if (!localStorage.getItem(STORAGE_KEYS.registerReqs)) localStorage.setItem(STORAGE_KEYS.registerReqs, JSON.stringify(WASTE_DEFAULT_REGISTER_REQUESTS));
    if (!localStorage.getItem(STORAGE_KEYS.cancelReqs)) localStorage.setItem(STORAGE_KEYS.cancelReqs, JSON.stringify(WASTE_DEFAULT_CANCEL_REQUESTS));
    if (!localStorage.getItem(STORAGE_KEYS.receiptCounter)) localStorage.setItem(STORAGE_KEYS.receiptCounter, '20');
    if (!localStorage.getItem(STORAGE_KEYS.exemptions)) localStorage.setItem(STORAGE_KEYS.exemptions, JSON.stringify([]));
    if (!localStorage.getItem(STORAGE_KEYS.feeHistory)) localStorage.setItem(STORAGE_KEYS.feeHistory, JSON.stringify([]));
}

function getWasteData(key) {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEYS[key])) || []; }
    catch(e) { return []; }
}

function saveWasteData(key, data) {
    // Skip writing heavy database tables to localStorage when Supabase is active
    if (isSupabaseConnected() && key !== 'customYears') return;
    try {
        localStorage.setItem(STORAGE_KEYS[key], JSON.stringify(data));
    } catch (e) {
        console.warn(`Local storage quota exceeded for ${key}. Skipping local cache.`);
    }
}

// Global state for in-memory live Supabase data
let stateFeeTypes = null;
let stateCustomers = null;
let statePayments = null;
let stateMonthlyStatus = null;
let stateMonthlyStatusRaw = null;
let stateStaff = null;
let stateRegisterReqs = null;
let stateCancelReqs = null;

// Fast O(1) lookup caches to prevent O(N^2) / O(N*M) browser freezes on large datasets
let _wasteCacheVersion = 0;
let _cachedCustomersRef = null;
let _cachedCustomersLen = -1;
let _wasteCustomerByIdMap = null;

let _cachedFeeHistoryRef = null;
let _cachedFeeHistoryLen = -1;
let _wasteFeeHistoryByCustMap = null;
let _wasteSortedFeeHistoryCache = null;
let _wasteSortedFeeHistoryVersion = -1;

let _cachedPaymentsRef = null;
let _cachedPaymentsLen = -1;
let _wastePaymentsByCustMap = null;
let _wastePaymentsByIdMap = null;

let _wasteReconciledMsCache = null;
let _wasteReconciledMsVersion = -1;

function invalidateWasteCache(scope = 'all') {
    _wasteCacheVersion++;
    if (scope === 'all' || scope === 'customers') {
        _wasteCustomerByIdMap = null;
        _wasteSortedFeeHistoryCache = null;
        _wasteReconciledMsCache = null;
    }
    if (scope === 'all' || scope === 'feeHistory') {
        _wasteFeeHistoryByCustMap = null;
        _wasteSortedFeeHistoryCache = null;
    }
    if (scope === 'all' || scope === 'payments') {
        _wastePaymentsByCustMap = null;
        _wastePaymentsByIdMap = null;
        _wasteReconciledMsCache = null;
    }
    if (scope === 'all' || scope === 'monthlyStatus' || scope === 'exemptions') {
        _wasteReconciledMsCache = null;
    }
}

function getWasteCustomerById(customerId) {
    if (!customerId) return null;
    const customers = getWasteCustomers();
    if (!_wasteCustomerByIdMap || _cachedCustomersRef !== customers || _cachedCustomersLen !== customers.length) {
        _wasteCustomerByIdMap = new Map();
        for (let i = 0; i < customers.length; i++) {
            const c = customers[i];
            if (c && c.id) _wasteCustomerByIdMap.set(c.id, c);
        }
        _cachedCustomersRef = customers;
        _cachedCustomersLen = customers.length;
    }
    return _wasteCustomerByIdMap.get(customerId) || null;
}

function getWasteFeeHistoryMap() {
    const all = stateFeeHistory !== null
        ? stateFeeHistory
        : (isSupabaseConnected() ? [] : getWasteData('feeHistory'));
    if (!_wasteFeeHistoryByCustMap || _cachedFeeHistoryRef !== all || _cachedFeeHistoryLen !== (Array.isArray(all) ? all.length : 0)) {
        _wasteFeeHistoryByCustMap = new Map();
        if (Array.isArray(all)) {
            for (let i = 0; i < all.length; i++) {
                const h = all[i];
                if (!h || !h.customer_id) continue;
                let list = _wasteFeeHistoryByCustMap.get(h.customer_id);
                if (!list) {
                    list = [];
                    _wasteFeeHistoryByCustMap.set(h.customer_id, list);
                }
                list.push(h);
            }
        }
        _cachedFeeHistoryRef = all;
        _cachedFeeHistoryLen = Array.isArray(all) ? all.length : 0;
        _wasteSortedFeeHistoryCache = null;
    }
    return _wasteFeeHistoryByCustMap;
}

function ensureWastePaymentsIndex() {
    const payments = getWastePayments();
    if (!_wastePaymentsByCustMap || !_wastePaymentsByIdMap || _cachedPaymentsRef !== payments || _cachedPaymentsLen !== (Array.isArray(payments) ? payments.length : 0)) {
        _wastePaymentsByCustMap = new Map();
        _wastePaymentsByIdMap = new Map();
        if (Array.isArray(payments)) {
            for (let i = 0; i < payments.length; i++) {
                const p = payments[i];
                if (!p) continue;
                if (p.id) _wastePaymentsByIdMap.set(p.id, p);
                if (p.customer_id) {
                    let list = _wastePaymentsByCustMap.get(p.customer_id);
                    if (!list) {
                        list = [];
                        _wastePaymentsByCustMap.set(p.customer_id, list);
                    }
                    list.push(p);
                }
            }
        }
        _cachedPaymentsRef = payments;
        _cachedPaymentsLen = Array.isArray(payments) ? payments.length : 0;
    }
}

// Helper for fetching more than 1000 rows with bounded concurrency
async function fetchAllFromSupabase(table, orderCol = 'id', ascending = true, selectCols = '*') {
    if (!isSupabaseConnected()) return { data: null, error: 'No client' };
    
    // First, get the total count for paginated fetching
    const { count, error: countError } = await supabaseClient.from(table).select('*', { count: 'exact', head: true });
    if (countError) return { data: null, error: countError };
    
    if (!count || count === 0) return { data: [], error: null };
    
    const limit = 1000;
    const totalPages = Math.ceil(count / limit);
    const results = new Array(totalPages);
    const concurrency = Math.min(8, totalPages);
    let nextPage = 0;
    let firstError = null;

    async function worker() {
        while (!firstError) {
            const pageIdx = nextPage++;
            if (pageIdx >= totalPages) break;
            const from = pageIdx * limit;
            let query = supabaseClient.from(table).select(selectCols).order(orderCol, { ascending: ascending });
            // Always add unique 'id' tie-breaker when ordering by non-unique columns (e.g. change_date, created_at)
            // to prevent Postgres pagination from skipping or duplicating rows across 1000-row chunks
            if (orderCol !== 'id') {
                query = query.order('id', { ascending: true });
            }
            const res = await query.range(from, from + limit - 1);
            if (res.error) {
                if (!firstError) firstError = res.error;
                break;
            }
            results[pageIdx] = res.data || [];
        }
    }

    await Promise.all(Array.from({ length: concurrency }, worker));
    if (firstError) return { data: null, error: firstError };

    let allData = [];
    for (let i = 0; i < totalPages; i++) {
        if (results[i] && results[i].length > 0) {
            allData = allData.concat(results[i]);
        }
    }
    
    return { data: allData, error: null };
}

// Fee Types — Supabase direct
async function fetchWasteFeeTypes() {
    if (isSupabaseConnected()) {
        const { data, error } = await supabaseClient.from('waste_fee_types').select('*').order('fee', {ascending: true});
        if (!error && data) {
            stateFeeTypes = data;
            return data;
        }
        console.error('Supabase fetch fee types error:', error);
        return stateFeeTypes || [];
    }
    stateFeeTypes = getWasteData('feeTypes');
    return stateFeeTypes;
}

function getWasteFeeTypes() {
    if (stateFeeTypes !== null) return stateFeeTypes;
    if (isSupabaseConnected()) return [];
    return getWasteData('feeTypes');
}

async function saveWasteFeeTypesDB(dataList) {
    if (isSupabaseConnected()) {
        for (let data of dataList) {
            const { error } = await supabaseClient.from('waste_fee_types').upsert({ id: data.id, type: data.type, fee: data.fee });
            if (error) console.error('Error saving fee type to Supabase:', error);
        }
        await fetchWasteFeeTypes();
        return;
    }
    saveWasteData('feeTypes', dataList);
    stateFeeTypes = dataList;
}

// Keeping sync save for places that don't await yet (fallback)
function saveWasteFeeTypes(d) { saveWasteFeeTypesDB(d); }

// Customers — Supabase direct
async function fetchWasteCustomers() {
    if (isSupabaseConnected()) {
        const promises = [
            fetchAllFromSupabase('waste_customers', 'id', true)
        ];
        if (typeof fetchWasteFeeHistory === 'function') promises.push(fetchWasteFeeHistory());
        if (typeof fetchWasteSettings === 'function') promises.push(fetchWasteSettings());
        
        const results = await Promise.allSettled(promises);
        const { data, error } = results[0].value || {};

        if (!error && data) {
            stateCustomers = data;
            invalidateWasteCache('customers');
            return data;
        }
        console.error('Supabase fetch customers error:', error);
        return stateCustomers || [];
    }
    stateCustomers = getWasteData('customers');
    invalidateWasteCache('customers');
    return stateCustomers;
}

function getWasteCustomers() { 
    if (stateCustomers !== null) return stateCustomers;
    if (isSupabaseConnected()) return [];
    return getWasteData('customers'); 
}

/**
 * ค้นหาลูกค้าสดจาก Supabase โดยตรง (สำหรับหน้ารับชำระ Walk-in)
 */
async function searchWasteCustomersLive(queryText = '', moo = '', limit = 20) {
    const q = String(queryText || '').trim();
    const mooStr = String(moo || '').trim();
    if (!q && !mooStr) return [];

    if (isSupabaseConnected()) {
        try {
            let req = supabaseClient
                .from('waste_customers')
                .select('*')
                .eq('status', 'active')
                .order('id', { ascending: true })
                .limit(limit);

            if (mooStr) {
                req = req.eq('moo', mooStr);
            }
            if (q) {
                // Sanitize commas/parens for PostgREST .or() filter
                const safeQ = q.replace(/[,()]/g, ' ').trim();
                if (safeQ) {
                    req = req.or(`name.ilike.%${safeQ}%,house_no.ilike.%${safeQ}%`);
                }
            }

            const { data, error } = await req;
            if (!error && Array.isArray(data)) {
                // Merge fresh rows into in-memory stateCustomers
                if (!Array.isArray(stateCustomers)) stateCustomers = [];
                data.forEach(fresh => {
                    const idx = stateCustomers.findIndex(c => c.id === fresh.id);
                    if (idx >= 0) stateCustomers[idx] = fresh;
                    else stateCustomers.push(fresh);
                });
                invalidateWasteCache('customers');
                return data;
            }
            if (error) console.error('Live customer search error:', error);
        } catch (err) {
            console.error('Live customer search exception:', err);
        }
    }

    const qLower = q.toLowerCase();
    return getWasteCustomers().filter(c => {
        if (c.status !== 'active') return false;
        const matchQ = !qLower || (c.name || '').toLowerCase().includes(qLower) || (c.house_no || '').toLowerCase().includes(qLower);
        const matchMoo = !mooStr || String(c.moo) === mooStr;
        return matchQ && matchMoo;
    }).slice(0, limit);
}

/**
 * ดึงข้อมูลล่าสุดของลูกค้ารายเดียวจาก Supabase โดยตรง (Realtime-fresh)
 * รวม waste_customers, waste_fee_history, waste_monthly_status, waste_payments, waste_exemptions
 */
async function fetchCustomerLiveBundle(customerId) {
    if (!customerId) return null;
    if (!isSupabaseConnected()) {
        return {
            customer: getWasteCustomerById(customerId)
        };
    }

    const [custRes, histRes, statusRes, payRes, exRes] = await Promise.all([
        supabaseClient.from('waste_customers').select('*').eq('id', customerId).maybeSingle(),
        supabaseClient.from('waste_fee_history').select('*').eq('customer_id', customerId).order('id', { ascending: true }),
        supabaseClient.from('waste_monthly_status').select('*').eq('customer_id', customerId),
        supabaseClient.from('waste_payments').select('*').eq('customer_id', customerId).order('created_at', { ascending: false }),
        supabaseClient.from('waste_exemptions').select('*').eq('customer_id', customerId).order('date', { ascending: false })
    ]);

    const customer = (!custRes.error && custRes.data) ? custRes.data : null;

    // 1. Update stateCustomers
    if (!Array.isArray(stateCustomers)) stateCustomers = [];
    const cIdx = stateCustomers.findIndex(c => c.id === customerId);
    if (customer) {
        if (cIdx >= 0) stateCustomers[cIdx] = customer;
        else stateCustomers.push(customer);
    } else if (!custRes.error && cIdx >= 0) {
        stateCustomers.splice(cIdx, 1);
    }

    // 2. Update stateFeeHistory for this customer
    if (!histRes.error && Array.isArray(histRes.data)) {
        const others = (Array.isArray(stateFeeHistory) ? stateFeeHistory : []).filter(h => h.customer_id !== customerId);
        stateFeeHistory = others.concat(histRes.data);
    }

    // 3. Update statePayments for this customer
    if (!payRes.error && Array.isArray(payRes.data)) {
        const otherPays = (Array.isArray(statePayments) ? statePayments : []).filter(p => p.customer_id !== customerId);
        statePayments = payRes.data.concat(otherPays);
    }

    // 4. Update stateExemptions for this customer
    if (!exRes.error && Array.isArray(exRes.data)) {
        const otherEx = (Array.isArray(stateExemptions) ? stateExemptions : []).filter(e => e.customer_id !== customerId);
        stateExemptions = exRes.data.concat(otherEx);
    }

    // 5. Rebuild stateMonthlyStatusRaw & stateMonthlyStatusMeta for this customer
    if (!statusRes.error && Array.isArray(statusRes.data)) {
        if (!stateMonthlyStatusRaw || typeof stateMonthlyStatusRaw !== 'object') stateMonthlyStatusRaw = {};
        if (!stateMonthlyStatusMeta || typeof stateMonthlyStatusMeta !== 'object') stateMonthlyStatusMeta = {};

        const custMs = {};
        const custMeta = {};

        statusRes.data.forEach(row => {
            if (!custMs[row.fiscal_year]) custMs[row.fiscal_year] = {};
            custMs[row.fiscal_year][row.month_key] = row.status;

            if (!custMeta[row.fiscal_year]) custMeta[row.fiscal_year] = {};
            custMeta[row.fiscal_year][row.month_key] = {
                updated_at: row.updated_at || null,
                payment_id: row.payment_id || null
            };
        });

        // Merge exemptions for this customer
        const custExemptions = (!exRes.error && Array.isArray(exRes.data)) ? exRes.data : [];
        custExemptions.forEach(ex => {
            if (!custMs[ex.fiscal_year]) custMs[ex.fiscal_year] = {};
            if (Array.isArray(ex.month_keys)) {
                ex.month_keys.forEach(k => {
                    custMs[ex.fiscal_year][k] = 'exempted';
                });
            }
        });

        stateMonthlyStatusRaw[customerId] = custMs;
        stateMonthlyStatusMeta[customerId] = custMeta;

        // Apply start_date exemptions for this customer
        const tempWrapper = { [customerId]: custMs };
        applyStartDateExemptions(tempWrapper, customer ? [customer] : []);
        stateMonthlyStatusRaw[customerId] = tempWrapper[customerId];

        if (!stateMonthlyStatus || typeof stateMonthlyStatus !== 'object') stateMonthlyStatus = {};
        stateMonthlyStatus[customerId] = JSON.parse(JSON.stringify(stateMonthlyStatusRaw[customerId]));
    }

    invalidateWasteCache('all');

    return {
        customer,
        feeHistory: histRes.data || [],
        monthlyStatus: (stateMonthlyStatusRaw || {})[customerId] || {},
        payments: payRes.data || [],
        exemptions: exRes.data || []
    };
}

// ============================================
// FEE HISTORY — ประวัติการเปลี่ยนแปลงค่าธรรมเนียม
// ============================================
let stateFeeHistory = null;
async function fetchWasteFeeHistory() {
    if (isSupabaseConnected()) {
        const { data, error } = await fetchAllFromSupabase('waste_fee_history', 'id', true);
        if (!error && data) {
            stateFeeHistory = data;
            invalidateWasteCache('feeHistory');
            return data;
        }
        console.error('Supabase fetch fee history error:', error);
        return stateFeeHistory || [];
    }
    stateFeeHistory = getWasteData('feeHistory');
    invalidateWasteCache('feeHistory');
    return stateFeeHistory;
}

function getFeeHistory(customerId) {
    if (!customerId) {
        return stateFeeHistory !== null
            ? stateFeeHistory
            : (isSupabaseConnected() ? [] : getWasteData('feeHistory'));
    }
    const map = getWasteFeeHistoryMap();
    return map.get(customerId) || [];
}

function parseFeeChangeDateInfo(changeDate) {
    if (!changeDate) changeDate = new Date().toISOString().split('T')[0];
    const cleanDate = String(changeDate).split('T')[0];
    const parts = cleanDate.split('-');
    let calYear, calMonth;
    if (parts.length >= 2) {
        calYear = parseInt(parts[0], 10);
        if (calYear > 2400) calYear -= 543;
        calMonth = parseInt(parts[1], 10) - 1;
    } else {
        const d = new Date(changeDate);
        calYear = d.getFullYear();
        if (calYear > 2400) calYear -= 543;
        calMonth = d.getMonth();
    }
    const monthKeyMap = ['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
    const thaiMonthMap = ['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];
    const effectiveMonth = monthKeyMap[calMonth] || 'oct';
    const effectiveMonthLabel = thaiMonthMap[calMonth] || '';
    const fiscalYear = calMonth >= 9 ? String(calYear + 543 + 1) : String(calYear + 543);
    const calYearBE = String(calYear + 543);
    return {
        changeDate: cleanDate,
        calYear,
        calMonth,
        calYearBE,
        effectiveMonth,
        effectiveMonthLabel,
        fiscalYear,
        effectiveDate: new Date(calYear, calMonth, 1)
    };
}

function getEntryEffectiveDate(entry) {
    if (!entry) return new Date(2000, 0, 1);
    return parseFeeChangeDateInfo(entry.change_date).effectiveDate;
}

function getRawSortedFeeHistory(customerId) {
    const history = getFeeHistory(customerId);
    if (!history || history.length === 0) return [];
    return [...history].sort((a, b) => {
        const effA = getEntryEffectiveDate(a).getTime();
        const effB = getEntryEffectiveDate(b).getTime();
        if (effA !== effB) return effA - effB;
        const ca = new Date(a.created_at || a.change_date || 0).getTime();
        const cb = new Date(b.created_at || b.change_date || 0).getTime();
        if (ca !== cb) return ca - cb;
        return String(a.id || '').localeCompare(String(b.id || ''));
    });
}

function getSortedFeeHistory(customerId) {
    // Ensure fee history map is synced with current state
    getWasteFeeHistoryMap();
    if (!_wasteSortedFeeHistoryCache || _wasteSortedFeeHistoryVersion !== _wasteCacheVersion) {
        _wasteSortedFeeHistoryCache = new Map();
        _wasteSortedFeeHistoryVersion = _wasteCacheVersion;
    }

    const customer = getWasteCustomerById(customerId);
    const currentFeeKey = customer ? Number(customer.fee) : null;
    const cached = _wasteSortedFeeHistoryCache.get(customerId);
    if (cached && cached.fee === currentFeeKey) {
        return cached.list;
    }

    const rawSorted = getRawSortedFeeHistory(customerId);
    if (rawSorted.length === 0) {
        _wasteSortedFeeHistoryCache.set(customerId, { fee: currentFeeKey, list: [] });
        return [];
    }

    // 1. ยุบรวมการเปลี่ยนราคาที่อยู่ในเดือนและปีที่มีผลเดียวกัน (เช่น เปลี่ยน 25->40 แล้วเปลี่ยนกลับ 40->25 ในเดือนเดียวกัน)
    const byMonth = [];
    for (const entry of rawSorted) {
        const effTime = getEntryEffectiveDate(entry).getTime();
        const prev = byMonth.length > 0 ? byMonth[byMonth.length - 1] : null;
        if (prev && prev._effTime === effTime) {
            prev.new_fee = Number(entry.new_fee);
            prev.change_date = entry.change_date;
            prev.created_at = entry.created_at || prev.created_at;
            prev.id = entry.id || prev.id;
        } else {
            byMonth.push({
                ...entry,
                old_fee: Number(entry.old_fee),
                new_fee: Number(entry.new_fee),
                _effTime: effTime
            });
        }
    }

    // 2. ตัดรายการที่ราคาไม่เปลี่ยนแปลง (old_fee === new_fee เช่น เปลี่ยนไปแล้วเปลี่ยนกลับมายอดเดิมในเดือนเดียวกัน)
    const collapsed = [];
    for (const item of byMonth) {
        const effectiveOldFee = collapsed.length > 0 ? Number(collapsed[collapsed.length - 1].new_fee) : Number(item.old_fee);
        if (effectiveOldFee === Number(item.new_fee)) {
            continue;
        }
        collapsed.push({
            ...item,
            old_fee: effectiveOldFee
        });
    }

    // 3. ตรวจสอบให้สอดคล้องกับราคาปัจจุบันของลูกค้าในทะเบียน (customer.fee)
    // หากในทะเบียนลูกค้าถูกปรับกลับเป็นราคาเดิมแล้ว แต่ประวัติล่าสุดในตารางยังค้างค่าเก่าอยู่ ให้ยึดตามราคาปัจจุบันของลูกค้า
    if (customer && collapsed.length > 0) {
        const currentFee = Number(customer.fee);
        while (collapsed.length > 0) {
            const last = collapsed[collapsed.length - 1];
            if (Number(last.new_fee) === currentFee) break;
            if (Number(last.old_fee) === currentFee) {
                // ราคาล่าสุดถูกเปลี่ยนกลับเป็นยอดเดิมก่อนการปรับราคารอบนี้แล้ว
                collapsed.pop();
            } else {
                last.new_fee = currentFee;
                break;
            }
        }
    }

    _wasteSortedFeeHistoryCache.set(customerId, { fee: currentFeeKey, list: collapsed });
    return collapsed;
}

async function addFeeHistoryEntry(customerId, oldFee, newFee, changeDate) {
    const info = parseFeeChangeDateInfo(changeDate);

    const entry = {
        customer_id: customerId,
        old_fee: Number(oldFee),
        new_fee: Number(newFee),
        change_date: info.changeDate,
        effective_month: info.effectiveMonth,
        effective_fiscal_year: info.fiscalYear
    };

    if (isSupabaseConnected()) {
        const { data: inserted, error } = await supabaseClient
            .from('waste_fee_history')
            .insert([entry])
            .select();
        if (error) {
            console.error('Error inserting fee history', error);
        } else if (inserted && inserted.length > 0) {
            if (!Array.isArray(stateFeeHistory)) stateFeeHistory = [];
            stateFeeHistory.push(inserted[0]);
            invalidateWasteCache('feeHistory');
            return inserted[0];
        }
        await fetchWasteFeeHistory();
        return entry;
    }

    entry.id = 'FH' + Date.now() + Math.random().toString(36).slice(-3);
    entry.created_at = new Date().toISOString();
    
    const all = getWasteData('feeHistory');
    all.push(entry);
    saveWasteData('feeHistory', all);
    if (!Array.isArray(stateFeeHistory)) stateFeeHistory = [];
    stateFeeHistory.push(entry);
    invalidateWasteCache('feeHistory');
    return entry;
}

/**
 * หา IDs ของแถวประวัติค่าธรรมเนียมที่หักล้างกันเองในเดือนเดียวกัน (เช่น 25->40 แล้วกลับ 40->25 ในเดือนเดียวกัน)
 */
function findCancelledOutHistoryIds(rawHist) {
    if (!Array.isArray(rawHist) || rawHist.length < 2) return [];
    const groups = [];
    for (const entry of rawHist) {
        const effTime = getEntryEffectiveDate(entry).getTime();
        const prevGroup = groups.length > 0 ? groups[groups.length - 1] : null;
        if (prevGroup && prevGroup.effTime === effTime) {
            prevGroup.entries.push(entry);
        } else {
            groups.push({ effTime, entries: [entry] });
        }
    }

    const redundantIds = [];
    let runningFee = null;
    for (const g of groups) {
        const startFee = runningFee !== null ? runningFee : Number(g.entries[0].old_fee);
        const endFee = Number(g.entries[g.entries.length - 1].new_fee);
        if (startFee === endFee) {
            g.entries.forEach(e => { if (e.id) redundantIds.push(e.id); });
        } else {
            runningFee = endFee;
        }
    }
    return redundantIds;
}

/**
 * คำนวณรายละเอียดค่าธรรมเนียมสำหรับเดือนและปีงบประมาณที่ระบุ
 * คืนค่า { scheduledFee, paidFee, diffFee, hasDiff, oldFee }
 * - เดือนก่อน effectiveDate → ใช้ราคาเดิม (old_fee)
 * - เดือนตั้งแต่ effectiveDate เป็นต้นไป:
 *   - ถ้ายังไม่ชำระ → แสดงราคาเรทใหม่ (scheduledFee = new_fee)
 *   - ถ้าชำระมาแล้วก่อนการปรับราคา (หรือชำระในเรทเดิม) → คงยอดที่ชำระแล้ว (paidFee = old_fee) และคำนวณส่วนต่าง (diffFee = new_fee - old_fee) เพื่อแสดง เช่น 25+15
 */
function getMonthFeeDetails(customerId, monthKey, fiscalYear, monthStatus = null) {
    const customer = getWasteCustomerById(customerId);
    if (!customer) return { scheduledFee: 0, paidFee: 0, diffFee: 0, hasDiff: false, oldFee: 0 };

    const currentCustFee = Number(customer.fee) || 0;
    const sorted = getSortedFeeHistory(customerId);
    if (!sorted || sorted.length === 0) {
        return {
            scheduledFee: currentCustFee,
            paidFee: currentCustFee,
            diffFee: 0,
            hasDiff: false,
            oldFee: currentCustFee
        };
    }

    const fyNum = parseInt(fiscalYear, 10);
    const monthIndexInFiscal = WASTE_MONTH_KEYS.indexOf(monthKey);
    if (monthIndexInFiscal < 0 || isNaN(fyNum)) {
        return {
            scheduledFee: currentCustFee,
            paidFee: currentCustFee,
            diffFee: 0,
            hasDiff: false,
            oldFee: currentCustFee
        };
    }

    let calYear, calMonth;
    if (monthIndexInFiscal < 3) {
        calYear = fyNum - 543 - 1;
        calMonth = monthIndexInFiscal + 9; // oct=9, nov=10, dec=11
    } else {
        calYear = fyNum - 543;
        calMonth = monthIndexInFiscal - 3; // jan=0..sep=8
    }
    const monthStartMs = new Date(calYear, calMonth, 1).getTime();

    // 1. คำนวณ scheduledFee (อัตราค่าธรรมเนียมตามประกาศสำหรับเดือนนี้)
    let scheduledFee = Number(sorted[0].old_fee);
    const baseOldFee = Number(sorted[0].old_fee);

    for (const entry of sorted) {
        const effTime = typeof entry._effTime === 'number' ? entry._effTime : getEntryEffectiveDate(entry).getTime();
        if (monthStartMs >= effTime) {
            scheduledFee = Number(entry.new_fee);
        } else {
            break;
        }
    }

    // ตรวจสอบสถานะการชำระของเดือนนี้
    let status = monthStatus;
    if (!status) {
        const ms = typeof getMonthlyStatus === 'function' ? getMonthlyStatus() : (stateMonthlyStatus || {});
        status = ((ms[customerId] || {})[fiscalYear] || {})[monthKey] || 'unpaid';
    }

    if (status !== 'paid') {
        return {
            scheduledFee,
            paidFee: 0,
            diffFee: 0,
            hasDiff: false,
            oldFee: baseOldFee
        };
    }

    // 2. กรณีเดือนนี้ชำระแล้ว (status === 'paid')
    // ถ้าเดือนนี้อยู่ก่อนเดือนที่มีผลปรับราคาครั้งแรก ยอดที่จ่ายคือราคาเดิมแน่นอน
    const firstEffTime = typeof sorted[0]._effTime === 'number' ? sorted[0]._effTime : getEntryEffectiveDate(sorted[0]).getTime();
    if (monthStartMs < firstEffTime) {
        return {
            scheduledFee,
            paidFee: scheduledFee,
            diffFee: 0,
            hasDiff: false,
            oldFee: baseOldFee
        };
    }

    // ตรวจสอบว่าเดือนที่ชำระแล้วนี้ ชำระในเรทเดิม (ก่อนปรับราคา) หรือชำระในเรทใหม่ (หลังปรับราคา)
    let paidFee = null;
    const meta = ((stateMonthlyStatusMeta || {})[customerId] || {})[fiscalYear]?.[monthKey] || null;

    if (meta && typeof meta.paid_fee === 'number' && !isNaN(meta.paid_fee) && meta.paid_fee > 0) {
        paidFee = Number(meta.paid_fee);
    }

    if (paidFee === null) {
        // ค้นหาจากประวัติใบเสร็จ (waste_payments) แบบ O(1) ด้วย index
        ensureWastePaymentsIndex();
        let matchedPayment = null;
        if (meta && meta.payment_id) {
            const byId = _wastePaymentsByIdMap.get(meta.payment_id);
            if (byId && byId.status !== 'cancelled' && byId.status !== 'rejected' && byId.customer_id === customerId) {
                matchedPayment = byId;
            }
        }
        if (!matchedPayment) {
            const custPayments = _wastePaymentsByCustMap.get(customerId) || [];
            const monthLabel = WASTE_MONTHS[monthIndexInFiscal];
            matchedPayment = custPayments.find(p => {
                if (!p || p.status === 'cancelled' || p.status === 'rejected') return false;
                if (String(p.fiscal_year || '') !== String(fiscalYear)) return false;
                if (Array.isArray(p.month_keys) && p.month_keys.includes(monthKey)) return true;
                if (Array.isArray(p.months_paid)) {
                    return p.months_paid.some(m => String(m).trim() === monthKey || String(m).includes(monthLabel));
                }
                return false;
            }) || null;
        }

        let paidTimestamp = (meta && meta.updated_at) || (matchedPayment && (matchedPayment.created_at || matchedPayment.date)) || null;

        if (matchedPayment && Array.isArray(matchedPayment.months_paid) && matchedPayment.months_paid.length > 0 && Number(matchedPayment.amount) > 0) {
            const perMonthAmt = Math.round(Number(matchedPayment.amount) / matchedPayment.months_paid.length);
            if (perMonthAmt === scheduledFee || perMonthAmt === baseOldFee) {
                paidFee = perMonthAmt;
            }
        }

        if (paidFee === null) {
            // ตรวจสอบเทียบเวลาที่ชำระ (paidTimestamp) กับเวลาที่บันทึกการปรับราคา (entry.created_at)
            // หากชำระไว้ก่อนที่จะกดปรับราคา (หรือไม่มี timestamp ของใบเสร็จใหม่หลังปรับราคา) ให้ถือว่าชำระในอัตราเดิมก่อนปรับ
            let feeAtPayTime = baseOldFee;
            const paidTimeMs = paidTimestamp ? new Date(paidTimestamp).getTime() : null;

            for (const entry of sorted) {
                const effTime = typeof entry._effTime === 'number' ? entry._effTime : getEntryEffectiveDate(entry).getTime();
                if (monthStartMs >= effTime) {
                    const entryCreatedMs = entry.created_at ? new Date(entry.created_at).getTime() : null;
                    if (paidTimeMs && entryCreatedMs && paidTimeMs > entryCreatedMs + 1000) {
                        feeAtPayTime = Number(entry.new_fee);
                    } else {
                        break;
                    }
                } else {
                    break;
                }
            }
            paidFee = feeAtPayTime;
        }
    }

    const diffFee = Math.max(0, scheduledFee - paidFee);
    return {
        scheduledFee,
        paidFee,
        diffFee,
        hasDiff: diffFee > 0,
        oldFee: baseOldFee
    };
}

/**
 * คำนวณค่าธรรมเนียมที่ถูกต้องสำหรับเดือนและปีงบประมาณที่ระบุ
 */
function getFeeForMonth(customerId, monthKey, fiscalYear) {
    // Pass 'unpaid' since scheduledFee does not depend on payment status,
    // avoiding unnecessary monthlyStatus / payment lookups in tight loops
    return getMonthFeeDetails(customerId, monthKey, fiscalYear, 'unpaid').scheduledFee;
}

/**
 * ปรับปรุงราคาลูกค้าทั้งหมดแบบ Batch ตามประเภทค่าธรรมเนียมปัจจุบัน โดยเริ่มมีผลตั้งแต่เดือนและปีที่เลือกเป็นต้นไป
 */
async function bulkSyncCustomersFeesDB(changeDate) {
    // ดึงข้อมูลล่าสุดจาก Supabase เสมอก่อนคำนวณเพื่อป้องกันข้อมูลค้างจาก cache
    if (isSupabaseConnected()) {
        await Promise.all([
            fetchWasteFeeTypes(),
            fetchWasteCustomers()
        ]);
    }

    const info = parseFeeChangeDateInfo(changeDate);
    const customers = getWasteCustomers();
    const fees = getWasteFeeTypes();
    const nowIso = new Date().toISOString();

    const customersToUpdate = [];
    const historyToInsert = [];
    const historyToUpdate = [];
    const historyIdsToDelete = [];

    customers.forEach(c => {
        const feeConfig = fees.find(f => f.type === c.type);
        if (!feeConfig) return;

        const targetFee = Number(feeConfig.fee);
        const currentFee = Number(c.fee);

        if (currentFee !== targetFee) {
            const updatedCustomer = { ...c, fee: targetFee };
            delete updatedCustomer.fee_change_date;
            customersToUpdate.push(updatedCustomer);
        }

        const fullRawHist = getRawSortedFeeHistory(c.id);
        // 1. ล้างรายการที่หักล้างกันเองในเดือนเดียวกัน (เช่น 25->40 แล้วกลับ 40->25 ในเดือนเดียวกัน)
        const redundantIds = findCancelledOutHistoryIds(fullRawHist);
        const redundantSet = new Set(redundantIds);
        redundantIds.forEach(id => historyIdsToDelete.push(id));

        const rawHist = fullRawHist.filter(h => !redundantSet.has(h.id));
        const targetEffTime = info.effectiveDate.getTime();
        const earlierEntries = rawHist.filter(h => getEntryEffectiveDate(h).getTime() < targetEffTime);
        const sameAndLaterEntries = rawHist.filter(h => getEntryEffectiveDate(h).getTime() >= targetEffTime);

        if (sameAndLaterEntries.length > 0) {
            // ราคาเดิมก่อนที่จะมีการปรับในเดือนที่เลือก (หรือหลังจากนั้น)
            const feeBeforeTargetMonth = earlierEntries.length > 0
                ? Number(earlierEntries[earlierEntries.length - 1].new_fee)
                : Number(sameAndLaterEntries[0].old_fee);

            if (feeBeforeTargetMonth === targetFee) {
                // กรณีเปลี่ยนราคากลับมายอดเดิม: ลบประวัติการเปลี่ยนราคาของเดือนนั้นทิ้งเพื่อไม่ให้ค้างยอดเก่า
                sameAndLaterEntries.forEach(h => {
                    if (h.id) historyIdsToDelete.push(h.id);
                });
            } else {
                // กรณีเปลี่ยนเป็นราคาใหม่ในเดือนเดียวกัน: อัปเดตแถวแรกและลบแถวซ้ำซ้อนที่เกินมา
                const primary = sameAndLaterEntries[0];
                if (
                    Number(primary.old_fee) !== feeBeforeTargetMonth ||
                    Number(primary.new_fee) !== targetFee ||
                    primary.change_date !== info.changeDate ||
                    primary.effective_month !== info.effectiveMonth ||
                    String(primary.effective_fiscal_year) !== String(info.fiscalYear)
                ) {
                    primary.old_fee = feeBeforeTargetMonth;
                    primary.new_fee = targetFee;
                    primary.change_date = info.changeDate;
                    primary.effective_month = info.effectiveMonth;
                    primary.effective_fiscal_year = info.fiscalYear;
                    historyToUpdate.push(primary);
                }
                for (let i = 1; i < sameAndLaterEntries.length; i++) {
                    if (sameAndLaterEntries[i].id) historyIdsToDelete.push(sameAndLaterEntries[i].id);
                }
            }
        } else if (rawHist.length > 0) {
            // มีประวัติในเดือนก่อนหน้า
            const lastEntry = rawHist[rawHist.length - 1];
            if (currentFee !== targetFee) {
                if (Number(lastEntry.old_fee) === targetFee) {
                    // เปลี่ยนกลับมายอดเดิมของรายการล่าสุด -> ลบรายการปรับราคาที่ถูกยกเลิกออก
                    if (lastEntry.id) historyIdsToDelete.push(lastEntry.id);
                } else {
                    historyToInsert.push({
                        customer_id: c.id,
                        old_fee: currentFee,
                        new_fee: targetFee,
                        change_date: info.changeDate,
                        effective_month: info.effectiveMonth,
                        effective_fiscal_year: info.fiscalYear
                    });
                }
            } else if (Number(lastEntry.new_fee) !== targetFee && Number(lastEntry.old_fee) === targetFee) {
                // ล้างประวัติที่ค้างอยู่หากราคาปัจจุบันตรงกับราคาเดิมแล้ว
                if (lastEntry.id) historyIdsToDelete.push(lastEntry.id);
            }
        } else if (currentFee !== targetFee) {
            // ยังไม่เคยมีประวัติเลย และมีการปรับราคา
            historyToInsert.push({
                customer_id: c.id,
                old_fee: currentFee,
                new_fee: targetFee,
                change_date: info.changeDate,
                effective_month: info.effectiveMonth,
                effective_fiscal_year: info.fiscalYear
            });
        }
    });

    const uniqueDeleteIds = [...new Set(historyIdsToDelete)];
    const chunkSize = 500;
    if (isSupabaseConnected()) {
        for (let i = 0; i < customersToUpdate.length; i += chunkSize) {
            const chunk = customersToUpdate.slice(i, i + chunkSize);
            const { error } = await supabaseClient.from('waste_customers').upsert(chunk, { onConflict: 'id' });
            if (error) console.error('Error bulk updating customers:', error);
        }

        if (uniqueDeleteIds.length > 0) {
            const dbIdsToDelete = uniqueDeleteIds.filter(id => !String(id).startsWith('FH'));
            for (let i = 0; i < dbIdsToDelete.length; i += chunkSize) {
                const chunkIds = dbIdsToDelete.slice(i, i + chunkSize);
                if (chunkIds.length > 0) {
                    const { error } = await supabaseClient.from('waste_fee_history').delete().in('id', chunkIds);
                    if (error) console.error('Error deleting reverted fee history:', error);
                }
            }
        }

        for (let i = 0; i < historyToInsert.length; i += chunkSize) {
            const chunk = historyToInsert.slice(i, i + chunkSize);
            const { error } = await supabaseClient.from('waste_fee_history').insert(chunk);
            if (error) console.error('Error bulk inserting fee history:', error);
        }

        if (historyToUpdate.length > 0) {
            const dbToUpdate = historyToUpdate
                .filter(h => h.id && !String(h.id).startsWith('FH'))
                .map(h => ({
                    id: h.id,
                    customer_id: h.customer_id,
                    old_fee: Number(h.old_fee),
                    new_fee: Number(h.new_fee),
                    change_date: h.change_date,
                    effective_month: h.effective_month,
                    effective_fiscal_year: h.effective_fiscal_year
                }));
            for (let i = 0; i < dbToUpdate.length; i += chunkSize) {
                const chunk = dbToUpdate.slice(i, i + chunkSize);
                const { error } = await supabaseClient.from('waste_fee_history').upsert(chunk, { onConflict: 'id' });
                if (error) console.error('Error updating fee history:', error);
            }
        }

        await Promise.all([
            fetchWasteCustomers(),
            fetchWasteFeeHistory()
        ]);
    } else {
        // Offline localStorage fallback
        if (customersToUpdate.length > 0) {
            const updateMap = {};
            customersToUpdate.forEach(u => { updateMap[u.id] = u; });
            const updatedAllCustomers = customers.map(c => updateMap[c.id] ? updateMap[c.id] : c);
            saveWasteData('customers', updatedAllCustomers);
            stateCustomers = updatedAllCustomers;
            invalidateWasteCache('customers');
        }

        if (uniqueDeleteIds.length > 0 || historyToInsert.length > 0 || historyToUpdate.length > 0) {
            const deleteSet = new Set(uniqueDeleteIds);
            let localHistory = (stateFeeHistory || getWasteData('feeHistory')).filter(h => !deleteSet.has(h.id));
            historyToInsert.forEach((h, idx) => {
                localHistory.push({
                    ...h,
                    id: 'FH' + Date.now() + '_' + idx,
                    created_at: nowIso
                });
            });
            saveWasteData('feeHistory', localHistory);
            stateFeeHistory = localHistory;
            invalidateWasteCache('feeHistory');
        }
    }

    return {
        updatedCount: customersToUpdate.length,
        dateUpdatedCount: historyToUpdate.length + uniqueDeleteIds.length,
        effectiveMonthLabel: info.effectiveMonthLabel,
        calYearBE: info.calYearBE,
        fiscalYear: info.fiscalYear
    };
}

async function saveWasteCustomerDB(data) {
    // Extract fee_change_date to prevent Supabase errors
    const feeChangeDate = data.fee_change_date;
    delete data.fee_change_date;

    // Fetch fresh customer + history from Supabase before deciding history changes
    if (isSupabaseConnected() && data.id) {
        const [custRes, histRes] = await Promise.all([
            supabaseClient.from('waste_customers').select('*').eq('id', data.id).maybeSingle(),
            supabaseClient.from('waste_fee_history').select('*').eq('customer_id', data.id).order('id', { ascending: true })
        ]);
        if (!custRes.error && custRes.data) {
            if (!Array.isArray(stateCustomers)) stateCustomers = [];
            const idx = stateCustomers.findIndex(c => c.id === data.id);
            if (idx >= 0) stateCustomers[idx] = custRes.data;
            else stateCustomers.push(custRes.data);
            invalidateWasteCache('customers');
        }
        if (!histRes.error && Array.isArray(histRes.data)) {
            const others = (Array.isArray(stateFeeHistory) ? stateFeeHistory : []).filter(h => h.customer_id !== data.id);
            stateFeeHistory = others.concat(histRes.data);
            invalidateWasteCache('feeHistory');
        }
    }

    // Detect fee change and record/clean history
    const existing = getWasteCustomerById(data.id);
    const fullRawHist = getRawSortedFeeHistory(data.id);

    // Clean any redundant same-month cancelled-out history pairs first
    const redundantIds = findCancelledOutHistoryIds(fullRawHist);
    if (redundantIds.length > 0) {
        if (isSupabaseConnected()) {
            const dbIds = redundantIds.filter(id => !String(id).startsWith('FH'));
            if (dbIds.length > 0) await supabaseClient.from('waste_fee_history').delete().in('id', dbIds);
        }
        const redSet = new Set(redundantIds);
        stateFeeHistory = (stateFeeHistory || []).filter(h => !redSet.has(h.id));
        invalidateWasteCache('feeHistory');
        if (!isSupabaseConnected()) saveWasteData('feeHistory', stateFeeHistory);
    }

    const rawHist = getRawSortedFeeHistory(data.id);

    if (existing && Number(existing.fee) !== Number(data.fee)) {
        const info = parseFeeChangeDateInfo(feeChangeDate);
        const targetEffTime = info.effectiveDate.getTime();
        const earlierEntries = rawHist.filter(h => getEntryEffectiveDate(h).getTime() < targetEffTime);
        const sameAndLaterEntries = rawHist.filter(h => getEntryEffectiveDate(h).getTime() >= targetEffTime);

        if (sameAndLaterEntries.length > 0) {
            const feeBeforeTargetMonth = earlierEntries.length > 0
                ? Number(earlierEntries[earlierEntries.length - 1].new_fee)
                : Number(sameAndLaterEntries[0].old_fee);

            if (feeBeforeTargetMonth === Number(data.fee)) {
                const idsToDel = sameAndLaterEntries.map(h => h.id).filter(Boolean);
                if (isSupabaseConnected()) {
                    const dbIds = idsToDel.filter(id => !String(id).startsWith('FH'));
                    if (dbIds.length > 0) await supabaseClient.from('waste_fee_history').delete().in('id', dbIds);
                }
                const delSet = new Set(idsToDel);
                stateFeeHistory = (stateFeeHistory || []).filter(h => !delSet.has(h.id));
                invalidateWasteCache('feeHistory');
                if (!isSupabaseConnected()) saveWasteData('feeHistory', stateFeeHistory);
            } else {
                // Remove extra entries in same/later month and record clean single transition
                const idsToDel = sameAndLaterEntries.map(h => h.id).filter(Boolean);
                if (isSupabaseConnected()) {
                    const dbIds = idsToDel.filter(id => !String(id).startsWith('FH'));
                    if (dbIds.length > 0) await supabaseClient.from('waste_fee_history').delete().in('id', dbIds);
                }
                const delSet = new Set(idsToDel);
                stateFeeHistory = (stateFeeHistory || []).filter(h => !delSet.has(h.id));
                invalidateWasteCache('feeHistory');
                await addFeeHistoryEntry(data.id, feeBeforeTargetMonth, data.fee, feeChangeDate);
            }
        } else if (earlierEntries.length > 0) {
            // Check if reverting back to the old_fee of the most recent active change
            const activeHist = getSortedFeeHistory(data.id);
            const lastActive = activeHist.length > 0 ? activeHist[activeHist.length - 1] : null;
            if (lastActive && Number(lastActive.old_fee) === Number(data.fee)) {
                const lastActiveEffTime = getEntryEffectiveDate(lastActive).getTime();
                const toDelete = rawHist.filter(h => getEntryEffectiveDate(h).getTime() >= lastActiveEffTime);
                const idsToDel = toDelete.map(h => h.id).filter(Boolean);
                if (isSupabaseConnected()) {
                    const dbIds = idsToDel.filter(id => !String(id).startsWith('FH'));
                    if (dbIds.length > 0) await supabaseClient.from('waste_fee_history').delete().in('id', dbIds);
                }
                const delSet = new Set(idsToDel);
                stateFeeHistory = (stateFeeHistory || []).filter(h => !delSet.has(h.id));
                invalidateWasteCache('feeHistory');
                if (!isSupabaseConnected()) saveWasteData('feeHistory', stateFeeHistory);
            } else {
                await addFeeHistoryEntry(data.id, existing.fee, data.fee, feeChangeDate);
            }
        } else {
            await addFeeHistoryEntry(data.id, existing.fee, data.fee, feeChangeDate);
        }
    } else if (existing && feeChangeDate) {
        // หากราคาเท่าเดิมแต่ผู้ใช้จงใจแก้ไขวันที่มีผลปรับค่าธรรมเนียมของลูกค้ารายนี้
        // ให้แก้ไขเฉพาะรายการที่ยังมีผลจริง (active collapsed history) เท่านั้น ไม่ไปแตะรายการที่ถูกหักล้างไปแล้ว
        const activeHist = getSortedFeeHistory(data.id);
        if (activeHist && activeHist.length > 0) {
            const latestActive = activeHist[activeHist.length - 1];
            const info = parseFeeChangeDateInfo(feeChangeDate);
            const currentLatestDate = String(latestActive.change_date || '').split('T')[0];
            if (Number(latestActive.new_fee) === Number(data.fee) && currentLatestDate !== info.changeDate) {
                if (isSupabaseConnected() && latestActive.id && !String(latestActive.id).startsWith('FH')) {
                    await supabaseClient.from('waste_fee_history').update({
                        change_date: info.changeDate,
                        effective_month: info.effectiveMonth,
                        effective_fiscal_year: info.fiscalYear
                    }).eq('id', latestActive.id);
                }
                const targetInState = (stateFeeHistory || []).find(h => h.id === latestActive.id);
                if (targetInState) {
                    targetInState.change_date = info.changeDate;
                    targetInState.effective_month = info.effectiveMonth;
                    targetInState.effective_fiscal_year = info.fiscalYear;
                }
                invalidateWasteCache('feeHistory');
                if (!isSupabaseConnected()) saveWasteData('feeHistory', stateFeeHistory || []);
            }
        }
    }

    if (isSupabaseConnected()) {
        const { data: exist } = await supabaseClient.from('waste_customers').select('id').eq('id', data.id);
        if (exist && exist.length > 0) {
            const { error } = await supabaseClient.from('waste_customers').update(data).eq('id', data.id);
            if (error) console.error('Error updating customer in Supabase:', error);
        } else {
            const { error } = await supabaseClient.from('waste_customers').insert([data]);
            if (error) console.error('Error inserting customer to Supabase:', error);
        }
        await fetchWasteCustomers(); // Update state from Supabase
        return;
    }

    // Offline localStorage fallback
    const customers = getWasteData('customers');
    const idx = customers.findIndex(c => c.id === data.id);
    if (idx >= 0) customers[idx] = data; else customers.push(data);
    saveWasteData('customers', customers);
    stateCustomers = customers;
    invalidateWasteCache('customers');
}

async function deleteWasteCustomerDB(id) {
    if (isSupabaseConnected()) {
        const { error } = await supabaseClient.from('waste_customers').delete().eq('id', id);
        if (error) console.error('Error deleting customer in Supabase:', error);
        await fetchWasteCustomers();
        return;
    }
    const customers = getWasteData('customers').filter(c => c.id !== id);
    saveWasteData('customers', customers);
    stateCustomers = customers;
    invalidateWasteCache('customers');
}

async function deleteWasteFeeTypeDB(id) {
    if (isSupabaseConnected()) {
        const { error } = await supabaseClient.from('waste_fee_types').delete().eq('id', id);
        if (error) console.error('Error deleting fee type in Supabase:', error);
        await fetchWasteFeeTypes();
        return;
    }
    const fees = getWasteData('feeTypes').filter(c => c.id !== id);
    saveWasteData('feeTypes', fees);
    stateFeeTypes = fees;
}

// Keep sync wrapper for backward compatibility where needed
function saveWasteCustomers(d) { 
    saveWasteData('customers', d); 
    stateCustomers = d;
    invalidateWasteCache('customers');
}

// ============================================
// PAYMENTS — Supabase CRUD
// ============================================
async function fetchWastePayments() {
    if (isSupabaseConnected()) {
        const { data, error } = await fetchAllFromSupabase('waste_payments', 'created_at', false);
        if (!error && data) {
            statePayments = data;
            invalidateWasteCache('payments');
            return data;
        }
        console.error('Supabase fetch payments error:', error);
        return statePayments || [];
    }
    statePayments = getWasteData('payments');
    invalidateWasteCache('payments');
    return statePayments;
}

function getWastePayments() {
    if (statePayments !== null) return statePayments;
    if (isSupabaseConnected()) return [];
    return getWasteData('payments');
}

async function saveWastePaymentDB(payment) {
    if (isSupabaseConnected()) {
        // Ensure months_paid is an array for Postgres text[]
        const record = {
            id: payment.id,
            receipt_no: payment.receipt_no || null,
            customer_id: payment.customer_id,
            customer_name: payment.customer_name,
            house_no: payment.house_no,
            amount: payment.amount,
            months_paid: Array.isArray(payment.months_paid) ? payment.months_paid : [payment.months_paid],
            fiscal_year: payment.fiscal_year || null,
            method: payment.method,
            date: payment.date,
            time: payment.time || null,
            status: payment.status,
            staff: payment.staff || null,
            source: payment.source || 'walk-in',
            reject_reason: payment.reject_reason || null
        };
        const { error } = await supabaseClient
            .from('waste_payments')
            .upsert(record, { onConflict: 'id' });
        if (error) {
            console.error('Error saving payment to Supabase:', error);
            if (error.code === '23505' || (error.message && error.message.toLowerCase().includes('unique constraint')) || (error.message && error.message.toLowerCase().includes('duplicate key'))) {
                throw new Error('DUPLICATE_RECEIPT');
            }
            throw error;
        }
        // Update live in-memory statePayments directly (never overwrite with stale localStorage)
        if (!Array.isArray(statePayments)) statePayments = [];
        const idx = statePayments.findIndex(p => p.id === payment.id);
        if (idx >= 0) statePayments[idx] = { ...statePayments[idx], ...payment };
        else statePayments.unshift(payment);
        invalidateWasteCache('payments');
        return;
    }

    // Offline localStorage fallback
    try {
        const payments = getWasteData('payments');
        if (Array.isArray(payments)) {
            const idx = payments.findIndex(p => p.id === payment.id);
            if (idx >= 0) payments[idx] = payment; else payments.unshift(payment);
            saveWasteData('payments', payments);
            statePayments = payments;
            invalidateWasteCache('payments');
        }
    } catch (err) {
        console.warn('Failed to backup payment to local storage (Storage may be full)', err);
    }
}

function saveWastePayments(d) { saveWasteData('payments', d); statePayments = d; invalidateWasteCache('payments'); }

// ============================================
// MONTHLY STATUS — Supabase CRUD
// ============================================
let stateMonthlyStatusMeta = {};

function cloneMonthlyStatusMap(src) {
    const out = {};
    if (!src || typeof src !== 'object') return out;
    Object.keys(src).forEach(cid => {
        const years = src[cid];
        if (!years || typeof years !== 'object') return;
        out[cid] = {};
        Object.keys(years).forEach(fy => {
            out[cid][fy] = { ...(years[fy] || {}) };
        });
    });
    return out;
}

async function fetchMonthlyStatus() {
    let ms = {};
    let msMeta = {};
    if (isSupabaseConnected()) {
        const fetchStatusPromise = fetchAllFromSupabase(
            'waste_monthly_status',
            'id',
            true,
            'customer_id,fiscal_year,month_key,status,updated_at,payment_id'
        );
        const fetchExemptionsPromise = typeof fetchWasteExemptions === 'function' ? fetchWasteExemptions() : Promise.resolve(getWasteExemptions());
        
        const [statusResult, exemptionsResult] = await Promise.allSettled([fetchStatusPromise, fetchExemptionsPromise]);
        const { data, error } = statusResult.value || {};
        const exemptions = exemptionsResult.status === 'fulfilled' ? exemptionsResult.value : getWasteExemptions();
        
        if (!error && data) {
            // Convert flat rows → nested object: { WC001: { '2568': { oct:'paid', ... } } }
            data.forEach(row => {
                if (!ms[row.customer_id]) ms[row.customer_id] = {};
                if (!ms[row.customer_id][row.fiscal_year]) ms[row.customer_id][row.fiscal_year] = {};
                ms[row.customer_id][row.fiscal_year][row.month_key] = row.status;

                if (!msMeta[row.customer_id]) msMeta[row.customer_id] = {};
                if (!msMeta[row.customer_id][row.fiscal_year]) msMeta[row.customer_id][row.fiscal_year] = {};
                msMeta[row.customer_id][row.fiscal_year][row.month_key] = {
                    updated_at: row.updated_at || null,
                    payment_id: row.payment_id || null
                };
            });
        } else if (error) {
            console.error('Supabase fetch monthly status error:', error);
            ms = stateMonthlyStatusRaw ? cloneMonthlyStatusMap(stateMonthlyStatusRaw) : {};
            msMeta = stateMonthlyStatusMeta || {};
        }
        
        // Merge exemptions into ms
        if (Array.isArray(exemptions)) {
            exemptions.forEach(ex => {
                if (!ms[ex.customer_id]) ms[ex.customer_id] = {};
                if (!ms[ex.customer_id][ex.fiscal_year]) ms[ex.customer_id][ex.fiscal_year] = {};
                if (Array.isArray(ex.month_keys)) {
                    ex.month_keys.forEach(k => {
                        ms[ex.customer_id][ex.fiscal_year][k] = 'exempted';
                    });
                }
            });
        }
    } else {
        ms = getMonthlyStatusLocal();
        const exemptions = getWasteExemptions();
        if (Array.isArray(exemptions)) {
            exemptions.forEach(ex => {
                if (!ms[ex.customer_id]) ms[ex.customer_id] = {};
                if (!ms[ex.customer_id][ex.fiscal_year]) ms[ex.customer_id][ex.fiscal_year] = {};
                if (Array.isArray(ex.month_keys)) {
                    ex.month_keys.forEach(k => {
                        ms[ex.customer_id][ex.fiscal_year][k] = 'exempted';
                    });
                }
            });
        }
    }
    
    ms = applyStartDateExemptions(ms);

    stateMonthlyStatusMeta = msMeta;
    stateMonthlyStatusRaw = cloneMonthlyStatusMap(ms);
    stateMonthlyStatus = ms;
    invalidateWasteCache('monthlyStatus');
    if (!isSupabaseConnected()) saveMonthlyStatus(ms);
    return ms;
}

function getMonthlyStatusLocal() {
    try { 
        let ms = JSON.parse(localStorage.getItem(STORAGE_KEYS.monthlyStatus)) || {}; 
        const firstCustomer = Object.keys(ms)[0];
        if (firstCustomer && typeof ms[firstCustomer] !== 'object') {
            console.warn("Old monthly_status data format detected. Re-initializing.");
            const defaultMs = generateDefaultMonthlyStatus();
            saveMonthlyStatus(defaultMs);
            return defaultMs;
        }
        if (firstCustomer && ms[firstCustomer] && typeof ms[firstCustomer]['oct'] === 'string') {
             console.warn("Old monthly_status format (no year). Re-initializing.");
             const defaultMs = generateDefaultMonthlyStatus();
             saveMonthlyStatus(defaultMs);
             return defaultMs;
        }
        
        // Merge exemptions locally
        const exemptions = getWasteExemptions();
        if (Array.isArray(exemptions)) {
            exemptions.forEach(ex => {
                if (!ms[ex.customer_id]) ms[ex.customer_id] = {};
                if (!ms[ex.customer_id][ex.fiscal_year]) ms[ex.customer_id][ex.fiscal_year] = {};
                if (Array.isArray(ex.month_keys)) {
                    ex.month_keys.forEach(k => {
                        ms[ex.customer_id][ex.fiscal_year][k] = 'exempted';
                    });
                }
            });
        }
        
        ms = applyStartDateExemptions(ms);

        return ms;
    } catch(e) { return {}; } 
}

function reconcileMonthlyStatusFromPayments(ms) {
    const payments = typeof getWastePayments === 'function' ? getWastePayments() : [];
    if (!payments || !Array.isArray(payments)) return ms;
    
    // Create a fallback mapping for orphaned payments (e.g. after Excel import changes IDs)
    const activeCustomers = typeof getWasteCustomers === 'function' ? getWasteCustomers().filter(c => c.status === 'active') : [];
    const activeIds = new Set();
    const normalizedNameToId = {};
    activeCustomers.forEach(c => {
        activeIds.add(c.id);
        const norm = c.name ? c.name.replace(/\s+/g, ' ').trim() : '';
        if (norm) normalizedNameToId[norm] = c.id;
    });
    
    payments.forEach(p => {
        if (p.status === 'cancelled' || p.status === 'rejected') return;
        
        let pm = p.months_paid;
        if (typeof pm === 'string') {
            try { pm = JSON.parse(pm); } catch(e) { pm = pm.split(','); }
        }
        if (!Array.isArray(pm)) return;
        const perMonthPaid = (pm.length > 0 && Number(p.amount) > 0) ? Math.round(Number(p.amount) / pm.length) : null;
        
        pm.forEach(m => {
            if (!m) return;
            let str = m.trim();
            let parts = str.split(' ');
            let yrStr = parts.length > 1 ? parts[parts.length - 1] : '';
            if(yrStr.length === 2 && !isNaN(yrStr)) yrStr = '25' + yrStr;
            let monthName = parts.length > 1 ? parts.slice(0, -1).join(' ') : str;
            
            let targetId = p.customer_id;
            if (targetId && !activeIds.has(targetId) && p.customer_name) {
                const normPaymentName = p.customer_name.replace(/\s+/g, ' ').trim();
                if (normalizedNameToId[normPaymentName]) {
                    targetId = normalizedNameToId[normPaymentName];
                }
            }
            if (!targetId) return;

            if (WASTE_MONTH_KEYS.includes(str)) {
                let fyToUse = p.fiscal_year;
                if (!fyToUse) fyToUse = new Date().getMonth() >= 9 ? (new Date().getFullYear() + 544).toString() : (new Date().getFullYear() + 543).toString();
                fyToUse = fyToUse.toString();
                if (!ms[targetId]) ms[targetId] = {};
                if (!ms[targetId][fyToUse]) ms[targetId][fyToUse] = {};
                ms[targetId][fyToUse][str] = 'paid';

                if (!stateMonthlyStatusMeta[targetId]) stateMonthlyStatusMeta[targetId] = {};
                if (!stateMonthlyStatusMeta[targetId][fyToUse]) stateMonthlyStatusMeta[targetId][fyToUse] = {};
                stateMonthlyStatusMeta[targetId][fyToUse][str] = {
                    updated_at: p.created_at || p.date || null,
                    payment_id: p.id || null,
                    paid_fee: perMonthPaid
                };
                return;
            }
            
            const mIdx = WASTE_MONTHS.indexOf(monthName);
            if (mIdx >= 0) {
                const mk = WASTE_MONTH_KEYS[mIdx];
                let derivedFy = yrStr;
                if(derivedFy && !isNaN(derivedFy)) {
                    if (monthName.indexOf('ต.ค.') > -1 || monthName.indexOf('พ.ย.') > -1 || monthName.indexOf('ธ.ค.') > -1) {
                        derivedFy = (parseInt(derivedFy) + 1).toString();
                    }
                } else {
                    derivedFy = p.fiscal_year;
                }
                if (!derivedFy) derivedFy = new Date().getMonth() >= 9 ? (new Date().getFullYear() + 544).toString() : (new Date().getFullYear() + 543).toString();
                derivedFy = derivedFy.toString();
                
                if (!ms[targetId]) ms[targetId] = {};
                if (!ms[targetId][derivedFy]) ms[targetId][derivedFy] = {};
                ms[targetId][derivedFy][mk] = 'paid';

                if (!stateMonthlyStatusMeta[targetId]) stateMonthlyStatusMeta[targetId] = {};
                if (!stateMonthlyStatusMeta[targetId][derivedFy]) stateMonthlyStatusMeta[targetId][derivedFy] = {};
                stateMonthlyStatusMeta[targetId][derivedFy][mk] = {
                    updated_at: p.created_at || p.date || null,
                    payment_id: p.id || null,
                    paid_fee: perMonthPaid
                };
            }
        });
    });
    
    return ms;
}

function getMonthlyStatus() { 
    if (_wasteReconciledMsCache && _wasteReconciledMsVersion === _wasteCacheVersion) {
        return _wasteReconciledMsCache;
    }

    let ms;
    if (stateMonthlyStatusRaw) ms = cloneMonthlyStatusMap(stateMonthlyStatusRaw);
    else if (stateMonthlyStatus) ms = cloneMonthlyStatusMap(stateMonthlyStatus);
    else if (isSupabaseConnected()) ms = {};
    else ms = getMonthlyStatusLocal();
    
    if (isSupabaseConnected()) {
        ms = applyStartDateExemptions(ms);
    }
    ms = reconcileMonthlyStatusFromPayments(ms);

    _wasteReconciledMsCache = ms;
    _wasteReconciledMsVersion = _wasteCacheVersion;
    return ms;
}

async function saveMonthlyStatusDB(customerId, fiscalYear, monthKey, status, paymentId) {
    const nowIso = new Date().toISOString();
    if (isSupabaseConnected()) {
        const { error } = await supabaseClient
            .from('waste_monthly_status')
            .upsert({
                customer_id: customerId,
                fiscal_year: fiscalYear,
                month_key: monthKey,
                status: status,
                payment_id: paymentId || null,
                updated_at: nowIso
            }, { onConflict: 'customer_id,fiscal_year,month_key' });
        if (error) console.error('Error saving monthly status to Supabase:', error);
    }

    // Update in-memory raw state directly
    if (!stateMonthlyStatusRaw || typeof stateMonthlyStatusRaw !== 'object') stateMonthlyStatusRaw = {};
    if (!stateMonthlyStatusRaw[customerId]) stateMonthlyStatusRaw[customerId] = {};
    if (!stateMonthlyStatusRaw[customerId][fiscalYear]) stateMonthlyStatusRaw[customerId][fiscalYear] = {};
    stateMonthlyStatusRaw[customerId][fiscalYear][monthKey] = status;

    if (!stateMonthlyStatus || typeof stateMonthlyStatus !== 'object') stateMonthlyStatus = {};
    if (!stateMonthlyStatus[customerId]) stateMonthlyStatus[customerId] = {};
    if (!stateMonthlyStatus[customerId][fiscalYear]) stateMonthlyStatus[customerId][fiscalYear] = {};
    stateMonthlyStatus[customerId][fiscalYear][monthKey] = status;

    if (!stateMonthlyStatusMeta[customerId]) stateMonthlyStatusMeta[customerId] = {};
    if (!stateMonthlyStatusMeta[customerId][fiscalYear]) stateMonthlyStatusMeta[customerId][fiscalYear] = {};
    stateMonthlyStatusMeta[customerId][fiscalYear][monthKey] = {
        updated_at: nowIso,
        payment_id: paymentId || null
    };

    invalidateWasteCache('monthlyStatus');

    if (!isSupabaseConnected()) {
        saveMonthlyStatus(stateMonthlyStatusRaw);
    }
}

function saveMonthlyStatus(d) { 
    stateMonthlyStatusRaw = cloneMonthlyStatusMap(d);
    stateMonthlyStatus = d;
    invalidateWasteCache('monthlyStatus');
    if (isSupabaseConnected()) return;
    try {
        localStorage.setItem(STORAGE_KEYS.monthlyStatus, JSON.stringify(d)); 
    } catch (e) {
        console.warn('Local storage quota exceeded for monthly status. Skipping local cache.');
    }
}

// ============================================
// STAFF — Supabase CRUD
// ============================================
async function fetchWasteStaff() {
    if (isSupabaseConnected()) {
        const { data, error } = await supabaseClient
            .from('waste_staff')
            .select('*')
            .order('id', { ascending: true });
        if (!error && data) {
            stateStaff = data;
            return data;
        }
        console.error('Supabase fetch staff error:', error);
        return stateStaff || [];
    }
    stateStaff = getWasteData('staff');
    return stateStaff;
}

function getWasteStaff() {
    if (stateStaff !== null) return stateStaff;
    if (isSupabaseConnected()) return [];
    return getWasteData('staff');
}
function saveWasteStaff(d) { saveWasteData('staff', d); stateStaff = d; }

// GAS URL สำหรับอัปโหลดรูปภาพพนักงาน (ให้ User นำ Web App URL มาใส่ที่นี่)
const GAS_STAFF_IMG_URL = 'https://script.google.com/macros/s/AKfycbwlba_trt6vEhQX64vZUZ2Ay1JTKKXjccI86IRIYRcMAK1cf9j9CT_jBcnyygqeS9Hr/exec';

async function uploadWasteStaffImage(base64Data, filename) {
    if (!GAS_STAFF_IMG_URL) {
        console.warn('GAS_STAFF_IMG_URL is empty, skipping upload');
        return base64Data;
    }
    try {
        const b64Str = base64Data.includes(',') ? base64Data.split(',')[1] : base64Data;
        const payload = { 
            base64: b64Str, 
            filename: filename,
            action: 'uploadFile', // in case it uses the standard script
            data: b64Str // in case it uses the standard script
        };
        const res = await fetch(GAS_STAFF_IMG_URL, {
            method: 'POST',
            body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (data.success) {
            return data.imageUrl;
        } else {
            console.error('GAS Upload Error:', data.error);
            return base64Data;
        }
    } catch (e) {
        console.error('Upload catch error:', e);
        return base64Data;
    }
}

async function saveWasteStaffDB(data) {
    if (isSupabaseConnected()) {
        // อัปเดตข้อมูลใน Supabase
        // ทำการลบค่าที่เป็น null หรือ undefined ออกก่อนส่ง (กันพลาด)
        Object.keys(data).forEach(key => { if (data[key] === undefined) delete data[key]; });
        
        const { error } = await supabaseClient.from('waste_staff').upsert(data);
        if (error) {
            console.error('Error saving waste_staff to Supabase', error);
            Swal.fire('เกิดข้อผิดพลาดฐานข้อมูล', error.message || JSON.stringify(error), 'error');
            return false;
        }
        await fetchWasteStaff();
        return true;
    }
    if (!Array.isArray(stateStaff)) stateStaff = getWasteData('staff');
    const idx = stateStaff.findIndex(s => s.id === data.id);
    if (idx >= 0) stateStaff[idx] = data;
    else stateStaff.push(data);
    saveWasteStaff(stateStaff);
    return true;
}

async function deleteWasteStaffDB(id) {
    if (isSupabaseConnected()) {
        const { error } = await supabaseClient.from('waste_staff').delete().eq('id', id);
        if (error) {
            console.error('Error deleting waste_staff from Supabase', error);
            showToast('เกิดข้อผิดพลาดในการลบข้อมูล', 'danger');
            return false;
        }
        await fetchWasteStaff();
        return true;
    }
    stateStaff = (stateStaff || []).filter(s => s.id !== id);
    saveWasteStaff(stateStaff);
    return true;
}

async function fetchRegisterRequestsDB() {
    if (isSupabaseConnected()) {
        const { data, error } = await supabaseClient.from('waste_register_requests').select('*').order('created_at', {ascending: false});
        if (!error && data) {
            stateRegisterReqs = data;
            return data;
        }
        console.error('Supabase fetch register reqs error:', error);
        return stateRegisterReqs || [];
    }
    stateRegisterReqs = getWasteData('registerReqs');
    return stateRegisterReqs;
}

function getRegisterRequests() {
    if (stateRegisterReqs !== null) return stateRegisterReqs;
    if (isSupabaseConnected()) return [];
    return getWasteData('registerReqs');
}

async function saveRegisterRequestDB(data) {
    if (isSupabaseConnected()) {
        const { error } = await supabaseClient.from('waste_register_requests').upsert(data);
        if (error) console.error('Error saving register req to Supabase:', error);
        await fetchRegisterRequestsDB();
        return;
    }
    const reqs = getWasteData('registerReqs');
    const idx = reqs.findIndex(r => r.id === data.id);
    if (idx >= 0) reqs[idx] = data; else reqs.push(data);
    saveWasteData('registerReqs', reqs);
    stateRegisterReqs = reqs;
}

function saveRegisterRequests(d) { saveWasteData('registerReqs', d); stateRegisterReqs = d; }
function getCancelRequests() {
    if (stateCancelReqs !== null) return stateCancelReqs;
    if (isSupabaseConnected()) return [];
    return getWasteData('cancelReqs');
}
function saveCancelRequests(d) { saveWasteData('cancelReqs', d); stateCancelReqs = d; }

async function fetchCancelRequestsDB() {
    if (isSupabaseConnected()) {
        const { data, error } = await supabaseClient.from('waste_cancel_requests').select('*').order('created_at', {ascending: false});
        if (!error && data) {
            stateCancelReqs = data;
            return data;
        }
        console.error('Supabase fetch cancel reqs error:', error);
        return stateCancelReqs || [];
    }
    stateCancelReqs = getWasteData('cancelReqs');
    return stateCancelReqs;
}

async function saveCancelRequestDB(data) {
    if (isSupabaseConnected()) {
        const { error } = await supabaseClient.from('waste_cancel_requests').upsert(data);
        if (error) console.error('Error saving cancel req to Supabase:', error);
        await fetchCancelRequestsDB();
        return;
    }
    const reqs = getWasteData('cancelReqs');
    const idx = reqs.findIndex(r => r.id === data.id);
    if (idx >= 0) reqs[idx] = data; else reqs.push(data);
    saveWasteData('cancelReqs', reqs);
    stateCancelReqs = reqs;
}

// ============================================
// EXEMPTIONS — Supabase CRUD
// ============================================
let stateExemptions = null;
async function fetchWasteExemptions() {
    if (isSupabaseConnected()) {
        const { data, error } = await supabaseClient.from('waste_exemptions').select('*').order('date', {ascending: false});
        if (!error && data) {
            stateExemptions = data;
            invalidateWasteCache('exemptions');
            return data;
        }
        console.error('Supabase fetch exemptions error:', error);
        return stateExemptions || [];
    }
    stateExemptions = getWasteData('exemptions');
    invalidateWasteCache('exemptions');
    return stateExemptions;
}

function getWasteExemptions() {
    if (stateExemptions !== null) return stateExemptions;
    if (isSupabaseConnected()) return [];
    return getWasteData('exemptions');
}

async function saveWasteExemptionDB(data) {
    if (isSupabaseConnected()) {
        const { error } = await supabaseClient.from('waste_exemptions').upsert(data);
        if (error) console.error('Error saving exemption to Supabase:', error);
        if (!Array.isArray(stateExemptions)) stateExemptions = [];
        const idx = stateExemptions.findIndex(r => r.id === data.id);
        if (idx >= 0) stateExemptions[idx] = data; else stateExemptions.unshift(data);
        invalidateWasteCache('exemptions');
        return;
    }
    const exemptions = getWasteData('exemptions');
    const idx = exemptions.findIndex(r => r.id === data.id);
    if (idx >= 0) exemptions[idx] = data; else exemptions.unshift(data);
    saveWasteData('exemptions', exemptions);
    stateExemptions = exemptions;
    invalidateWasteCache('exemptions');
}

async function cancelWasteExemptionDB(id) {
    const exemptions = getWasteExemptions();
    const ex = exemptions.find(e => e.id === id);
    if (!ex) return;

    if (isSupabaseConnected()) {
        const { error: delErr } = await supabaseClient.from('waste_exemptions').delete().eq('id', id);
        if (delErr) console.error('Error deleting exemption from Supabase:', delErr);

        if (ex.customer_id && ex.fiscal_year && Array.isArray(ex.month_keys)) {
            for (const key of ex.month_keys) {
                await supabaseClient.from('waste_monthly_status')
                    .update({ status: 'unpaid', payment_id: null })
                    .eq('customer_id', ex.customer_id)
                    .eq('fiscal_year', ex.fiscal_year)
                    .eq('month_key', key)
                    .eq('status', 'exempted');
            }
        }
        stateExemptions = exemptions.filter(e => e.id !== id);
        if (stateMonthlyStatusRaw && stateMonthlyStatusRaw[ex.customer_id] && stateMonthlyStatusRaw[ex.customer_id][ex.fiscal_year] && Array.isArray(ex.month_keys)) {
            ex.month_keys.forEach(k => {
                if (stateMonthlyStatusRaw[ex.customer_id][ex.fiscal_year][k] === 'exempted') {
                    stateMonthlyStatusRaw[ex.customer_id][ex.fiscal_year][k] = 'unpaid';
                }
            });
        }
        invalidateWasteCache('exemptions');
        return;
    }

    const newExemptions = exemptions.filter(e => e.id !== id);
    saveWasteData('exemptions', newExemptions);
    stateExemptions = newExemptions;
    invalidateWasteCache('exemptions');
    
    const ms = getMonthlyStatusLocal();
    if (ms[ex.customer_id] && ms[ex.customer_id][ex.fiscal_year] && Array.isArray(ex.month_keys)) {
        ex.month_keys.forEach(k => {
            if (ms[ex.customer_id][ex.fiscal_year][k] === 'exempted') {
                ms[ex.customer_id][ex.fiscal_year][k] = 'unpaid';
            }
        });
        saveMonthlyStatus(ms);
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================
function generateReceiptNumber() {
    const now = new Date();
    // คำนวณปีงบประมาณ: ต.ค.-ก.ย. → ถ้าเดือน >= 10 ถือเป็นปีงบประมาณถัดไป
    const fiscalYear = String(now.getMonth() >= 9 ? now.getFullYear() + 543 + 1 : now.getFullYear() + 543);
    
    // หาเลขที่ใบเสร็จล่าสุดจากข้อมูลที่มีอยู่ในระบบ (เพื่อรันต่อจากเลขล่าสุด)
    const payments = getWastePayments();
    let maxNumber = 0;
    
    payments.forEach(p => {
        if (p.receipt_no && p.receipt_no.endsWith('/' + fiscalYear)) {
            // รูปแบบ REC-00001/2569
            const match = p.receipt_no.match(/REC-(\d+)\/\d{4}/);
            if (match && match[1]) {
                const num = parseInt(match[1], 10);
                if (num > maxNumber) {
                    maxNumber = num;
                }
            }
        }
    });

    // ให้เลขที่ใบเสร็จเป็นเลขสูงสุด + 1
    let counter = maxNumber + 1;
    
    // เผื่อกรณี localStorage นำหน้า (แต่ปกติอิงจากระบบจริงเป็นหลัก)
    const counterKey = STORAGE_KEYS.receiptCounter + '_' + fiscalYear;
    let localCounter = parseInt(localStorage.getItem(counterKey) || '0');
    if (localCounter > maxNumber) {
        // ถ้าระบบยังไม่มี receipt แต่ localCounter ไปไกลแล้ว อาจจะเป็นกรณีล้างข้อมูลชั่วคราว
        // แต่จริงๆเราอยากรันต่อจากบิลล่าสุดเสมอ
        // counter = localCounter + 1; 
    }
    
    // อัปเดตลง localStorage เผื่อการอ้างอิง
    localStorage.setItem(counterKey, String(counter));
    
    return `REC-${String(counter).padStart(5,'0')}/${fiscalYear}`;
}

async function generateReceiptNumberAsync() {
    const now = new Date();
    // คำนวณปีงบประมาณ: ต.ค.-ก.ย. → ถ้าเดือน >= 10 ถือเป็นปีงบประมาณถัดไป
    const fiscalYear = String(now.getMonth() >= 9 ? now.getFullYear() + 543 + 1 : now.getFullYear() + 543);
    
    let maxNumber = 0;
    
    if (typeof supabaseClient !== 'undefined' && supabaseClient) {
        try {
            // ดึงข้อมูลใบเสร็จล่าสุดของปีงบประมาณนี้จากเซิร์ฟเวอร์โดยตรง เพื่อความถูกต้องและไม่ให้ซ้ำ
            const { data, error } = await supabaseClient
                .from('waste_payments')
                .select('receipt_no')
                .like('receipt_no', '%/' + fiscalYear)
                .order('receipt_no', { ascending: false })
                .limit(50);
                
            if (!error && data && data.length > 0) {
                data.forEach(p => {
                    if (p.receipt_no) {
                        const match = p.receipt_no.match(/REC-(\d+)\/\d{4}/);
                        if (match && match[1]) {
                            const num = parseInt(match[1], 10);
                            if (num > maxNumber) maxNumber = num;
                        }
                    }
                });
            }
        } catch (err) {
            console.error('Error fetching latest receipt from server', err);
        }
        
        let counter = maxNumber + 1;
        let generatedNo = `REC-${String(counter).padStart(5,'0')}/${fiscalYear}`;

        // ตรวจสอบกับฐานข้อมูลซ้ำอีกครั้ง ว่าเลขที่ได้มีอยู่จริงหรือไม่ ถ้ามีให้รันเลขถัดไป
        let isExist = true;
        while(isExist) {
            try {
                const { data: existData } = await supabaseClient
                    .from('waste_payments')
                    .select('id')
                    .eq('receipt_no', generatedNo)
                    .limit(1);
                    
                if (existData && existData.length > 0) {
                    counter++;
                    generatedNo = `REC-${String(counter).padStart(5,'0')}/${fiscalYear}`;
                } else {
                    isExist = false;
                }
            } catch (err) {
                console.error('Error checking duplicate receipt no', err);
                isExist = false; // break loop on error to avoid infinite loop
            }
        }
        
        // ไม่ต้องบันทึกลง localStorage เมื่อใช้ฐานข้อมูล เพื่อให้อ่านจากฐานข้อมูลเสมอ ป้องกันเลขซ้ำจาก cache (Race condition / Quota)
        return generatedNo;
    } else {
        // Fallback to local
        const payments = getWastePayments();
        payments.forEach(p => {
            if (p.receipt_no && p.receipt_no.endsWith('/' + fiscalYear)) {
                const match = p.receipt_no.match(/REC-(\d+)\/\d{4}/);
                if (match && match[1]) {
                    const num = parseInt(match[1], 10);
                    if (num > maxNumber) maxNumber = num;
                }
            }
        });
        
        let counter = maxNumber + 1;
        const counterKey = STORAGE_KEYS.receiptCounter + '_' + fiscalYear;
        try { localStorage.setItem(counterKey, String(counter)); } catch(e) {}
        
        return `REC-${String(counter).padStart(5,'0')}/${fiscalYear}`;
    }
}

function generateCustomerId() {
    const customers = getWasteCustomers();
    const maxNum = customers.reduce((max, c) => {
        const n = parseInt(c.id.replace('WC',''));
        return n > max ? n : max;
    }, 0);
    return 'WC' + String(maxNum + 1).padStart(3, '0');
}

function getCurrentFiscalYear() {
    const now = new Date();
    return String(now.getMonth() >= 9 ? now.getFullYear() + 543 + 1 : now.getFullYear() + 543);
}

function calculateDebtors(year = null, startMonthIdx = 0, endMonthIdx = 11) {
    const targetYear = year || getCurrentFiscalYear();
    const customers = getWasteCustomers().filter(c => c.status === 'active');
    const ms = getMonthlyStatus();
    const debtors = [];
    const fyNum = parseInt(targetYear);

    customers.forEach(c => {
        const yearData = (ms[c.id] || {})[targetYear] || {};
        const unpaidMonths = [];
        let totalDebt = 0;

        WASTE_MONTH_KEYS.forEach((mk, i) => {
            if (i >= startMonthIdx && i <= endMonthIdx) {
                if (yearData[mk] !== 'paid' && yearData[mk] !== 'exempted') {
                    const calYear = i < 3 ? String(fyNum - 1) : targetYear;
                    unpaidMonths.push(`${WASTE_MONTHS[i]} ${calYear.substring(2)}`);
                    totalDebt += getFeeForMonth(c.id, mk, targetYear);
                }
            }
        });

        if (unpaidMonths.length > 0) {
            debtors.push({
                ...c,
                unpaid_months: unpaidMonths,
                unpaid_count: unpaidMonths.length,
                total_debt: totalDebt,
                last_paid: getLastPaidMonth(ms[c.id] || {})
            });
        }
    });
    return debtors.sort((a,b) => b.total_debt - a.total_debt);
}

function getLastPaidMonth(customerStatus) {
    // Find the latest year
    const years = Object.keys(customerStatus).sort().reverse();
    for (let year of years) {
        const status = customerStatus[year];
        const fyNum = parseInt(year);
        for (let i = WASTE_MONTH_KEYS.length - 1; i >= 0; i--) {
            if (status[WASTE_MONTH_KEYS[i]] === 'paid') {
                // oct(0), nov(1), dec(2) belong to previous calendar year
                const calYear = i < 3 ? String(fyNum - 1) : year;
                return `${WASTE_MONTHS[i]} ${calYear.substring(2)}`;
            }
        }
    }
    return '-';
}

function getWasteDashboardStats() {
    const customers = getWasteCustomers();
    const active = customers.filter(c => c.status === 'active');
    const ms = typeof getMonthlyStatus === 'function' ? getMonthlyStatus() : {};
    const payments = getWastePayments();
    const regReqs = getRegisterRequests();
    const canReqs = getCancelRequests();
    const now = new Date();
    
    let paidCount = 0, unpaidCount = 0;
    let revenueThisMonth = 0;
    let revenueThisYear = 0;
    
    const currentYear = now.getMonth() >= 9 ? String(now.getFullYear() + 543 + 1) : String(now.getFullYear() + 543);
    const currentMonthKey = WASTE_MONTH_KEYS[now.getMonth() >= 9 ? now.getMonth() - 9 : now.getMonth() + 3];

    active.forEach(c => {
        const customerStatus = ms[c.id];
        if (!customerStatus) {
            unpaidCount++;
            return;
        }
        
        const s = customerStatus[currentYear] || {};
        
        if (s[currentMonthKey] === 'paid') {
            paidCount++;
            revenueThisMonth += getMonthFeeDetails(c.id, currentMonthKey, currentYear, 'paid').paidFee;
        } else {
            unpaidCount++;
        }
        
        // Calculate total revenue for this fiscal year for this customer
        Object.keys(s).forEach(mk => {
            if (s[mk] === 'paid') {
                revenueThisYear += getMonthFeeDetails(c.id, mk, currentYear, 'paid').paidFee;
            }
        });
    });

    return {
        totalHouseholds: active.length,
        paidThisMonth: paidCount,
        unpaidThisMonth: unpaidCount,
        revenueThisMonth: revenueThisMonth,
        revenueThisYear: revenueThisYear,
        newRequests: regReqs.filter(r => r.status === 'pending').length,
        cancelRequests: canReqs.filter(r => r.status === 'pending').length,
        recentPayments: payments.slice(0, 10)
    };
}

function formatMoney(n) { return new Intl.NumberFormat('th-TH').format(n); }
function formatMoneyDecimal(n) { return new Intl.NumberFormat('th-TH', { minimumFractionDigits: 2 }).format(n); }

function getDebtBadgeClass(count) {
    if (count <= 2) return 'bg-warning text-dark';
    if (count <= 6) return 'bg-orange text-white';
    return 'bg-danger text-white';
}

function getDebtBadgeLabel(count) {
    if (count <= 2) return 'ค้าง 1-2 เดือน';
    if (count <= 6) return 'ค้าง 3-6 เดือน';
    return 'เกิน 6 เดือน';
}

// Chart helper for monthly revenue
function getMonthlyRevenueData() {
    const ms = typeof getMonthlyStatus === 'function' ? getMonthlyStatus() : {};
    const data = new Array(12).fill(0);
    const currentYear = getCurrentFiscalYear();

    Object.keys(ms).forEach(cid => {
        const yearData = ms[cid][currentYear];
        if (yearData) {
            WASTE_MONTH_KEYS.forEach((mk, i) => {
                if (yearData[mk] === 'paid') {
                    data[i] += getMonthFeeDetails(cid, mk, currentYear, 'paid').paidFee;
                }
            });
        }
    });
    return data;
}

// Initialize on load
document.addEventListener('DOMContentLoaded', initWasteData);
