# frontend/frontend/Dockerfile (Versi Baru yang Diperbaiki)

# --- Tahap 1: Build Aplikasi Vue dengan Node.js LTS ---
# Menggunakan image resmi Node.js versi 20 LTS yang ringan (Alpine)
FROM node:20-alpine AS build

# Menambahkan paket 'procps' agar perintah 'ps' tersedia
RUN apk add --no-cache procps

# Set direktori kerja
WORKDIR /usr/src/app

# Salin file package.json dan package-lock.json (jika ada)
# Ini akan memanfaatkan cache Docker secara efisien
COPY package*.json ./

# Install dependensi menggunakan npm (bukan bun)
RUN npm install

# Salin sisa kode proyek
COPY . .

# Jalankan perintah build menggunakan npm
RUN npm run build

# --- Tahap 2: Sajikan Hasil Build dengan Nginx (Tidak berubah) ---
FROM nginx:stable-alpine
COPY --from=build /usr/src/app/dist /usr/share/nginx/html
RUN rm /etc/nginx/conf.d/default.conf
COPY nginx/default.conf /etc/nginx/conf.d/
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]