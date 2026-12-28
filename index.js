const collectionContainer = document.getElementById("main-content-container");
const allTab = document.querySelectorAll(".progress-togle");
const totalDone = document.getElementById("total-done");
const totalInRead = document.getElementById("total-in-read");
const bookTotal = document.getElementById("book-total");


/*Some variables writen using words both Indonesian and English,
as my English language is not good enough.*/
const buku = [
  {
    id: 1,
    judul: "Atomic Habits",
    penulis: "James Clear",
    status: "selesai",
    rating: 5,
    halaman: 352,
    cover: "cover/atomic-habits.jpg",
    catatan: "Mulai sesuatu dari hal kecil, jangan nunggu sempurna"
  },
  {
    id: 2,
    judul: "Animal Farm",
    penulis: "George Orwell",
    status: "wishlist",
    rating: null,
    halaman: 144,
    cover: "cover/animal-farm.jpg",
    catatan: "Belum dibeli"
  },
  {
    id: 3,
    judul: "Deep Work",
    penulis: "Cal Newport",
    status: "sedang di-baca",
    rating: 4,
    halaman: null,
    cover: "cover/deep-work.jpg",
    catatan: ""
  },
  {
    id: 4,
    judul: "The Psychology of Money",
    penulis: "Morgan Housel",
    status: "selesai",
    rating: 5,
    halaman: null,
    cover: "cover/pschology-money.jpg",
    catatan: ""
  },
  {
    id: 5,
    judul: "Seni untuk Bersikap Bodo Amat",
    penulis: "Mark Manson",
    status: "selesai",
    rating: 5,
    halaman: null,
    cover: "cover/notgivingfuck.jpg",
    catatan: ""
  },
  {
    id: 6,
    judul: "Man's Search for Meaning",
    penulis: "Viktor E. Frankl",
    status: "sedang di-baca",
    rating: null,
    halaman: null,
    cover: "cover/mans-search-for-mean.jpg",
    catatan: "Belum selesai"
  },
  {
    id: 7,
    judul: "The Alchemist",
    penulis: "Paulo Coelho",
    status: "selesai",
    rating: 5,
    halaman: null,
    cover: "cover/The Alchemist.jpg",
    catatan: ""
  },
  {
    id: 8,
    judul: "The Old Man and the Sea",
    penulis: "Ernest Hemingway",
    status: "selesai",
    rating: 4,
    halaman: null,
    cover: "cover/oldman.jpg",
    catatan: ""
  },
  {
    id: 9,
    judul: "The Almanack of Naval Ravikant",
    penulis: "Eric Jorgenson",
    status: "selesai",
    rating: 4,
    halaman: null,
    cover: "cover/navalravikant.jpg",
    catatan: ""
  },
  {
    id: 10,
    judul: "Meditations",
    penulis: "Marcus Aurelius",
    status: "wishlist",
    rating: null,
    halaman: null,
    cover: "cover/Meditations.jpg",
    catatan: "Belum dibeli"
  },
  {
    id: 11,
    judul: "Sapiens",
    penulis: "Yuval Noah Harari",
    status: "wishlist",
    rating: null,
    halaman: null,
    cover: "cover/sapiens.jpg",
    catatan: "Belum dibeli"
  }
];

//searching filter
const filterBar = document.getElementById("filter-bar");

function filterBook(bookfilter) {
  const kata = bookfilter.trim().toLowerCase();
  const result = [];
  for (let i = 0; i < buku.length; i++) {
    if (buku[i].judul.trim().toLowerCase().includes(kata) || buku[i].penulis.trim().toLowerCase().includes(kata)) {
      result.push(buku[i]);
    }
  }
  onDisplay(result, kata);
}

filterBar.addEventListener("input", function (e) {
  filterBook(e.target.value);
});

////

function highlightText(element, teks, kata) {
  element.innerHTML = "";

  if (!kata) {
    element.textContent = teks;
    return;
  }

  const posisi = teks.toLowerCase().indexOf(kata);

  if (posisi === -1) {
    element.textContent = teks;
    return;
  }

  const sebelum = document.createTextNode(teks.slice(0, posisi));
  const cocok = document.createElement("mark");
  cocok.textContent = teks.slice(posisi, posisi + kata.length);
  const sesudah = document.createTextNode(teks.slice(posisi + kata.length));

  element.append(sebelum, cocok, sesudah);
}

////

