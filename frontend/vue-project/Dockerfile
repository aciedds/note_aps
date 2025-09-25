# frontend/frontend/Dockerfile

# --- Tahap 1: Build Aplikasi Vue ---
# Kita beri nama tahap ini "build"
FROM oven/bun:1.0 AS build

# Set direktori kerja
WORKDIR /usr/src/app

# Salin file dependensi
COPY package.json bun.lockb ./

# Install dependensi
RUN bun install --frozen-lockfile

# Salin sisa kode
COPY . .

# Jalankan perintah build untuk menghasilkan file statis
RUN bun run build


# --- Tahap 2: Sajikan Hasil Build dengan Nginx ---
# Gunakan image Nginx yang ringan untuk menyajikan file
FROM nginx:stable-alpine
COPY --from=build /usr/src/app/dist /usr/share/nginx/html
# Hapus konfigurasi default Nginx
RUN rm /etc/nginx/conf.d/default.conf
# Salin konfigurasi custom kita
COPY nginx/default.conf /etc/nginx/conf.d/
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]