# backend/Dockerfile

# Gunakan image resmi Bun sebagai dasar
FROM oven/bun:1.0

# Tetapkan direktori kerja di dalam container
WORKDIR /usr/src/app

# Salin file package.json dan bun.lockb
COPY package.json bun.lockb ./

# Install dependensi proyek
# --frozen-lockfile memastikan versi yang sama persis seperti di lokal terinstall
RUN bun install --frozen-lockfile

# Salin sisa kode proyek ke dalam container
COPY . .

# Beri tahu Docker bahwa container akan mendengarkan di port 3000
EXPOSE 3000

# Perintah untuk menjalankan aplikasi saat container dimulai
CMD ["bun", "run", "src/index.ts"]