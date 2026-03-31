let stockData = [];
let editIndex = -1;

function addFruit(event) {
  event.preventDefault();

  // Mengambil nilai dari input
  let name = document.getElementById("name").value;
  let startDate = document.getElementById("start-date").value;
  let endDate = document.getElementById("end-date").value;
  let qty = document.getElementById("qty").value;
  let desc = document.getElementById("desc").value;
  let imageInput = document.getElementById("image").files;

  // Logika Gambar
  let imageUrl = "";
  if (imageInput.length > 0) {
    imageUrl = URL.createObjectURL(imageInput[0]);
  } else if (editIndex !== -1) {
    imageUrl = stockData[editIndex].image;
  } else {
    alert("Silakan pilih foto buah terlebih dahulu!");
    return;
  }

  // Menghitung Selisih Hari (Durasi Segar)
  let start = new Date(startDate);
  let end = new Date(endDate);
  let diff = Math.floor((end - start) / (1000 * 60 * 60 * 24));

  // Membungkus data ke dalam Object
  let fruit = {
    name,
    qty,
    duration: diff > 0 ? diff + " hari" : "Expired/Hari ini",
    startDate,
    endDate,
    desc,
    image: imageUrl,
    categories: {
      local: document.getElementById("local").checked,
      import: document.getElementById("import").checked,
      organic: document.getElementById("organic").checked,
      promo: document.getElementById("promo").checked,
    },
  };

  // Logika Simpan: Apakah Tambah Baru atau Edit?
  if (editIndex === -1) {
    stockData.push(fruit);
  } else {
    stockData[editIndex] = fruit;
    editIndex = -1; // Reset index edit
    document.getElementById("btn-main").innerText = "SUBMIT KE GUDANG";
    document
      .getElementById("btn-main")
      .classList.replace("btn-warning", "btn-dark");
  }

  event.target.reset(); // Kosongkan form setelah submit
  renderStock();
}

function renderStock() {
  let container = document.getElementById("contents");
  let countLabel = document.getElementById("stock-count");

  container.innerHTML = "";
  countLabel.innerText = `${stockData.length} Item`; // Update jumlah total

  stockData.forEach((data, index) => {
    // Logika Badge Kategori
    let catHtml = "";
    if (data.categories.local)
      catHtml += '<span class="badge bg-success me-1">Lokal</span>';
    if (data.categories.import)
      catHtml += '<span class="badge bg-primary me-1">Import</span>';
    if (data.categories.organic)
      catHtml += '<span class="badge bg-dark me-1">Organik</span>';
    if (data.categories.promo)
      catHtml += '<span class="badge bg-danger me-1">Diskon</span>';

    container.innerHTML += `
        <div class="col-md-4">
            <div class="card h-100 shadow-sm border-0 card-fruit p-3 bg-white">
                <img src="${data.image}" class="card-img-top mb-3 rounded" style="height:200px; object-fit:cover;">
                <div class="card-body p-0">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                        <h5 class="fw-bold mb-0 text-uppercase">${data.name}</h5>
                        <span class="badge bg-secondary">Stok: ${data.qty}</span>
                    </div>
                    <p class="text-muted small mb-2"><i class="fa-solid fa-clock"></i> Masa Segar: ${data.duration}</p>
                    <p class="card-text text-secondary mb-3 small" style="min-height: 40px;">${data.desc}</p>
                    <div class="mb-4">${catHtml}</div>
                    <div class="d-flex gap-2">
                        <button onclick="editFruit(${index})" class="btn btn-warning w-100 btn-sm fw-bold">EDIT</button>
                        <button onclick="deleteFruit(${index})" class="btn btn-danger w-100 btn-sm fw-bold text-white">HAPUS</button>
                    </div>
                </div>
            </div>
        </div>`;
  });
}

function deleteFruit(index) {
  if (confirm("Hapus item ini dari gudang?")) {
    stockData.splice(index, 1);
    renderStock();
  }
}

function editFruit(index) {
  editIndex = index;
  let data = stockData[index];

  // Mengisi kembali form dengan data yang dipilih
  document.getElementById("name").value = data.name;
  document.getElementById("qty").value = data.qty;
  document.getElementById("start-date").value = data.startDate;
  document.getElementById("end-date").value = data.endDate;
  document.getElementById("desc").value = data.desc;

  document.getElementById("local").checked = data.categories.local;
  document.getElementById("import").checked = data.categories.import;
  document.getElementById("organic").checked = data.categories.organic;
  document.getElementById("promo").checked = data.categories.promo;

  // Mengubah tampilan tombol utama
  let btnSubmit = document.getElementById("btn-main");
  btnSubmit.innerText = "SIMPAN PERUBAHAN";
  btnSubmit.classList.replace("btn-dark", "btn-warning");

  // Scroll otomatis ke atas (form)
  window.scrollTo({ top: 0, behavior: "smooth" });
}
