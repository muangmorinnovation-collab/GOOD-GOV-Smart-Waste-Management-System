/**
 * waste-reports-pdf.js — PDF Report Generator for Waste Fee Collection
 * Uses browser window.print() with styled HTML — reliable Thai text support
 */

// ============================================
// THAI HELPERS
// ============================================
var THAI_MONTHS_FULL_PDF = ['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน',
    'กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'];

function formatThaiDatePDF(dateStr) {
    var d = new Date(dateStr);
    return d.getDate() + ' ' + THAI_MONTHS_FULL_PDF[d.getMonth()] + ' พ.ศ.' + (d.getFullYear() + 543);
}

function fmtMoneyPDF(n) {
    return new Intl.NumberFormat('th-TH', { minimumFractionDigits: 0 }).format(n);
}

// ============================================
// SHARED STYLES FOR PDF PRINT
// ============================================
function getOrgNamePDF() {
    try {
        const live = typeof getWasteSettings === 'function' ? getWasteSettings() : null;
        if (live && live.org_name) return live.org_name;
        const settings = (typeof getWasteData === 'function' ? getWasteData('settings') : null) || {};
        return settings.org_name || 'องค์การบริหารส่วนตำบลเหมืองหม้อ';
    } catch(e) {
        return 'องค์การบริหารส่วนตำบลเหมืองหม้อ';
    }
}

function getPrintStyles() {
    return '<style>' +
        '@import url("https://fonts.googleapis.com/css2?family=Sarabun:wght@400;600;700&display=swap");' +
        '* { margin: 0; padding: 0; box-sizing: border-box; }' +
        'body { font-family: "Sarabun", "Prompt", sans-serif; color: #1a1a1a; padding: 30px 40px; font-size: 14px; }' +
        '@media print { body { padding: 15px 20px; } @page { size: A4 landscape; margin: 10mm; } }' +
        '.report-header { text-align: center; margin-bottom: 20px; padding-bottom: 12px; border-bottom: 3px solid #1a56db; }' +
        '.report-header h1 { font-size: 20px; font-weight: 700; color: #1a56db; margin-bottom: 4px; }' +
        '.report-header p { font-size: 13px; color: #555; margin: 2px 0; }' +
        '.report-header .total-highlight { font-size: 14px; font-weight: 700; color: #059669; }' +
        'table { width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 13px; }' +
        'thead th { background: #1a56db; color: #fff; padding: 10px 8px; text-align: center; font-weight: 600; font-size: 12px; border: 1px solid #1a56db; }' +
        'tbody td { padding: 8px; border: 1px solid #d1d5db; vertical-align: middle; }' +
        'tbody tr:nth-child(even) { background: #f8fafc; }' +
        'tbody tr:hover { background: #eff6ff; }' +
        '.text-center { text-align: center; }' +
        '.text-right { text-align: right; }' +
        '.text-left { text-align: left; }' +
        '.fw-bold { font-weight: 700; }' +
        '.summary-row { background: #eef2ff !important; font-weight: 700; font-size: 14px; }' +
        '.summary-row td { border-top: 2px solid #1a56db; }' +
        '.report-footer { text-align: center; margin-top: 20px; padding-top: 12px; border-top: 1px dashed #ccc; font-size: 11px; color: #999; }' +
        '.print-actions { text-align: center; margin: 20px 0; }' +
        '.print-actions button { padding: 10px 28px; margin: 0 8px; border: none; border-radius: 8px; font-size: 14px; font-weight: 600; cursor: pointer; font-family: "Sarabun", sans-serif; }' +
        '.btn-print { background: #1a56db; color: #fff; }' +
        '.btn-print:hover { background: #1544a8; }' +
        '.btn-close-win { background: #dc2626; color: #fff; }' +
        '.btn-close-win:hover { background: #b91c1c; }' +
        '@media print { .print-actions { display: none; } }' +
        '</style>';
}

