# 🚀 Panduan Deployment SIMS

## Prerequisites

- Ubuntu 22.04 LTS atau lebih baru
- Node.js 20+ (gunakan NVM)
- MongoDB 7.0+
- Nginx
- SSL Certificate (Let's Encrypt)
- PM2 (process manager)

## Langkah 1: Setup Server

### 1.1 Update System
```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y curl wget git build-essential
```

### 1.2 Install Node.js
```bash
# Install NVM
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
source ~/.bashrc

# Install Node.js
nvm install 20
nvm use 20
node --version
```

### 1.3 Install MongoDB
```bash
curl -fsSL https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list
sudo apt update
sudo apt install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod
```

### 1.4 Install Nginx
```bash
sudo apt install -y nginx
sudo systemctl start nginx
sudo systemctl enable nginx
```

### 1.5 Install PM2
```bash
npm install -g pm2
pm2 startup
pm2 save
```

## Langkah 2: Deploy Backend

```bash
# Clone repository
cd /opt
sudo git clone <repository-url> sims
cd sims/backend

# Setup environment
sudo cp .env.example .env
sudo nano .env

# Edit .env dengan production values:
# - NODE_ENV=production
# - MONGODB_URI=mongodb://localhost:27017/sims
# - JWT_SECRET=<generate-strong-key>
# - FRONTEND_URL=https://yourdomain.com

# Install dependencies
npm ci --production

# Build TypeScript
npm run build

# Start dengan PM2
pm2 start "npm start" --name "sims-backend"
pm2 save
```

## Langkah 3: Deploy Frontend

```bash
cd ../frontend

# Setup environment
sudo cp .env.example .env
sudo nano .env

# Edit .env:
# - VITE_API_URL=https://yourdomain.com/api

# Install dan build
npm ci
npm run build

# Serve dengan PM2 + serve
npm install -g serve
pm2 start "serve -s dist -l 3000" --name "sims-frontend"
pm2 save
```

## Langkah 4: Setup Nginx Reverse Proxy

```bash
# Buat config untuk backend
sudo nano /etc/nginx/sites-available/sims-api

# Paste content:
```
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Buat config untuk frontend
sudo nano /etc/nginx/sites-available/sims

# Paste content:
```
server {
    listen 80;
    server_name yourdomain.com;
    root /opt/sims/frontend/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Enable configs
sudo ln -s /etc/nginx/sites-available/sims-api /etc/nginx/sites-enabled/
sudo ln -s /etc/nginx/sites-available/sims /etc/nginx/sites-enabled/

# Remove default
sudo rm /etc/nginx/sites-enabled/default

# Test config
sudo nginx -t

# Restart nginx
sudo systemctl restart nginx
```

## Langkah 5: Setup SSL Certificate

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Get certificate
sudo certbot certonly --nginx -d yourdomain.com -d api.yourdomain.com

# Auto-renew
sudo certbot renew --dry-run
```

## Langkah 6: Update Nginx untuk HTTPS

```bash
# Edit config
sudo nano /etc/nginx/sites-available/sims

# Tambahkan redirect dari HTTP ke HTTPS:
```
server {
    listen 80;
    server_name yourdomain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com;
    root /opt/sims/frontend/dist;
    index index.html;

    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
    
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Restart nginx
sudo systemctl restart nginx
```

## Langkah 7: Setup Monitoring & Logs

```bash
# View PM2 logs
pm2 logs

# Setup log rotation
pm2 install pm2-logrotate

# View Nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

## Langkah 8: Backup Database

```bash
# Create backup script
sudo nano /usr/local/bin/backup-sims.sh

# Paste:
```
#!/bin/bash
BACKUP_DIR="/backup/sims"
DATE=$(date +%Y%m%d_%H%M%S)

mkdir -p $BACKUP_DIR
mongodump --out $BACKUP_DIR/backup_$DATE

# Upload to cloud storage (optional)
# aws s3 cp $BACKUP_DIR/backup_$DATE s3://your-bucket/
```

```bash
# Make executable
sudo chmod +x /usr/local/bin/backup-sims.sh

# Schedule with cron
sudo crontab -e

# Add line:
# 0 2 * * * /usr/local/bin/backup-sims.sh
```

## Troubleshooting

### Backend tidak connect ke database
```bash
# Check MongoDB status
sudo systemctl status mongod

# Check connection string di .env
sudo cat /opt/sims/backend/.env | grep MONGODB_URI

# Test connection
mongosh
```

### Frontend not loading
```bash
# Check PM2 process
pm2 status

# Check logs
pm2 logs sims-frontend

# Check Nginx
sudo nginx -t
sudo systemctl status nginx
```

### Certificate expired
```bash
sudo certbot renew
sudo systemctl restart nginx
```

## Performance Tips

1. **Enable gzip compression** di Nginx
2. **Setup Redis** untuk caching
3. **Monitor dengan New Relic atau Datadog**
4. **Setup CDN** untuk static files
5. **Database indexing** untuk queries cepat

## Checklist Deployment

- [ ] Server updated dan secured
- [ ] Node.js dan MongoDB terinstall
- [ ] Environment variables dikonfigurasi
- [ ] Backend built dan running
- [ ] Frontend built dan running
- [ ] Nginx configured
- [ ] SSL certificate installed
- [ ] Backup system setup
- [ ] Monitoring configured
- [ ] Domain pointing to server

---

Untuk support dan pertanyaan, hubungi: support@smane1.sch.id
