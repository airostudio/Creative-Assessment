# ✦ CreativeSpark Assessment

A beautifully designed, world-class creative assessment tool inspired by leading platforms like **Ipsos Creative|Spark**, **Kahoot!**, and **CCL's Benchmarks for Executives**.

![Creative Assessment](https://img.shields.io/badge/Assessment-Creative%20Spark-ff6b6b?style=for-the-badge)
![Stripe](https://img.shields.io/badge/Payments-Stripe-635BFF?style=for-the-badge)
![Node.js](https://img.shields.io/badge/Backend-Node.js-339933?style=for-the-badge)

## 🎨 Features

- **Rich, Colorful UI** - Eye-catching gradients, animations, and modern design
- **15 Creative Questions** - Variety of question types including:
  - Visual pattern recognition
  - Multiple choice with graphics
  - Image-based selections
  - Slider assessments
  - Creative text inputs
- **5 Creative Dimensions Measured**:
  - 🎨 Visual Creativity
  - 💡 Ideation
  - 🧩 Problem Solving
  - 🔄 Flexibility
  - 🚀 Innovation
- **Stripe Integration** - Secure $2.99 one-time payment
- **Email Results** - Detailed results sent to user's email
- **Upsell System** - 20 additional assessments available

## 📸 Screenshots

### Welcome Screen
Vibrant landing page with pricing and features.

### Assessment Questions
Interactive questions with beautiful graphics.

### Results Dashboard
Animated score display with detailed breakdowns.

## 🚀 Quick Start

### Option 1: Static Demo (No Server Required)

Simply open `index.html` in your browser to see the demo with simulated payments.

```bash
# Using Python's built-in server
python -m http.server 8000

# Or with Node's serve package
npx serve .
```

### Option 2: Full Production Setup

1. **Clone and Install**
```bash
git clone <repository-url>
cd creative-assessment
npm install
```

2. **Configure Environment**
```bash
cp .env.example .env
# Edit .env with your Stripe and email credentials
```

3. **Start the Server**
```bash
npm start
# Or for development with auto-reload:
npm run dev
```

4. **Open in Browser**
```
http://localhost:3000
```

## 🔧 Configuration

### Stripe Setup

1. Create a [Stripe account](https://stripe.com)
2. Get your API keys from the [Dashboard](https://dashboard.stripe.com/apikeys)
3. Add keys to `.env`:
```env
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
```

4. For production, update `index.html` with your live publishable key:
```javascript
appState.stripe = Stripe('pk_live_your_key_here');
```

### Email Configuration

For Gmail:
1. Enable 2-factor authentication
2. Create an [App Password](https://support.google.com/accounts/answer/185833)
3. Add to `.env`:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

## 📁 Project Structure

```
creative-assessment/
├── index.html          # Main application page
├── styles.css          # All CSS styles with animations
├── questions.js        # Question database (15 questions)
├── app.js              # Frontend application logic
├── server.js           # Node.js backend (Stripe & Email)
├── package.json        # Dependencies and scripts
├── .env.example        # Environment variables template
└── README.md           # This file
```

## 🎯 Assessment Scoring

The assessment measures creativity across 5 dimensions:

| Dimension | Weight | What it Measures |
|-----------|--------|------------------|
| Visual Creativity | 20% | Pattern recognition, aesthetic sense |
| Ideation | 25% | Idea generation, divergent thinking |
| Problem Solving | 20% | Creative solutions, analytical skills |
| Flexibility | 15% | Adaptability, openness to change |
| Innovation | 20% | Novel thinking, risk-taking |

### Score Categories

| Score Range | Category |
|-------------|----------|
| 90-100 | 🌟 Creative Genius |
| 80-89 | 🎨 Highly Creative |
| 70-79 | 💡 Creative Thinker |
| 60-69 | ✨ Developing Creator |
| 50-59 | 🌱 Emerging Creative |
| 0-49 | 🔮 Creative Explorer |

## 💳 Pricing

- **Regular Price**: ~~$9.99~~
- **Discounted Price**: **$2.99** (70% off!)
- One-time payment per assessment
- Results emailed instantly

## 🛒 Additional Assessments (Upsell)

20 additional tests available:
- IQ Assessment
- Leadership Style
- Emotional Intelligence
- Career Aptitude
- Communication Style
- And 15 more...

## 🔒 Security

- All payments processed securely via Stripe
- No card data touches your server
- SSL/TLS encryption required for production
- GDPR-compliant data handling

## 🌐 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

MIT License - feel free to use and modify for your projects.

## 🤝 Support

For questions or issues, please open a GitHub issue or contact support@creativespark.com

---

<p align="center">
  Built with ❤️ for creative minds everywhere
</p>