// ============================================
// DAILY PDF REPORT
// ============================================
function calculatePaymentCategories(paymentDate, monthsPaid, feePerMonth, totalAmount) {
    if (!monthsPaid || monthsPaid.length === 0 || (monthsPaid.length === 1 && monthsPaid[0] === '-')) {
        return { debt: 0, regular: totalAmount, advance: 0 };
    }

    var dParts = paymentDate.split('-');
    if (dParts.length !== 3) {
        return { debt: 0, regular: totalAmount, advance: 0 };
    }
    var pMonth = parseInt(dParts[1], 10);
    var pYear = parseInt(dParts[0], 10) + 543;
    var paymentFY = (pMonth >= 10) ? (pYear + 1) : pYear;

    var debt = 0, regular = 0, advance = 0;
    var monthNames = ['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];

    monthsPaid.forEach(function(mStr) {
        var parts = mStr.trim().split(' ');
        var mName = parts[0];
        var mYearStr = parts[parts.length - 1];
        var mYear = parseInt(mYearStr, 10);
        
        if (isNaN(mYear)) {
            regular += feePerMonth;
            return;
        }
        if (mYear < 100) mYear += 2500;

        var mIndex = monthNames.indexOf(mName);
        if (mIndex === -1) {
            regular += feePerMonth;
            return;
        }

        var targetFY = (mIndex >= 9) ? (mYear + 1) : mYear;
        
        if (targetFY < paymentFY) {
            debt += feePerMonth;
        } else if (targetFY > paymentFY) {
            advance += feePerMonth;
        } else {
            regular += feePerMonth;
        }
    });

    var diff = totalAmount - (debt + regular + advance);
    if (diff !== 0) {
        regular += diff;
    }

    return { debt: debt, regular: regular, advance: advance };
}

function exportDailyPDF() {
    const orgName = getOrgNamePDF();
    var filterDate = document.getElementById('filterDate').value;
    if (!filterDate) { Swal.fire('กรุณาเลือกวันที่', '', 'warning'); return; }

    var payments = getWastePayments();
    var customers = getWasteCustomers();
    var todayPayments = payments.filter(function(p) { return p.date === filterDate && p.status === 'completed'; });

    var totalAmount = todayPayments.reduce(function(s,p){ return s + p.amount; }, 0);

    // Build table rows
    var rowsHtml = '';
    var sumDebt = 0, sumRegular = 0, sumAdvance = 0, sumTotal = 0;

    if (todayPayments.length === 0) {
        rowsHtml = '<tr><td colspan="9" class="text-center" style="padding:30px;color:#999;">ไม่มีรายการชำระสำหรับวันที่เลือก</td></tr>';
    } else {
        todayPayments.forEach(function(p, idx) {
            var cust = customers.find(function(c){ return c.id === p.customer_id; });
            var houseNo = p.house_no || (cust ? cust.house_no : '-');
            var moo = cust ? cust.moo : '-';
            var monthsPaid = Array.isArray(p.months_paid) ? p.months_paid : [p.months_paid || '-'];
            var feePerMonth = cust ? cust.fee : (monthsPaid.length > 0 ? Math.round(p.amount / monthsPaid.length) : p.amount);

            var rowTotal = p.amount;
            var cats = calculatePaymentCategories(p.date, monthsPaid, feePerMonth, rowTotal);
            var debtAmt = cats.debt;
            var regularAmt = cats.regular;
            var advanceAmt = cats.advance;

            sumDebt += debtAmt;
            sumRegular += regularAmt;
            sumAdvance += advanceAmt;
            sumTotal += rowTotal;

            rowsHtml += '<tr>' +
                '<td class="text-center">' + (idx + 1) + '</td>' +
                '<td>' + (p.receipt_no || '-') + '</td>' +
                '<td>' + (p.customer_name || '-') + '</td>' +
                '<td class="text-center">' + houseNo + '</td>' +
                '<td class="text-center">' + moo + '</td>' +
                '<td class="text-right">' + fmtMoneyPDF(debtAmt) + '</td>' +
                '<td class="text-right">' + fmtMoneyPDF(regularAmt) + '</td>' +
                '<td class="text-right">' + fmtMoneyPDF(advanceAmt) + '</td>' +
                '<td class="text-right fw-bold">' + fmtMoneyPDF(rowTotal) + '</td>' +
                '</tr>';
        });

        // Summary row
        rowsHtml += '<tr class="summary-row">' +
            '<td colspan="5" class="text-center fw-bold">รวม</td>' +
            '<td class="text-right">' + fmtMoneyPDF(sumDebt) + '</td>' +
            '<td class="text-right">' + fmtMoneyPDF(sumRegular) + '</td>' +
            '<td class="text-right">' + fmtMoneyPDF(sumAdvance) + '</td>' +
            '<td class="text-right fw-bold">' + fmtMoneyPDF(sumTotal) + '</td>' +
            '</tr>';
    }

    var html = '<!DOCTYPE html><html lang="th"><head><meta charset="UTF-8"><title>รายงานค่าขยะรายวัน</title>' +
        getPrintStyles() + '</head><body>' +
        '<div class="report-header">' +
        '<h1>ข้อมูลการชำระค่าขยะรายวัน</h1>' +
        '<p>วันที่ชำระ ' + formatThaiDatePDF(filterDate) + '</p>' +
        '<p class="total-highlight">จำนวนเงินที่ชำระ ' + fmtMoneyPDF(totalAmount) + ' บาท</p>' +
        '</div>' +
        '<div class="print-actions">' +
        '<button class="btn-close-win" onclick="window.close()">ปิดหน้านี้</button>' +
        '<button class="btn-print" onclick="window.print()">พิมพ์อีกครั้ง</button>' +
        '</div>' +
        '<table>' +
        '<thead><tr>' +
        '<th>ลำดับ</th><th>เลขที่ใบเสร็จ</th><th>ชื่อลูกค้า</th><th>บ้านเลขที่</th><th>หมู่ที่</th>' +
        '<th>รับชำระลูก<br>หนี้</th><th>รับปกติ</th><th>รับล่วงหน้า</th><th>รวม</th>' +
        '</tr></thead>' +
        '<tbody>' + rowsHtml + '</tbody>' +
        `</table>` +
        `<div class="report-footer">เอกสารนี้สร้างโดยระบบ GOOD GOV &mdash; ${orgName}</div>` +
        `</body></html>`;

    var w = window.open('', '_blank', 'width=1000,height=700');
    w.document.write(html);
    w.document.close();
    // Auto-trigger print dialog after fonts load
    w.onload = function() {
        setTimeout(function() { w.print(); }, 600);
    };
}

// ============================================
// MONTHLY PDF REPORT
// ============================================
function exportMonthlyPDF() {
    const orgName = getOrgNamePDF();
    var filterYear = document.getElementById('filterYear').value;
    if (!filterYear) { Swal.fire('กรุณาเลือกปีงบประมาณ', '', 'warning'); return; }

    var msData = typeof getMonthlyStatus === 'function' ? getMonthlyStatus() : {};
    var customers = typeof getWasteCustomers === 'function' ? getWasteCustomers() : [];

    // Build monthly rows
    var rowsHtml = '';
    var totalCount = 0, totalSum = 0;

    WASTE_MONTHS.forEach(function(m, i) {
        var mk = WASTE_MONTH_KEYS[i];
        var monthTotal = 0;
        var monthPayers = 0;

        Object.keys(msData).forEach(function(cid) {
            if (msData[cid][filterYear] && msData[cid][filterYear][mk] === 'paid') {
                var cust = customers.find(function(c){ return c.id === cid; });
                monthTotal += cust ? (Number(cust.fee) || 0) : 0;
                monthPayers++;
            }
        });

        totalCount += monthPayers;
        totalSum += monthTotal;

        var fyNum = parseInt(filterYear);
        var calYear = i < 3 ? fyNum - 1 : fyNum;
        var fullMonthName = THAI_MONTHS_FULL_PDF[i < 3 ? i + 9 : i - 3] + ' ' + calYear;

        rowsHtml += '<tr>' +
            '<td class="text-center">' + (i + 1) + '</td>' +
            '<td>' + fullMonthName + '</td>' +
            '<td class="text-center">' + monthPayers + '</td>' +
            '<td class="text-right fw-bold">' + fmtMoneyPDF(monthTotal) + '</td>' +
            '</tr>';
    });

    // Summary row
    rowsHtml += '<tr class="summary-row">' +
        '<td></td>' +
        '<td class="fw-bold">รวมทั้งปี</td>' +
        '<td class="text-center fw-bold">' + totalCount + '</td>' +
        '<td class="text-right fw-bold">' + fmtMoneyPDF(totalSum) + '</td>' +
        '</tr>';

    var html = '<!DOCTYPE html><html lang="th"><head><meta charset="UTF-8"><title>รายงานค่าขยะรายเดือน</title>' +
        getPrintStyles() +
        '<style>@media print { @page { size: A4 portrait; margin: 15mm; } }</style>' +
        '</head><body>' +
        '<div class="report-header">' +
        '<h1>รายงานสรุปการรับชำระค่าขยะรายเดือน</h1>' +
        '<p>ปีงบประมาณ พ.ศ. ' + filterYear + '</p>' +
        '<p class="total-highlight">ยอดรวมทั้งปี ' + fmtMoneyPDF(totalSum) + ' บาท</p>' +
        '</div>' +
        '<div class="print-actions">' +
        '<button class="btn-close-win" onclick="window.close()">ปิดหน้านี้</button>' +
        '<button class="btn-print" onclick="window.print()">พิมพ์อีกครั้ง</button>' +
        '</div>' +
        '<table>' +
        '<thead><tr>' +
        '<th>ลำดับ</th><th>เดือน</th><th>จำนวนผู้ชำระ</th>' +
        '<th>ยอดรวม (บาท)</th>' +
        '</tr></thead>' +
        '<tbody>' + rowsHtml + '</tbody>' +
        `</table>` +
        `<div class="report-footer">เอกสารนี้สร้างโดยระบบ GOOD GOV &mdash; ${orgName}</div>` +
        `</body></html>`;

    var w = window.open('', '_blank', 'width=900,height=700');
    w.document.write(html);
    w.document.close();
    w.onload = function() {
        setTimeout(function() { w.print(); }, 600);
    };
}

// ============================================
// ALL REVENUE PDF REPORT
// ============================================
function exportAllPDF() {
    const orgName = getOrgNamePDF();
    var payments = getWastePayments();
    var customers = getWasteCustomers();
    var allPayments = window.currentFilteredAllPayments || payments.filter(function(p) { return p.status === 'completed'; });

    var totalAmount = allPayments.reduce(function(s,p){ return s + p.amount; }, 0);

    // Build table rows
    var rowsHtml = '';
    var sumDebt = 0, sumRegular = 0, sumAdvance = 0, sumTotal = 0;

    if (allPayments.length === 0) {
        rowsHtml = '<tr><td colspan="10" class="text-center" style="padding:30px;color:#999;">ไม่มีรายการชำระในระบบ</td></tr>';
    } else {
        allPayments.forEach(function(p, idx) {
            var cust = customers.find(function(c){ return c.id === p.customer_id; });
            var houseNo = p.house_no || (cust ? cust.house_no : '-');
            var moo = cust ? cust.moo : '-';
            var monthsPaid = Array.isArray(p.months_paid) ? p.months_paid : [p.months_paid || '-'];
            var feePerMonth = cust ? cust.fee : (monthsPaid.length > 0 ? Math.round(p.amount / monthsPaid.length) : p.amount);

            var rowTotal = p.amount;
            var cats = calculatePaymentCategories(p.date, monthsPaid, feePerMonth, rowTotal);
            var debtAmt = cats.debt;
            var regularAmt = cats.regular;
            var advanceAmt = cats.advance;

            sumDebt += debtAmt;
            sumRegular += regularAmt;
            sumAdvance += advanceAmt;
            sumTotal += rowTotal;

            rowsHtml += '<tr>' +
                '<td class="text-center">' + (idx + 1) + '</td>' +
                '<td>' + p.date + '</td>' +
                '<td>' + (p.receipt_no || '-') + '</td>' +
                '<td>' + (p.customer_name || '-') + '</td>' +
                '<td class="text-center">' + houseNo + '</td>' +
                '<td class="text-center">' + moo + '</td>' +
                '<td class="text-right">' + fmtMoneyPDF(debtAmt) + '</td>' +
                '<td class="text-right">' + fmtMoneyPDF(regularAmt) + '</td>' +
                '<td class="text-right">' + fmtMoneyPDF(advanceAmt) + '</td>' +
                '<td class="text-right fw-bold">' + fmtMoneyPDF(rowTotal) + '</td>' +
                '</tr>';
        });

        // Summary row
        rowsHtml += '<tr class="summary-row">' +
            '<td colspan="6" class="text-center fw-bold">รวม</td>' +
            '<td class="text-right">' + fmtMoneyPDF(sumDebt) + '</td>' +
            '<td class="text-right">' + fmtMoneyPDF(sumRegular) + '</td>' +
            '<td class="text-right">' + fmtMoneyPDF(sumAdvance) + '</td>' +
            '<td class="text-right fw-bold">' + fmtMoneyPDF(sumTotal) + '</td>' +
            '</tr>';
    }

    var html = '<!DOCTYPE html><html lang="th"><head><meta charset="UTF-8"><title>รายงานค่าขยะทั้งหมด</title>' +
        getPrintStyles() + '</head><body>' +
        '<div class="report-header">' +
        '<h1>ข้อมูลการชำระค่าขยะทั้งหมดในระบบ</h1>' +
        '<p class="total-highlight">จำนวนเงินที่ชำระทั้งหมด ' + fmtMoneyPDF(totalAmount) + ' บาท</p>' +
        '</div>' +
        '<div class="print-actions">' +
        '<button class="btn-close-win" onclick="window.close()">ปิดหน้านี้</button>' +
        '<button class="btn-print" onclick="window.print()">พิมพ์อีกครั้ง</button>' +
        '</div>' +
        '<table>' +
        '<thead><tr>' +
        '<th>ลำดับ</th><th>วันที่</th><th>เลขที่ใบเสร็จ</th><th>ชื่อลูกค้า</th><th>บ้านเลขที่</th><th>หมู่ที่</th>' +
        '<th>รับชำระลูก<br>หนี้</th><th>รับปกติ</th><th>รับล่วงหน้า</th><th>รวม</th>' +
        '</tr></thead>' +
        '<tbody>' + rowsHtml + '</tbody>' +
        `</table>` +
        `<div class="report-footer">เอกสารนี้สร้างโดยระบบ GOOD GOV &mdash; ${orgName}</div>` +
        `</body></html>`;

    var w = window.open('', '_blank', 'width=1000,height=700');
    w.document.write(html);
    w.document.close();
    w.onload = function() {
        setTimeout(function() { w.print(); }, 600);
    };
}

// ============================================
// ADVANCE PAYMENT SUMMARY REPORT (ชำระล่วงหน้าข้ามปีงบประมาณ)
// ============================================
var THAI_SHORT_MONTHS_ADV = ['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];
var FISCAL_MONTH_KEYS_ADV = ['oct','nov','dec','jan','feb','mar','apr','may','jun','jul','aug','sep'];

function getPaymentDateInfoAdv(dateStr) {
    if (!dateStr) return null;
    var clean = String(dateStr).split('T')[0];
    var parts = clean.split('-');
    if (parts.length !== 3) return null;
    var y = parseInt(parts[0], 10);
    var m = parseInt(parts[1], 10);
    var d = parseInt(parts[2], 10);
    if (isNaN(y) || isNaN(m) || isNaN(d)) return null;
    var beYear = y > 2400 ? y : (y + 543);
    var fy = m >= 10 ? (beYear + 1) : beYear;
    return {
        dateStr: clean,
        beYear: beYear,
        month: m,
        day: d,
        fy: fy,
        sortKey: beYear * 100 + m
    };
}

function parseMonthLabelAdv(label) {
    if (!label) return null;
    var str = String(label).trim();
    if (!str || str === '-') return null;
    var parts = str.split(/\s+/);
    if (parts.length < 2) return null;
    var mName = parts[0];
    var mIdx = THAI_SHORT_MONTHS_ADV.indexOf(mName);
    if (mIdx === -1) return null;
    var rawYear = parseInt(parts[parts.length - 1], 10);
    if (isNaN(rawYear)) return null;
    var calYearBE = rawYear < 100 ? (2500 + rawYear) : rawYear;
    var calMonth = mIdx + 1; // 1..12
    var targetFY = calMonth >= 10 ? (calYearBE + 1) : calYearBE;
    var fiscalIdx = calMonth >= 10 ? (calMonth - 10) : (calMonth + 2);
    return {
        label: mName + ' ' + String(calYearBE).slice(-2),
        monthName: mName,
        calMonth: calMonth,
        calYearBE: calYearBE,
        targetFY: targetFY,
        monthKey: FISCAL_MONTH_KEYS_ADV[fiscalIdx],
        sortKey: calYearBE * 100 + calMonth
    };
}

function formatShortThaiDateAdv(dateStr) {
    var info = getPaymentDateInfoAdv(dateStr);
    if (!info) return dateStr || '-';
    return String(info.day).padStart(2, '0') + '/' + String(info.month).padStart(2, '0') + '/' + info.beYear;
}

function compareHouseNoAdv(a, b) {
    var pa = String(a || '').split('/').map(function(x) { return parseInt(x, 10); });
    var pb = String(b || '').split('/').map(function(x) { return parseInt(x, 10); });
    var a0 = isNaN(pa[0]) ? 999999 : pa[0];
    var b0 = isNaN(pb[0]) ? 999999 : pb[0];
    if (a0 !== b0) return a0 - b0;
    var a1 = isNaN(pa[1]) ? 0 : pa[1];
    var b1 = isNaN(pb[1]) ? 0 : pb[1];
    if (a1 !== b1) return a1 - b1;
    return String(a || '').localeCompare(String(b || ''), 'th');
}

function groupAdvanceMonthsText(monthsList) {
    if (!monthsList || monthsList.length === 0) return { html: '-', plain: '-', byFY: {} };
    var sorted = monthsList.slice().sort(function(a, b) { return a.sortKey - b.sortKey; });
    var byFY = {};
    sorted.forEach(function(m) {
        var fyStr = String(m.targetFY);
        if (!byFY[fyStr]) byFY[fyStr] = [];
        byFY[fyStr].push(m.label);
    });
    var fyKeys = Object.keys(byFY).sort();
    var plainParts = fyKeys.map(function(fy) {
        return 'ปีงบ ' + fy + ': ' + byFY[fy].join(', ');
    });
    var htmlParts = fyKeys.map(function(fy) {
        return '<div class="adv-fy-line"><span class="badge bg-info text-dark me-1">ปีงบ ' + fy + '</span>' + byFY[fy].join(', ') + '</div>';
    });
    return {
        plain: plainParts.join(' | '),
        html: htmlParts.join(''),
        byFY: byFY
    };
}

/**
 * กรองและสรุปรายการผู้ชำระล่วงหน้าในปีงบประมาณที่เลือก
 * @param {Object} options { fiscalYear, mode: 'over_fy'|'over_month', groupBy: 'customer'|'receipt', moo, search }
 */
function buildAdvancePaymentReportData(options) {
    options = options || {};
    var selectedFY = parseInt(options.fiscalYear, 10);
    if (isNaN(selectedFY)) {
        selectedFY = typeof getCurrentFiscalYear === 'function' ? parseInt(getCurrentFiscalYear(), 10) : (new Date().getFullYear() + 543);
    }
    var mode = options.mode || 'over_fy';
    var groupBy = options.groupBy || 'customer';
    var mooFilter = String(options.moo || '').trim();
    var searchFilter = String(options.search || '').trim().toLowerCase();

    var payments = typeof getWastePayments === 'function' ? getWastePayments() : [];
    var customers = typeof getWasteCustomers === 'function' ? getWasteCustomers() : [];

    // Fast lookup map fallback if getWasteCustomerById isn't present
    var custMap = null;
    if (typeof getWasteCustomerById !== 'function') {
        custMap = {};
        customers.forEach(function(c) { if (c && c.id) custMap[c.id] = c; });
    }
    function lookupCust(id) {
        if (!id) return null;
        if (typeof getWasteCustomerById === 'function') return getWasteCustomerById(id);
        return custMap[id] || null;
    }

    var receiptRecords = [];
    var byTargetFY = {};

    payments.forEach(function(p) {
        if (!p || p.status === 'cancelled' || p.status === 'rejected') return;
        var payInfo = getPaymentDateInfoAdv(p.date);
        if (!payInfo || payInfo.fy !== selectedFY) return;

        var rawMonths = p.months_paid;
        if (typeof rawMonths === 'string') {
            try { rawMonths = JSON.parse(rawMonths); } catch(e) { rawMonths = rawMonths.split(','); }
        }
        if (!Array.isArray(rawMonths) || rawMonths.length === 0) return;

        var parsedMonths = [];
        rawMonths.forEach(function(ml) {
            var parsed = parseMonthLabelAdv(ml);
            if (parsed) parsedMonths.push(parsed);
        });
        if (parsedMonths.length === 0) return;

        var totalPaid = Number(p.amount) || 0;
        // Determine accurate per-month fee:
        // If customer has fee history and sum of scheduledFee matches receipt amount, use exact per-month fee;
        // otherwise distribute receipt amount evenly across months_paid (actual paid rate on receipt).
        var monthFees = null;
        if (typeof getMonthFeeDetails === 'function' && p.customer_id) {
            var schedSum = 0;
            var tmpFees = parsedMonths.map(function(m) {
                var f = getMonthFeeDetails(p.customer_id, m.monthKey, String(m.targetFY), 'unpaid').scheduledFee;
                schedSum += f;
                return f;
            });
            if (Math.abs(schedSum - totalPaid) < 0.01 && schedSum > 0) {
                monthFees = tmpFees;
            }
        }
        var uniformRate = parsedMonths.length > 0 ? (totalPaid / parsedMonths.length) : 0;

        var advMonths = [];
        var advAmount = 0;
        parsedMonths.forEach(function(m, idx) {
            var isAdvance = (mode === 'over_month')
                ? (m.sortKey > payInfo.sortKey)
                : (m.targetFY > selectedFY);
            if (isAdvance) {
                var mFee = monthFees ? monthFees[idx] : uniformRate;
                advMonths.push({
                    label: m.label,
                    targetFY: m.targetFY,
                    sortKey: m.sortKey,
                    monthKey: m.monthKey,
                    fee: mFee
                });
                advAmount += mFee;
            }
        });

        if (advMonths.length === 0) return;

        // If every single month on the receipt is advance, match totalPaid exactly to avoid float rounding
        if (advMonths.length === parsedMonths.length) {
            advAmount = totalPaid;
        } else {
            advAmount = Math.round(advAmount * 100) / 100;
        }

        var cust = lookupCust(p.customer_id);
        var cleanHouseNo = cust && cust.house_no ? String(cust.house_no) : String(p.house_no || '-').replace(/\s*ม\.\s*\d+.*$/, '').trim();
        var cleanMoo = cust && cust.moo ? String(cust.moo) : '';
        if (!cleanMoo && p.house_no) {
            var mooMatch = String(p.house_no).match(/ม\.\s*(\d+)/);
            if (mooMatch) cleanMoo = mooMatch[1];
        }

        if (mooFilter && cleanMoo !== mooFilter) return;

        var customerName = (cust && cust.name) ? cust.name : (p.customer_name || '-');
        if (searchFilter) {
            var hay = (customerName + ' ' + cleanHouseNo + ' ' + (p.house_no || '') + ' ' + (p.receipt_no || '')).toLowerCase();
            if (hay.indexOf(searchFilter) === -1) return;
        }

        receiptRecords.push({
            paymentId: p.id,
            customerId: p.customer_id || (customerName + '|' + cleanHouseNo),
            customerName: customerName,
            houseNo: cleanHouseNo || '-',
            moo: cleanMoo || '-',
            phone: cust && cust.phone ? cust.phone : '-',
            receiptNo: p.receipt_no || '-',
            date: p.date,
            dateThai: formatShortThaiDateAdv(p.date),
            method: p.method || '-',
            staff: p.staff || '-',
            totalMonthsPaid: parsedMonths.length,
            totalReceiptAmount: totalPaid,
            advanceMonths: advMonths,
            advanceMonthCount: advMonths.length,
            advanceAmount: advAmount
        });
    });

    // Build rows (either grouped per customer or per receipt)
    var rows = [];
    var uniqueCustomerSet = new Set();

    if (groupBy === 'customer') {
        var customerGroups = {};
        receiptRecords.forEach(function(rec) {
            var key = rec.customerId;
            uniqueCustomerSet.add(key);
            if (!customerGroups[key]) {
                customerGroups[key] = {
                    customerId: rec.customerId,
                    customerName: rec.customerName,
                    houseNo: rec.houseNo,
                    moo: rec.moo,
                    phone: rec.phone,
                    receipts: [],
                    dates: [],
                    advanceMonthsMap: {},
                    advanceMonths: [],
                    advanceMonthCount: 0,
                    advanceAmount: 0,
                    totalReceiptAmount: 0
                };
            }
            var g = customerGroups[key];
            g.receipts.push(rec.receiptNo);
            g.dates.push(rec.dateThai);
            g.advanceAmount = Math.round((g.advanceAmount + rec.advanceAmount) * 100) / 100;
            g.totalReceiptAmount = Math.round((g.totalReceiptAmount + rec.totalReceiptAmount) * 100) / 100;
            rec.advanceMonths.forEach(function(m) {
                var mKey = m.sortKey + '|' + m.label;
                if (!g.advanceMonthsMap[mKey]) {
                    g.advanceMonthsMap[mKey] = m;
                    g.advanceMonths.push(m);
                }
            });
        });

        rows = Object.keys(customerGroups).map(function(k) {
            var g = customerGroups[k];
            g.advanceMonths.sort(function(a, b) { return a.sortKey - b.sortKey; });
            g.advanceMonthCount = g.advanceMonths.length;
            var grouped = groupAdvanceMonthsText(g.advanceMonths);
            return {
                customerId: g.customerId,
                customerName: g.customerName,
                houseNo: g.houseNo,
                moo: g.moo,
                phone: g.phone,
                receiptNoText: g.receipts.join(', '),
                receiptCount: g.receipts.length,
                dateThaiText: Array.from(new Set(g.dates)).join(', '),
                advanceMonths: g.advanceMonths,
                advanceMonthsPlain: grouped.plain,
                advanceMonthsHtml: grouped.html,
                advanceMonthCount: g.advanceMonthCount,
                advanceAmount: g.advanceAmount,
                totalReceiptAmount: g.totalReceiptAmount
            };
        });

        // Sort registry nicely by Moo -> House No -> Name
        rows.sort(function(a, b) {
            var ma = parseInt(a.moo, 10);
            var mb = parseInt(b.moo, 10);
            if (!isNaN(ma) && !isNaN(mb) && ma !== mb) return ma - mb;
            if (a.moo !== b.moo) return String(a.moo).localeCompare(String(b.moo), 'th');
            var hc = compareHouseNoAdv(a.houseNo, b.houseNo);
            if (hc !== 0) return hc;
            return String(a.customerName).localeCompare(String(b.customerName), 'th');
        });
    } else {
        receiptRecords.forEach(function(rec) {
            uniqueCustomerSet.add(rec.customerId);
            var grouped = groupAdvanceMonthsText(rec.advanceMonths);
            rows.push({
                customerId: rec.customerId,
                customerName: rec.customerName,
                houseNo: rec.houseNo,
                moo: rec.moo,
                phone: rec.phone,
                receiptNoText: rec.receiptNo,
                receiptCount: 1,
                dateThaiText: rec.dateThai,
                date: rec.date,
                advanceMonths: rec.advanceMonths,
                advanceMonthsPlain: grouped.plain,
                advanceMonthsHtml: grouped.html,
                advanceMonthCount: rec.advanceMonthCount,
                advanceAmount: rec.advanceAmount,
                totalReceiptAmount: rec.totalReceiptAmount
            });
        });

        rows.sort(function(a, b) {
            if (a.date !== b.date) return String(b.date || '').localeCompare(String(a.date || ''));
            return String(b.receiptNoText).localeCompare(String(a.receiptNoText));
        });
    }

    // Aggregate totals & target FY breakdown from actual receiptRecords (exact accounting totals)
    var totalAdvanceMonths = 0;
    var totalAdvanceAmount = 0;
    var totalReceiptAmount = 0;
    var targetFYPayers = {};

    receiptRecords.forEach(function(rec) {
        totalAdvanceAmount = Math.round((totalAdvanceAmount + rec.advanceAmount) * 100) / 100;
        totalReceiptAmount = Math.round((totalReceiptAmount + rec.totalReceiptAmount) * 100) / 100;
        rec.advanceMonths.forEach(function(m) {
            totalAdvanceMonths++;
            var fyKey = String(m.targetFY);
            if (!byTargetFY[fyKey]) {
                byTargetFY[fyKey] = { fiscalYear: fyKey, months: 0, amount: 0, payers: 0 };
                targetFYPayers[fyKey] = new Set();
            }
            byTargetFY[fyKey].months++;
            byTargetFY[fyKey].amount = Math.round((byTargetFY[fyKey].amount + (Number(m.fee) || 0)) * 100) / 100;
            targetFYPayers[fyKey].add(rec.customerId);
        });
    });

    Object.keys(byTargetFY).forEach(function(fyKey) {
        byTargetFY[fyKey].payers = targetFYPayers[fyKey].size;
    });

    return {
        fiscalYear: String(selectedFY),
        startDateThai: '1 ตุลาคม ' + (selectedFY - 1),
        endDateThai: '30 กันยายน ' + selectedFY,
        mode: mode,
        groupBy: groupBy,
        moo: mooFilter,
        search: searchFilter,
        rows: rows,
        uniquePayerCount: uniqueCustomerSet.size,
        receiptCount: receiptRecords.length,
        totalAdvanceMonths: totalAdvanceMonths,
        totalAdvanceAmount: totalAdvanceAmount,
        totalReceiptAmount: totalReceiptAmount,
        byTargetFY: byTargetFY
    };
}

function getAdvanceReportCurrentOptions() {
    var fyEl = document.getElementById('advanceFiscalYear');
    var modeEl = document.getElementById('advanceMode');
    var groupEl = document.getElementById('advanceGroupBy');
    var mooEl = document.getElementById('advanceMoo');
    var searchEl = document.getElementById('advanceSearch');
    return {
        fiscalYear: fyEl ? fyEl.value : (typeof getCurrentFiscalYear === 'function' ? getCurrentFiscalYear() : ''),
        mode: modeEl ? modeEl.value : 'over_fy',
        groupBy: groupEl ? groupEl.value : 'customer',
        moo: mooEl ? mooEl.value : '',
        search: searchEl ? searchEl.value : ''
    };
}

function exportAdvancePDF() {
    var orgName = getOrgNamePDF();
    var opts = getAdvanceReportCurrentOptions();
    var report = buildAdvancePaymentReportData(opts);

    if (report.rows.length === 0) {
        Swal.fire('ไม่พบรายการผู้ชำระล่วงหน้า', 'ไม่มีรายการที่ชำระล่วงหน้าตามเงื่อนไขในปีงบประมาณ ' + report.fiscalYear, 'info');
        return;
    }

    var modeLabel = report.mode === 'over_month'
        ? 'รายการที่ชำระล่วงหน้าเกินเดือนที่รับชำระ (รวมภายในปีงบประมาณเดียวกันและข้ามปีงบประมาณ)'
        : 'รายการที่รับชำระในปีงบประมาณ ' + report.fiscalYear + ' ที่มีการชำระล่วงหน้าเกินปีงบประมาณ (ปีงบประมาณ ' + (parseInt(report.fiscalYear, 10) + 1) + ' เป็นต้นไป)';
    var mooLabel = report.moo ? (' | หมู่ที่ ' + report.moo) : ' | ทุกหมู่บ้าน';
    var groupLabel = report.groupBy === 'receipt' ? 'แยกตามใบเสร็จ' : 'สรุปรายบุคคล (ทะเบียนรายชื่อ)';

    var fyBreakdownText = Object.keys(report.byTargetFY).sort().map(function(fy) {
        var b = report.byTargetFY[fy];
        return 'ปีงบประมาณ ' + fy + ': ' + b.payers + ' ราย / ' + b.months + ' เดือน (' + fmtMoneyPDF(b.amount) + ' บาท)';
    }).join(' &nbsp;|&nbsp; ');

    var rowsHtml = '';
    report.rows.forEach(function(r, idx) {
        rowsHtml += '<tr>' +
            '<td class="text-center">' + (idx + 1) + '</td>' +
            '<td class="text-center">' + r.houseNo + '</td>' +
            '<td class="text-center">' + r.moo + '</td>' +
            '<td>' + r.customerName + '</td>' +
            '<td class="text-center" style="font-size:11px;">' + r.dateThaiText + '</td>' +
            '<td style="font-size:11px;">' + r.receiptNoText + '</td>' +
            '<td style="font-size:12px;">' + r.advanceMonthsPlain + '</td>' +
            '<td class="text-center fw-bold">' + r.advanceMonthCount + '</td>' +
            '<td class="text-right fw-bold" style="color:#059669;">' + fmtMoneyPDF(r.advanceAmount) + '</td>' +
            '</tr>';
    });

    rowsHtml += '<tr class="summary-row">' +
        '<td colspan="7" class="text-center fw-bold">รวมทั้งสิ้น (' + report.uniquePayerCount + ' ราย / ' + report.receiptCount + ' ใบเสร็จ)</td>' +
        '<td class="text-center fw-bold">' + fmtMoneyPDF(report.totalAdvanceMonths) + '</td>' +
        '<td class="text-right fw-bold" style="color:#059669;">' + fmtMoneyPDF(report.totalAdvanceAmount) + '</td>' +
        '</tr>';

    var todayThai = formatThaiDatePDF(new Date().toISOString().split('T')[0]);

    var html = '<!DOCTYPE html><html lang="th"><head><meta charset="UTF-8"><title>รายงานสรุปผู้ชำระค่าธรรมเนียมขยะล่วงหน้า ปีงบประมาณ ' + report.fiscalYear + '</title>' +
        getPrintStyles() +
        '<style>' +
        '.meta-box { background:#f8fafc; border:1px solid #cbd5e1; border-radius:6px; padding:10px 14px; margin:10px 0 14px; display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px; font-size:12.5px; }' +
        '.meta-box .k { color:#475569; } .meta-box .v { font-weight:700; color:#0f172a; }' +
        '.sign-grid { display:grid; grid-template-columns:1fr 1fr; gap:40px; margin-top:32px; page-break-inside:avoid; }' +
        '.sign-box { text-align:center; font-size:13px; line-height:1.8; }' +
        '</style></head><body>' +
        '<div class="report-header">' +
        '<h1>ทะเบียนสรุปรายการผู้ชำระค่าธรรมเนียมขยะมูลฝอยล่วงหน้า</h1>' +
        '<p><strong>' + orgName + '</strong></p>' +
        '<p>ปีงบประมาณที่รับชำระ พ.ศ. ' + report.fiscalYear + ' (' + report.startDateThai + ' – ' + report.endDateThai + ')' + mooLabel + ' | รูปแบบ: ' + groupLabel + '</p>' +
        '<p style="font-size:12px;color:#334155;">' + modeLabel + '</p>' +
        '<p class="total-highlight">ผู้ชำระล่วงหน้า ' + fmtMoneyPDF(report.uniquePayerCount) + ' ราย (' + fmtMoneyPDF(report.receiptCount) + ' ใบเสร็จ) &nbsp;|&nbsp; รวม ' + fmtMoneyPDF(report.totalAdvanceMonths) + ' เดือน &nbsp;|&nbsp; ยอดเงินชำระล่วงหน้ารวม ' + fmtMoneyPDF(report.totalAdvanceAmount) + ' บาท</p>' +
        '</div>' +
        (fyBreakdownText ? '<div class="meta-box"><div><span class="k">สรุปแยกตามปีงบประมาณล่วงหน้า: </span><span class="v">' + fyBreakdownText + '</span></div><div><span class="k">พิมพ์เมื่อ: </span><span class="v">' + todayThai + '</span></div></div>' : '') +
        '<div class="print-actions">' +
        '<button class="btn-close-win" onclick="window.close()">ปิดหน้านี้</button>' +
        '<button class="btn-print" onclick="window.print()">พิมพ์ / บันทึกเป็น PDF</button>' +
        '</div>' +
        '<table>' +
        '<thead><tr>' +
        '<th style="width:45px;">ลำดับ</th>' +
        '<th style="width:75px;">บ้านเลขที่</th>' +
        '<th style="width:50px;">หมู่ที่</th>' +
        '<th style="width:170px;">ชื่อ-สกุล ผู้ชำระ</th>' +
        '<th style="width:95px;">วันที่รับชำระ</th>' +
        '<th style="width:125px;">เลขที่ใบเสร็จ</th>' +
        '<th>เดือนที่ชำระล่วงหน้า</th>' +
        '<th style="width:75px;">จำนวน<br>(เดือน)</th>' +
        '<th style="width:105px;">ยอดชำระล่วงหน้า<br>(บาท)</th>' +
        '</tr></thead>' +
        '<tbody>' + rowsHtml + '</tbody>' +
        '</table>' +
        '<div class="sign-grid">' +
        '<div class="sign-box">ลงชื่อ .................................................................... ผู้จัดทำรายงาน<br>( .................................................................... )<br>ตำแหน่ง ....................................................................</div>' +
        '<div class="sign-box">ลงชื่อ .................................................................... ผู้ตรวจสอบ<br>( .................................................................... )<br>ตำแหน่ง ....................................................................</div>' +
        '</div>' +
        '<div class="report-footer">เอกสารนี้สร้างโดยระบบ GOOD GOV &mdash; ' + orgName + '</div>' +
        '</body></html>';

    var w = window.open('', '_blank', 'width=1100,height=750');
    if (!w) {
        Swal.fire('กรุณาอนุญาต Pop-up', 'เบราว์เซอร์บล็อกหน้าต่างพิมพ์ กรุณาอนุญาต Pop-up แล้วลองใหม่อีกครั้ง', 'warning');
        return;
    }
    w.document.write(html);
    w.document.close();
    w.onload = function() {
        setTimeout(function() { w.print(); }, 600);
    };
}

// ============================================
// SMART EXPORT — detect active tab
// ============================================
function exportCurrentTabPDF() {
    var allTab = document.querySelector('#tabAll');
    var dailyTab = document.querySelector('#tabDaily');
    var monthlyTab = document.querySelector('#tabMonthly');
    var advanceTab = document.querySelector('#tabAdvance');

    if (advanceTab && advanceTab.classList.contains('active')) {
        exportAdvancePDF();
    } else if (allTab && allTab.classList.contains('active')) {
        exportAllPDF();
    } else if (dailyTab && dailyTab.classList.contains('active')) {
        exportDailyPDF();
    } else if (monthlyTab && monthlyTab.classList.contains('active')) {
        exportMonthlyPDF();
    } else {
        Swal.fire({
            title: 'เลือกรายงานที่ต้องการ',
            icon: 'question',
            showCancelButton: true,
            showDenyButton: true,
            confirmButtonText: 'รายงานทั้งหมด',
            denyButtonText: 'รายงานรายเดือน',
            cancelButtonText: 'ยกเลิก',
            confirmButtonColor: '#1a56db',
            denyButtonColor: '#059669'
        }).then(function(result) {
            if (result.isConfirmed) exportAllPDF();
            else if (result.isDenied) exportMonthlyPDF();
        });
    }
}
