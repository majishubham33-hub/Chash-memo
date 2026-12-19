
(function () {
  const UPI_ID = "ranjitmaji133-2@okaxis";
  const PAYEE = "Maa Manasa Engineering Works";

  function addPayButton() {
    const area = document.getElementById("pvb");
    if (!area || document.getElementById("directPayBtn")) return;

    const btn = document.createElement("button");
    btn.id = "directPayBtn";
    btn.className = "b bg";
    btn.type = "button";
    btn.textContent = "Pay Now";

    btn.onclick = function () {
      const bill = document.querySelector("#pvbox .tot");
      if (!bill) return alert("Bill not found");

      const amounts = bill.innerText.match(/₹\s*[\d,]+(?:\.\d{1,2})?/g);
      if (!amounts || !amounts.length) {
        return alert("Balance amount not found");
      }

      const amount = Number(
        amounts[amounts.length - 1].replace(/[₹,\s]/g, "")
      );

      if (!amount || amount <= 0) {
        return alert("No balance due");
      }

      const billText = document.querySelector("#pvbox .meta");
      const billNo = billText
        ? (billText.innerText.match(/MM-\d{6}-\d+/) || [""])[0]
        : "";

      const params = new URLSearchParams({
        pa: UPI_ID,
        pn: PAYEE,
        am: amount.toFixed(2),
        cu: "INR",
        tn: "Bill " + billNo
      });

      window.location.href = "upi://pay?" + params.toString();
    };

    area.insertBefore(btn, area.children[2] || null);
  }

  document.addEventListener("DOMContentLoaded", addPayButton);
})();
