# ========= STAGE 1: BUILD REACT APP =========
FROM node:20-alpine AS builder

WORKDIR /app

# Paket listesini kopyala ve kur
COPY package.json package-lock.json* ./
RUN npm install

# Tüm React kodlarını kopyala ve build al (Vite "dist" klasörüne çıkartır)
COPY . .
RUN npm run build

# ========= STAGE 2: SERVE WITH NGINX =========
FROM nginx:alpine

# Nginx varsayılan HTML dosyalarını temizleme
RUN rm -rf /usr/share/nginx/html/*

# Kendi hazırladığımız özel Yönlendirme (Routing) Nginx conf dosyasını aktar
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Builder aşamasındaki Vite'in çıkardığı (dist) klasörünü Nginx'e kopyala
COPY --from=builder /app/dist /usr/share/nginx/html

# Docker imajından dışarı açılacak port
EXPOSE 80

# Nginx daemon olarak değil, arka planda süreklilik arz edecek biçimde çalışsın
CMD ["nginx", "-g", "daemon off;"]
