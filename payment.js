
(function () {
  const UPI_ID = "ranjitmaji133-2@okaxis";
  const PAYEE = "Maa Manasa Engineering Works";

  window.openDirectPay = function (amount, billNo) {
    amount = Number(amount);

    if (!Number.isFinite(amount) || amount <= 0) {
      alert("Invalid payment amount");
      return;
    }

    const params = new URLSearchParams({
      pa: UPI_ID,
      pn: PAYEE,
      am: amount.toFixed(2),
      cu: "INR",
      tn: "Bill " + (billNo || "")
    });

    window.location.href = "upi://pay?" + params.toString();
  };
})();
