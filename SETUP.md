# 🚀 Launch Your Digital Cleanse Landing Page

## 📧 **Email Collection Setup**

### **Option 1: Formspree (Recommended - Free & Easy)**

1. **Sign up at [formspree.io](https://formspree.io)**
2. **Create a new form called "Digital Cleanse Beta"**
3. **Get your form ID** (looks like: `xrgjqkqw`)
4. **Replace in `index.html`:**
   ```html
   action="https://formspree.io/f/YOUR_FORM_ID"
   ```
   Replace `YOUR_FORM_ID` with your actual form ID

**Benefits:**
- ✅ Free for up to 50 submissions/month
- ✅ No backend needed
- ✅ Emails sent directly to your inbox
- ✅ Spam protection
- ✅ CSV export available

### **Option 2: Netlify Forms (Free)**

1. **Deploy to Netlify** (see hosting section below)
2. **Add `netlify` attribute to form:**
   ```html
   <form netlify name="beta-signups">
   ```
3. **View submissions in Netlify dashboard**

### **Option 3: Google Sheets (Free)**

1. **Create Google Sheet**
2. **Use Google Apps Script** to receive form data
3. **More complex setup but completely free**

## 🌐 **Hosting Options**

### **Option 1: Netlify (Recommended - Free)**

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/emaildex-landing.git
   git push -u origin main
   ```

2. **Deploy on Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Connect your GitHub repo
   - Deploy automatically

### **Option 2: Vercel (Free)**

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

### **Option 3: GitHub Pages (Free)**

1. **Push to GitHub**
2. **Enable GitHub Pages** in repo settings
3. **Your site will be at:** `https://YOUR_USERNAME.github.io/REPO_NAME`

## 🔧 **Setup Steps**

### **1. Set up Formspree:**
1. Go to [formspree.io](https://formspree.io)
2. Sign up with your email
3. Create a new form called "EmailDex Beta"
4. Copy your form ID
5. Replace `YOUR_FORM_ID` in `index.html`

### **2. Deploy to Netlify:**
1. Create GitHub account if you don't have one
2. Create new repository called `emaildex-landing`
3. Upload your files to GitHub
4. Go to [netlify.com](https://netlify.com)
5. Click "New site from Git"
6. Connect your GitHub repo
7. Deploy!

### **3. Custom Domain (Optional):**
- Buy domain (e.g., `emaildex.com`)
- Point DNS to Netlify
- Your site will be live at your custom domain

## 📊 **Viewing Submissions**

### **Formspree:**
- Log into your Formspree dashboard
- View all submissions
- Export as CSV
- Set up email notifications

### **Netlify:**
- Go to your site dashboard
- Click "Forms" tab
- View and export submissions

## 🎯 **Next Steps After Launch**

1. **Test the form** - Submit a test email
2. **Set up email notifications** - Get notified of new signups
3. **Add analytics** - Google Analytics or Plausible
4. **A/B test** - Try different headlines/CTAs
5. **Share your landing page** - Social media, communities, etc.

## 🔒 **Security & Privacy**

- Formspree includes spam protection
- Consider adding reCAPTCHA for high traffic
- Add privacy policy page
- Ensure GDPR compliance if targeting EU users

---

**Your landing page will be live and collecting emails! 🎉**
