const collectionContainer = document.getElementById("main-content-container")
const buku = [
  {
    id: 1,
    judul: "Atomic Habits",
    penulis: "James Clear",
    status: "selesai",
    rating: 5,
    halaman: 352,
    cover: "cover/atomic-habits.jpg",
    catatan: "Sistem lebih penting dari tujuan."
  },
  {
    id: 2,
    judul: "Animal Farm",
    penulis: "George Orwell",
    status: "wishlist",
    rating: null,
    halaman: 144,
    cover: "cover/animal-farm.jpg",
    catatan: ""
  }
];

function onDisplay(buku) {
    for(let i = 0; i < buku.length; i++) {
        const cardBook = document.createElement("div");
        cardBook.className = "card-book";

        collectionContainer.appendChild(cardBook);

        const cardWrap = document.createElement("div");
        cardWrap.className = "card-wrap";

        const bookTitle = document.createElement("h2");
        bookTitle.className = "book-title";
        const author = document.createElement("p");
        author.className = "author";
        const rating = document.createElement("p");
        rating.className = "book-rating"
        const status = document.createElement("p");
        status.className = "status-badge"
        const notes = document.createElement("p");
        const sinopsis = document.createElement("p");
        const totalPage = document.createElement("p");
        totalPage.className = "total-page";
        const coverImg = document.createElement("img");
        coverImg.className = "cover-img";

        cardWrap.append(bookTitle, author, rating);
        cardBook.append(coverImg, cardWrap, status);

        coverImg.src = buku[i].cover;
        bookTitle.textContent = buku[i].judul;
        author.textContent = buku[i].penulis;
        
        if (buku[i].rating == null) {
          rating.textContent = "☆☆☆☆☆";
        }
        else {
          rating.textContent = "★".repeat(buku[i].rating) + "☆".repeat(5 - buku[i].rating);
        };

        const collectionStatus = buku[i].status;

        if(collectionStatus.toLowerCase() === "selesai") {
          status.className = "done-badge";
          status.textContent = "Selesai";
        }
        else if(collectionStatus.toLowerCase() === "wishlist") {
          status.className = "wishlist-badge";
          status.textContent = "Whislist";
        }
        else if(collectionStatus.toLowerCase() === "onProgress") {
          status.className = "on-progress-badge";
          status.textContent = "Sedang Dibaca"
        }
    }
}







onDisplay(buku);