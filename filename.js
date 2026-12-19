
/* Maa Manasa Cash Memo - PDF Filename & Folder Download */

(function () {
  const FOLDER_NAME = "Maa Manasa Bills";
  let billsFolder = null;

  // Generate PDF filename
  window.fname = function (bill) {
    const customer = (bill?.name || "Customer")
      .replace(/[\\/:*?"<>|]/g, "")
      .trim();

    const date = bill?.date || new Date().toISOString().slice(0, 10);
    const billNo = (bill?.no || "000").replace(/[\\/:*?"<>|]/g, "");

    return `${customer}-${date}-${billNo}.pdf`;
  };

  // Select or create the bills folder
  async function getBillsFolder() {
    if (!("showDirectoryPicker" in window)) {
      throw new Error("Folder access is not supported in this browser.");
    }

    if (billsFolder) return billsFolder;

    const root = await window.showDirectoryPicker({
      mode: "readwrite"
    });

    billsFolder = await root.getDirectoryHandle(FOLDER_NAME, {
      create: true
    });

    return billsFolder;
  }

  // Save PDF into selected folder
  window.saveBillToFolder = async function (pdfBlob, filename) {
    const folder = await getBillsFolder();

    const fileHandle = await folder.getFileHandle(filename, {
      create: true
    });

    const writable = await fileHandle.createWritable();
    await writable.write(pdfBlob);
    await writable.close();

    return true;
  };

  // Download all saved bills
  window.downloadAllBillsToFolder = async function () {
    try {
      if (typeof bills === "undefined" || !Array.isArray(bills)) {
        alert("Saved bills could not be found.");
        return;
      }

      const folder = await getBillsFolder();

      for (const bill of bills) {
        if (!bill) continue;

        const pdfBlob = await mkPdf(bill);
        const filename = window.fname(bill);

        const fileHandle = await folder.getFileHandle(filename, {
          create: true
        });

        const writable = await fileHandle.createWritable();
        await writable.write(pdfBlob);
        await writable.close();
      }

      alert("All bills saved successfully!");
    } catch (error) {
      if (error.name !== "AbortError") {
        alert("Folder download failed: " + error.message);
      }
    }
  };
})();
