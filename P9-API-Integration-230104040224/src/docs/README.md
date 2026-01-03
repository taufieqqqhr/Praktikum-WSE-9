Praktikum 9 – Web Service Engineering (WSE)
API Integration: REST Countries & OpenWeatherMap

Project ini merupakan hasil pengerjaan Praktikum 9 Web Service Engineering, yang bertujuan untuk mengintegrasikan API eksternal menggunakan Node.js dan Express.js, serta mendokumentasikan API menggunakan Swagger UI.

Identitas Mahasiswa

Nama : Taufiq Huslianur Rahman

NIM : 230104040224

Mata Kuliah : Web Service Engineering

Praktikum : Praktikum 9

Tujuan Praktikum

Mengintegrasikan API eksternal (REST Countries & OpenWeatherMap)

Menerapkan RESTful API menggunakan Express.js

Menggunakan environment variable untuk keamanan API key

Menerapkan logging dan caching

Menyediakan dokumentasi API menggunakan Swagger UI

Teknologi yang Digunakan

Node.js

Express.js

Axios

dotenv

morgan

node-cache

swagger-ui-express

Struktur Folder
P9-API-Integration-230104040224
├── node_modules
├── src
│   ├── controllers
│   ├── services
│   ├── routes
│   ├── middleware
│   ├── utils
│   └── docs
├── .env
├── package.json
├── server.js
└── README.md

Instalasi dan Menjalankan Project
Install Dependency
npm install

Konfigurasi Environment Variable

Buat file .env dengan isi:

OPENWEATHER_API_KEY=YOUR_API_KEY

Menjalankan Server
npm start


Server akan berjalan pada:

http://localhost:3001

Daftar Endpoint API
Countries API

GET /api/countries
Mendapatkan seluruh data negara

GET /api/countries/region/{region}
Mendapatkan data negara berdasarkan region

GET /api/countries/name/{name}
Mendapatkan data negara berdasarkan nama

Weather API

GET /api/weather?city={city}
Mendapatkan data cuaca berdasarkan nama kota

Dokumentasi API (Swagger)

Dokumentasi API tersedia melalui Swagger UI pada:

http://localhost:3001/docs

Pengujian

Pengujian endpoint dilakukan menggunakan browser dan Postman.
Seluruh endpoint telah diuji dan berjalan sesuai dengan spesifikasi praktikum.

Catatan

API Key OpenWeatherMap disimpan menggunakan environment variable

Swagger UI digunakan sebagai dokumentasi API

Logging request menggunakan morgan

Caching diterapkan untuk meningkatkan performa request API eksternal

Kesimpulan

Project API Integrasi ini telah memenuhi seluruh kebutuhan Praktikum 9 Web Service Engineering dan siap untuk dikumpulkan.

© 2026 – Praktikum Web Service Engineering