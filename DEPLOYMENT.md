# Geiren Consultoria - Deployment Guide

## 🚀 Quick Deployment

### **Prerequisites**
- Node.js installed on your machine
- Vercel account (free at vercel.com)
- Git repository (recommended)

### **One-Click Deployment**
```bash
# Install Vercel CLI (if not already installed)
npm install -g vercel

# Deploy from project root
vercel --prod
```

### **Automated Deployment**
```bash
# Make deploy script executable
chmod +x deploy.sh

# Run deployment
./deploy.sh
```

## 📁 Project Structure for Deployment

```
Geiren Consultoria/
├── deploy.sh             # Deployment script
├── README.md             # Documentation
├── index.html             # Main page
├── about.html             # About page
├── services.html          # Services page
├── destinations.html      # Destinations page
├── apply.html             # Application page
├── contact.html           # Contact page
├── assets/                # Static assets
│   ├── css/
│   │   └── styles.css
│   └── js/
│       └── main.js
```

## 🌍 Deployment Process

### **Step 1: Install Vercel CLI**
```bash
npm install -g vercel
```

### **Step 2: Login to Vercel**
```bash
vercel login
```

### **Step 3: Deploy Website**
```bash
# From project root directory
vercel --prod
```

### **Step 4: Configure Domain (Optional)**
```bash
# Add custom domain
vercel --prod --domain yourdomain.com
```

## 📱 Deployment Features

### **Automatic Optimizations**
- **Minification**: CSS and JS automatically compressed
- **Image Optimization**: WebP conversion and resizing
- **Caching**: Intelligent cache invalidation
- **HTTPS**: Automatic SSL certificate
- **CDN**: Global edge network

### **Environment Variables**
```bash
# Set environment variables if needed
vercel env add VARIABLE_NAME=value
```

### **Preview Deployments**
```bash
# Deploy preview for testing
vercel
```

## 🔍 Troubleshooting

### **Common Issues**

#### **Build Errors**
- **Problem**: No build step specified
- **Solution**: Static site requires no build command
- **Fix**: No special Vercel config is required for this project

#### **Missing Files**
- **Problem**: 404 errors for missing assets
- **Solution**: Ensure `assets/` is committed to GitHub next to your HTML files
- **Fix**: Keep paths relative like `assets/css/styles.css` (avoid `/assets/...` on GitHub Pages project sites)

#### **Cache Issues**
- **Problem**: Old content still showing
- **Solution**: Clear browser cache or purge CDN
- **Fix**: Vercel automatically handles cache invalidation

#### **Domain Issues**
- **Problem**: Custom domain not working
- **Solution**: DNS configuration
- **Fix**: Follow Vercel domain setup guide

### **Performance Tips**
- **Images**: Use WebP format and proper sizing
- **CSS**: Minify and combine files
- **JavaScript**: Remove unused code and dependencies
- **Fonts**: Use modern formats (WOFF2)

## 📊 Monitoring

### **Vercel Analytics**
- **Dashboard**: Real-time performance metrics
- **Visitors**: Traffic and geographic data
- **Speed**: Core Web Vitals monitoring
- **Errors**: 404 and server error tracking

### **Recommended Tools**
- **Lighthouse**: Performance auditing
- **WebPageTest**: Cross-browser compatibility
- **GTmetrix**: Speed optimization analysis
- **Screaming Frog**: SEO and accessibility testing

## 🔄 Continuous Deployment

### **Git Integration**
```bash
# Connect to Git repository
vercel link

# Deploy on git push
vercel --prod
```

### **GitHub Actions** (Optional)
```yaml
# .github/workflows/deploy.yml
name: Deploy to Vercel
on: [push]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          working-directory: ./
```

## 🎯 Best Practices

### **Before Deployment**
- **Test Locally**: Verify all pages work correctly
- **Check Links**: Ensure no broken internal links
- **Optimize Images**: Compress and resize appropriately
- **Validate HTML**: Check for syntax errors

### **After Deployment**
- **Test Live Site**: Verify deployment success
- **Check Mobile**: Test responsive design
- **Monitor Performance**: Use Vercel analytics
- **Update DNS**: If using custom domain

### **Security Considerations**
- **HTTPS**: Automatic with Vercel
- **Headers**: Security headers configured
- **Access Control**: Restrict sensitive files if needed
- **Updates**: Keep dependencies updated

---

## 🚀 Ready to Deploy

Your Geiren Consultoria website is ready for Vercel deployment with:

✅ **Simple File Structure**: HTML files in root + `assets/` folder
✅ **No Build Step**: Static site (HTML/CSS/JS)
✅ **Fast Deploys**: Vercel serves static assets from the repo
✅ **Deployment Script**: Automated deployment process
✅ **Documentation**: Complete deployment guide

**Deploy now with**: `./deploy.sh` or `vercel --prod`
