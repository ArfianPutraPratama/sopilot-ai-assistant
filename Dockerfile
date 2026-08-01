# Menggunakan base image Nginx Alpine yang ringan (~10MB)
FROM nginx:alpine

# Menyalin seluruh file statis (HTML, CSS, JS, README) ke direktori root Nginx
COPY . /usr/share/nginx/html/

# Mengekspos port default 80 web server di dalam container
EXPOSE 80

# Menjalankan Nginx di foreground
CMD ["nginx", "-g", "daemon off;"]
