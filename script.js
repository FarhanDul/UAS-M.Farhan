function showPage(pageId) {
  const sections = document.querySelectorAll("main section");
  const buttons = document.querySelectorAll("nav button");

  sections.forEach(section => section.classList.remove("active"));
  buttons.forEach(btn => btn.classList.remove("active"));

  document.getElementById(pageId).classList.add("active");

  const activeButton = Array.from(buttons).find(btn =>
    btn.textContent.toLowerCase().includes(pageId)
  );

  if (activeButton) activeButton.classList.add("active");
}

const nisabEmas = 85; // gram
const haulMin = 1;   // tahun

document.getElementById('aktifEmas').addEventListener('change', function () {
  const inputEmas = document.getElementById('jumlahEmas');

  if (this.checked) {
    inputEmas.disabled = false;
    if (inputEmas.value === '0') inputEmas.value = '';
  } else {
    inputEmas.value = 0;
    inputEmas.disabled = true;
  }
});

function hitungZakat() {
  const jumlahEmas = parseFloat(document.getElementById('jumlahEmas').value) || 0;
  const lamaKepemilikan = parseFloat(document.getElementById('lamaKepemilikan').value) || 0;

  const wajibZakat = (jumlahEmas >= nisabEmas) && (lamaKepemilikan >= haulMin);

  const hasilZakatElement = document.getElementById('hasilZakat');
  const hukumLogikaElement = document.getElementById('hukumLogika');
  const argumenLogisElement = document.getElementById('argumenLogis');

  hasilZakatElement.textContent = wajibZakat
    ? "Wajib Zakat"
    : "Tidak Wajib Zakat";

  hukumLogikaElement.innerHTML = `
    Hukum logika pada perhitungan zakat di atas yaitu 
    <b>Konjungsi (AND)</b>.<br>
    Status <b>Wajib Zakat</b> bernilai <b>Benar</b> 
    jika dan hanya jika <b>semua syarat terpenuhi</b>.
  `;

  if (wajibZakat) {
    argumenLogisElement.textContent = `
      Saat ini Anda diwajibkan mengeluarkan zakat karena
      memiliki ${jumlahEmas} gram emas selama ${lamaKepemilikan} tahun.
    `;
  } else {
    let alasan = [];

    if (jumlahEmas < nisabEmas) {
      alasan.push(`jumlah emas (${jumlahEmas} gram) belum mencapai nisab (${nisabEmas} gram)`);
    }
    if (lamaKepemilikan < haulMin) {
      alasan.push(`lama kepemilikan (${lamaKepemilikan} tahun) belum mencapai haul (${haulMin} tahun)`);
    }

    argumenLogisElement.textContent = `
      Saat ini Anda belum diwajibkan mengeluarkan zakat karena ${alasan.join(' dan ')}.
    `;
  }
}

document.addEventListener('DOMContentLoaded', hitungZakat);