//show object to HTML element
function onDisplay(daftar, kata) {
  collectionContainer.innerHTML = "";

  if (daftar.length === 0) {
    const pesan = document.createElement("p");
    pesan.className = "pesan-kosong";
    pesan.textContent = "";
    const textSpan = document.createElement("span");
    textSpan.className = "notFoundMark";
    textSpan.textContent = kata;
    pesan.append("Kata ", textSpan, " tidak ditemukan, coba cari yang lain!");
    const restrictedElement = document.createElement("span");
    restrictedElement.className = "restricted-word";
    pesan.appendChild(restrictedElement);
    const restrictedWord = ["kontol", "babi", "memek", "tolol", "anjing", "bangsat"];

const keyword = textSpan.textContent.toLowerCase();

if (restrictedWord.some(word => keyword.includes(word))) {
  restrictedElement.textContent = "RAIMU KAYAK";
}
    collectionContainer.appendChild(pesan);
    return;
  }

  for (let i = 0; i < daftar.length; i++) {
    const cardBook = document.createElement("div");
    cardBook.className = "card-book";

    const cardWrap = document.createElement("div");
    cardWrap.className = "card-wrap";

    const bookTitle = document.createElement("h2");
    bookTitle.className = "book-title";
    const author = document.createElement("p");
    author.className = "author";
    const rating = document.createElement("p");
    rating.className = "book-rating";
    const status = document.createElement("p");
    status.className = "status-badge";
    const notes = document.createElement("p");
    const coverImg = document.createElement("img");
    coverImg.className = "cover-img";

    cardWrap.append(bookTitle, author, rating, notes);
    cardBook.append(coverImg, cardWrap, status);
    collectionContainer.appendChild(cardBook);

    coverImg.src = daftar[i].cover;
    coverImg.alt = daftar[i].judul;


    highlightText(bookTitle, daftar[i].judul, kata);
    highlightText(author, daftar[i].penulis, kata);

    notes.textContent = daftar[i].catatan;

    if (daftar[i].rating == null) {
      rating.textContent = "☆☆☆☆☆";
    } else {
      rating.textContent = "★".repeat(daftar[i].rating) + "☆".repeat(5 - daftar[i].rating);
    }

    const collectionStatus = daftar[i].status.toLowerCase();

    if (collectionStatus === "selesai") {
      status.classList.add("done-badge");
      status.textContent = "Selesai";
    } else if (collectionStatus === "wishlist") {
      status.classList.add("wishlist-badge");
      status.textContent = "Wishlist";
    } else if (collectionStatus === "sedang di-baca") {
      status.classList.add("on-progress-badge");
      status.textContent = "Sedang Di-baca";
    }
  }
}

//tab function
function saringStatus(statusDipilih) {
  const hasil = [];
  for (let i = 0; i < buku.length; i++) {
    if (statusDipilih === "Semua" || buku[i].status.toLowerCase() === statusDipilih.toLowerCase()) {
      hasil.push(buku[i]);
    }
  }
  onDisplay(hasil);
}

for (let i = 0; i < allTab.length; i++) {
  allTab[i].addEventListener("click", function (e) {
    saringStatus(e.target.textContent.trim());
  });
}

//calculate book that's has been completed
const completedBook = buku.filter(b => b.status.toLowerCase() === "selesai");
const completedBookTotal = completedBook.length;
totalDone.textContent = completedBookTotal;

//calculate book that's not done
const onReadBook = buku.filter(b => b.status.toLowerCase() === "sedang di-baca");
const onReadBookTotal = onReadBook.length;
totalInRead.textContent = onReadBookTotal;

//calculate total book in array
const totalBook = buku.length;
bookTotal.textContent = totalBook;


onDisplay(buku);

//quote
const quotes = [
  { teks: "Carilah kekayaan, bukan uang atau status. Kekayaan adalah aset yang menghasilkan selagi kamu tidur.", sumber: "The Almanack of Naval Ravikant" },
  { teks: "Manusia tidak dibuat untuk kalah. Manusia bisa dihancurkan, tapi tidak bisa dikalahkan.", sumber: "The Old Man and the Sea" },
  { teks: "Kamu tidak naik ke level tujuanmu. Kamu jatuh ke level sistemmu.", sumber: "Atomic Habits" },
  { teks: "Melakukan sesuatu dengan baik lebih sulit daripada mengatakannya dengan baik.", sumber: "The Psychology of Money" },
  { teks: "Keinginan akan pengalaman yang lebih positif adalah pengalaman yang negatif.", sumber: "Seni untuk Bersikap Bodo Amat" },
  { teks: "Saat kamu benar-benar menginginkan sesuatu, seluruh alam semesta berkonspirasi membantumu.", sumber: "The Alchemist" },
  { teks: "Kita takut kehilangan apa yang kita miliki, entah itu nyawa kita atau harta dan milik kita. Tapi ketakutan itu menguap saat kita paham bahwa kisah hidup kita dan sejarah dunia ditulis oleh tangan yang sama.", sumber: "The Alchemist"},
  { teks: "Tidak ada yang bisa menghancurkan baja, kecuali karatnya sendiri dan begitu pula manusia", sumber: "Source: trust me bro"},
  { teks: "Jika terkadang kamu merasa bodoh, jelek, tidak berguna dan sampah, maka perasaanmu benar", sumber: "Hamba allah"},
];

let indeksQuote = 0;
const elemenQuote = document.getElementById("quote-text");
const elemenSumber = document.getElementById("quote-source");

function tampilkanQuote() {
  elemenQuote.textContent = quotes[indeksQuote].teks;
  elemenSumber.textContent = quotes[indeksQuote].sumber;
}

function gantiQuote() {
  elemenQuote.style.opacity = 0;
  setTimeout(function () {
    indeksQuote = (indeksQuote + 1) % quotes.length;
    tampilkanQuote();
    elemenQuote.style.opacity = 1;
  }, 600);
}

tampilkanQuote();
setInterval(gantiQuote, 8000);