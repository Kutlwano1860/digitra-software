# Digitra Software — Website Project

A professional multi-page business website built with plain HTML, CSS, and JavaScript.
No frameworks. No dependencies. Just open `index.html` in a browser and it works.

---

## 📁 Project Structure

```
digitra-software/
│
├── index.html              ← Homepage
│
├── pages/
│   ├── services.html       ← Services page
│   ├── portfolio.html      ← Work / Portfolio page
│   ├── about.html          ← About Us page
│   ├── contact.html        ← Contact page (with form + FAQ)
│   ├── blog.html           ← Blog / Insights page
│   ├── careers.html        ← Careers / Join Our Team page
│   ├── privacy.html        ← Privacy Policy + Cookie Policy
│   └── terms.html          ← Terms of Service
│
├── css/
│   ├── style.css           ← Global shared styles (nav, footer, buttons, etc.)
│   └── home.css            ← Homepage-specific styles
│
├── js/
│   ├── components.js       ← Shared nav + footer (auto-injected into all pages)
│   ├── main.js             ← Global JavaScript (scroll reveal, form, animations)
│   └── home.js             ← Homepage-specific JavaScript
│
└── images/
    └── logo.png            ← Digitra Software logo (transparent background)
```

---

## 🚀 How to Run Locally

1. Download / unzip this folder
2. Double-click `index.html` — opens in your browser
3. All pages and links work without any server

---

## 🌐 How to Deploy (Netlify — Free)

1. Go to **netlify.com** and sign up free
2. Drag and drop the entire `digitra-software` folder into Netlify
3. Your site is live instantly at a `.netlify.app` URL
4. Add your custom domain `digitrasoftware.co.za` in Netlify settings

---

## ✏️ How to Update Content

### Change your email address
Search for `hello@digitrasoftware.co.za` in all files and replace with your email.

### Add your Calendly link
Search for `href="#"` near `Schedule via Calendly` in `contact.html` and replace `#`
with your Calendly URL (e.g. `https://calendly.com/yourname`).

### Connect your contact form (Formspree)
1. Sign up at formspree.io
2. Create a new form — they give you a URL like `https://formspree.io/f/xxxxxxx`
3. In `contact.html`, update `handleFormSubmit` in `main.js` to POST to that URL

### Add new blog posts
Open `pages/blog.html` and copy one of the `.blog-card` divs, update the content.

### Update client projects
Open `pages/portfolio.html` and edit the `.port-card` divs.

---

## 🎨 Brand Colours

| Name        | Value       |
|-------------|-------------|
| Navy (dark) | `#050d1a`   |
| Blue        | `#1a6fff`   |
| Blue Light  | `#5b9dff`   |
| Cyan        | `#00d4ff`   |
| White       | `#ffffff`   |
| Off-white   | `#f4f7fc`   |

---

## 📞 Contact

**Digitra Software**
📧 hello@digitrasoftware.co.za
🌐 digitrasoftware.co.za

---

*Built with HTML · CSS · JavaScript · C# / .NET*
