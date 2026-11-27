# 🎬 SceneIt — Movie Review API

REST API sederhana untuk mengelola katalog film dan ulasan pribadi. SceneIt memungkinkan pengguna menyimpan informasi film, memberikan rating, menulis ulasan, mengatur watchlist, serta mencari dan memfilter film melalui endpoint API.

Project ini dibuat sebagai Mini Project **Study Club Backend Basic** dengan menggunakan Node.js, Express.js, dan MongoDB.

LINK Canva PPT: https://canva.link/spr2r90mfseh49b
LINK Gdrive PPT: https://drive.google.com/drive/folders/1Ch7LDkrcCxIUiz2QcYR0CcUyYZok7Mvh?usp=sharing
---

## Deskripsi Project

SceneIt merupakan REST API yang dirancang untuk mengelola data film beserta ulasan pengguna. API ini mendukung operasi CRUD (Create, Read, Update, Delete), pencarian film berdasarkan judul, serta filtering berdasarkan status tontonan dan genre.

Seluruh data disimpan secara permanen di MongoDB, sehingga data tidak hilang ketika server dimatikan.

---

## Fitur

- **Create Movie Review** — Menambahkan film beserta rating dan ulasan.
- **Get All Reviews** — Menampilkan seluruh data film.
- **Get Review by ID** — Mengambil detail film berdasarkan ID.
- **Update Review** — Memperbarui informasi film atau ulasan.
- **Delete Review** — Menghapus data film.
- **Search by Title** — Mencari film berdasarkan judul.
- **Filter by Status** — Memfilter film berdasarkan status `watched` atau `watchlist`.
- **Filter by Genre** — Memfilter film berdasarkan genre.
- **Search & Filter** — Menggabungkan pencarian dan filter melalui query parameter.

---

## Teknologi yang Digunakan

| Teknologi | Kegunaan |
|---|---|
| Node.js | Runtime JavaScript |
| Express.js | Framework untuk membangun REST API |
| MongoDB | Database penyimpanan data film |
| Mongoose | ODM untuk mengelola MongoDB |
| Postman | Pengujian endpoint API |
| Git & GitHub | Version control dan penyimpanan repository |

---

## 📂 Struktur Project

```text
BE_TSCVtechfinal/
├── config/
│   └── db.js
├── controllers/
│   └── reviewController.js
├── models/
│   └── Review.js
├── routes/
│   └── reviewRoutes.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

### Penjelasan Folder

| Folder/File | Fungsi |
|---|---|
| `config/` | Konfigurasi koneksi database |
| `controllers/` | Mengelola logic setiap request API |
| `models/` | Mendefinisikan struktur data film |
| `routes/` | Mendefinisikan endpoint API |
| `server.js` | Entry point aplikasi |
| `.env` | Menyimpan konfigurasi environment |
| `.gitignore` | Menentukan file yang tidak disertakan ke Git |

---

## Instalasi dan Setup

### 1. Clone Repository

```bash
git clone https://github.com/valentine-int/VTECHBE
```

### 2. Masuk ke Folder Project

```bash
cd VTECHBE
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Konfigurasi Environment Variable

Buat file `.env` di root project.

```env
PORT=8000
MONGODB_URI=your_mongodb_connection_string
```

Ganti `your_mongodb_connection_string` dengan MongoDB connection string milikmu.

**Jangan mengunggah file `.env` ke GitHub karena berisi informasi sensitif.**

### 5. Jalankan Server

Mode development:

```bash
npm run dev
```

Mode biasa:

```bash
npm start
```

Jika server berhasil dijalankan, terminal akan menampilkan pesan seperti:

```text
SceneIt API running on port 8000
MongoDB connected successfully
```

---

## API Endpoints

Base URL:

```text
http://localhost:8000
```

### 1. Get All Reviews

Menampilkan seluruh data film yang tersimpan.

```http
GET /api/reviews
```

### 2. Get Review by ID

Menampilkan detail film berdasarkan ID.

```http
GET /api/reviews/:id
```

### 3. Create Review

Menambahkan film baru beserta ulasannya.

```http
POST /api/reviews
```

Contoh request body:

```json
{
  "title": "Interstellar",
  "releaseYear": 2014,
  "genre": ["Sci-Fi", "Drama", "Adventure"],
  "rating": 9,
  "review": "A masterpiece with an incredible story.",
  "status": "watched",
  "posterPath": ""
}
```

### 4. Update Review

Memperbarui data film berdasarkan ID.

```http
PUT /api/reviews/:id
```

### 5. Delete Review

Menghapus data film berdasarkan ID.

```http
DELETE /api/reviews/:id
```

---

## Search dan Filtering

SceneIt mendukung pencarian dan filtering menggunakan query parameter.

### Search Berdasarkan Judul

```http
GET /api/reviews?search=Interstellar
```

### Filter Berdasarkan Status

Film yang sudah ditonton:

```http
GET /api/reviews?status=watched
```

Film yang masuk watchlist:

```http
GET /api/reviews?status=watchlist
```

### Filter Berdasarkan Genre

```http
GET /api/reviews?genre=Action
```

### Kombinasi Search dan Filter

```http
GET /api/reviews?search=Batman&genre=Action
```

Query parameter dapat digunakan untuk mencari dan mempersempit hasil data film.

---

## Struktur Data Movie Review

| Field | Tipe Data | Keterangan |
|---|---|---|
| `title` | String | Judul film |
| `releaseYear` | Number | Tahun rilis film |
| `genre` | Array of String | Genre film |
| `rating` | Number | Rating film, 0–10 |
| `review` | String | Ulasan film |
| `status` | String | Status `watched` atau `watchlist` |
| `posterPath` | String | Path atau URL poster film |

Setiap dokumen juga memiliki field otomatis dari MongoDB/Mongoose:

- `_id` — ID unik dokumen.
- `createdAt` — Waktu data dibuat.
- `updatedAt` — Waktu data terakhir diperbarui.

---

## API Testing

Pengujian endpoint dilakukan menggunakan Postman.

Pengujian mencakup:

- Create movie review.
- Get all movie reviews.
- Get movie review by ID.
- Update movie review.
- Delete movie review.
- Search berdasarkan judul.
- Filter berdasarkan status.
- Filter berdasarkan genre.
- Kombinasi search dan filter.
- Pengujian validasi input dan error handling.

---

## Arsitektur

Project menggunakan pendekatan modular dengan pemisahan tanggung jawab:

- **Routes** — Mengatur endpoint dan menghubungkan request dengan controller.
- **Controllers** — Mengelola proses request, response, dan operasi data.
- **Models** — Mendefinisikan schema dan berinteraksi dengan MongoDB.
- **Config** — Mengatur koneksi database.
- **Server** — Menginisialisasi Express, middleware, routes, dan server.

---

## Identitas

**Nama:** Feby Valentine Samosir
**NIM:** 2510511099

Project: Study Club Backend Basic  
Project Name: SceneIt — Movie Review API

