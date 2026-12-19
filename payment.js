
(function () {
  const UPI_ID = "ranjitmaji133-2@okaxis";
  const PAYEE = "Maa Manasa Engineering Works";

  function addPayButton(bill) {
    const preview = document.getElementById("pv");
    if (!preview || !bill) return;

    let btn = document.getElementById("directPayBtn");

    if (!btn) {
      btn = document.createElement("button");
      btn.id = "directPayBtn";
      btn.type = "button";
      btn.textContent = "Pay Now";
      btn.style.cssText =
        "background:#087f5b;color:white;border:0;border-radius:8px;padding:12px 20px;font-weight:bold;margin:8px;";

      const paidBtn = document.getElementById("wPaid");
      if (paidBtn && paidBtn.parentNode) {
        paidBtn.parentNode.insertBefore(btn, paidBtn.nextSibling);
      } else {
        preview.appendChild(btn);
      }
    }

    btn.onclick = function () {
      const amount = Number(window.due(bill));

      if (!Number.isFinite(amount) || amount <= 0) {
        alert("No balance due.");
        return;
      }

      const params = new URLSearchParams({
        pa: UPI_ID,
        pn: PAYEE,
        am: amount.toFixed(2),
        cu: "INR",
        tn: "Bill " + (bill.no || "")
      });

      window.location.href = "upi://pay?" + params.toString();
    };
  }

  document.addEventListener("DOMContentLoaded", function () {
    const originalOpenPv = window.openPv;

    if (typeof originalOpenPv !== "function") {
      console.error("openPv function not found");
      return;
    }

    window.openPv = function (bill) {
      originalOpenPv(bill);
      addPayButton(bill);
    };
  });
})();
