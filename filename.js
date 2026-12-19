
/* Maa Manasa Engineering Works - PDF Filename Helper */

(function () {
  'use strict';

  function cleanPart(value, fallback) {
    const cleaned = String(value == null ? '' : value)
      .normalize('NFC')
      .trim()
      .replace(/[^\p{L}\p{M}\p{N}]+/gu, '-')
      .replace(/^-+|-+$/g, '');

    return cleaned || fallback;
  }

  window.fname = function (bill) {
    bill = bill || {};

    const customer = cleanPart(bill.name, 'Customer');

    const rawDate = String(bill.date || '');
    const match = rawDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);

    const date = match
      ? `${match[3]}-${match[2]}-${match[1]}`
      : cleanPart(rawDate, 'No-Date');

    const billNo = String(bill.no || '');
    const serial = cleanPart(
      billNo.split('-').pop(),
      '000'
    );

    return `${customer}-${date}-${serial}.pdf`;
  };
})();
