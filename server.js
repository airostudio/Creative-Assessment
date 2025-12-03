/**
 * Creative Spark Assessment - Backend Server
 * Handles Stripe payments and email delivery
 */

const express = require('express');
const stripe = require('stripe');
const nodemailer = require('nodemailer');
const path = require('path');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize Stripe with secret key
const stripeClient = stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_your_test_key_here');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Email transporter configuration
const emailTransporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: process.env.SMTP_PORT || 587,
    secure: false,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
});

// Routes

// Serve main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Create payment intent
app.post('/api/create-payment-intent', async (req, res) => {
    try {
        const { email, name } = req.body;

        // Create customer
        const customer = await stripeClient.customers.create({
            email: email,
            name: name
        });

        // Create payment intent
        const paymentIntent = await stripeClient.paymentIntents.create({
            amount: 299, // $2.99 in cents
            currency: 'usd',
            customer: customer.id,
            metadata: {
                product: 'Creative Spark Assessment',
                email: email
            },
            automatic_payment_methods: {
                enabled: true
            }
        });

        res.json({
            clientSecret: paymentIntent.client_secret,
            customerId: customer.id
        });
    } catch (error) {
        console.error('Payment intent error:', error);
        res.status(500).json({ error: error.message });
    }
});

// Confirm payment and send results
app.post('/api/confirm-payment', async (req, res) => {
    try {
        const { paymentIntentId, results, user } = req.body;

        // Verify payment
        const paymentIntent = await stripeClient.paymentIntents.retrieve(paymentIntentId);

        if (paymentIntent.status !== 'succeeded') {
            return res.status(400).json({ error: 'Payment not completed' });
        }

        // Send results email
        await sendResultsEmail(user, results);

        res.json({ success: true, message: 'Results sent successfully' });
    } catch (error) {
        console.error('Confirm payment error:', error);
        res.status(500).json({ error: error.message });
    }
});

// Send results email
async function sendResultsEmail(user, results) {
    const emailHtml = generateResultsEmailHTML(user, results);

    const mailOptions = {
        from: `"CreativeSpark Assessment" <${process.env.SMTP_USER || 'noreply@creativespark.com'}>`,
        to: user.email,
        subject: '🎨 Your Creative Assessment Results Are Here!',
        html: emailHtml
    };

    // Only send if SMTP is configured
    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
        await emailTransporter.sendMail(mailOptions);
        console.log('Results email sent to:', user.email);
    } else {
        console.log('Email simulation - Results would be sent to:', user.email);
        console.log('Results:', results);
    }
}

// Generate results email HTML
function generateResultsEmailHTML(user, results) {
    const categoryLabels = {
        visual: '🎨 Visual Creativity',
        ideation: '💡 Ideation',
        problem: '🧩 Problem Solving',
        flex: '🔄 Flexibility',
        innovation: '🚀 Innovation'
    };

    const categoryBars = Object.keys(results.scores).map(category => `
        <tr>
            <td style="padding: 10px 0; color: #4b5563;">${categoryLabels[category] || category}</td>
            <td style="padding: 10px 0;">
                <div style="background: #e5e7eb; border-radius: 10px; height: 20px; overflow: hidden;">
                    <div style="background: linear-gradient(135deg, #fa709a, #fee140); height: 100%; width: ${results.scores[category]}%; border-radius: 10px;"></div>
                </div>
            </td>
            <td style="padding: 10px 0; text-align: right; font-weight: 600; color: #667eea;">${results.scores[category]}%</td>
        </tr>
    `).join('');

    return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin: 0; padding: 0; background-color: #f3f4f6; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
        <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
            <!-- Header -->
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 20px 20px 0 0; padding: 40px 30px; text-align: center;">
                <div style="font-size: 48px; margin-bottom: 10px;">✦</div>
                <h1 style="color: white; margin: 0; font-size: 28px;">Creative<span style="background: linear-gradient(135deg, #fa709a, #fee140); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">Spark</span></h1>
                <p style="color: rgba(255,255,255,0.8); margin: 10px 0 0 0;">Assessment Results</p>
            </div>

            <!-- Content -->
            <div style="background: white; padding: 40px 30px; border-radius: 0 0 20px 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.1);">
                <p style="color: #4b5563; font-size: 16px; margin: 0 0 20px 0;">
                    Hi ${user.firstName},
                </p>
                <p style="color: #4b5563; font-size: 16px; margin: 0 0 30px 0;">
                    Thank you for completing the Creative Spark Assessment! Here are your detailed results:
                </p>

                <!-- Score Circle -->
                <div style="text-align: center; margin-bottom: 40px;">
                    <div style="display: inline-block; width: 150px; height: 150px; border-radius: 50%; background: linear-gradient(135deg, #fa709a, #fee140); padding: 8px;">
                        <div style="width: 100%; height: 100%; border-radius: 50%; background: white; display: flex; flex-direction: column; justify-content: center; align-items: center;">
                            <span style="font-size: 48px; font-weight: 800; background: linear-gradient(135deg, #fa709a, #fee140); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">${results.totalScore}</span>
                            <span style="color: #9ca3af; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;">CQ Score</span>
                        </div>
                    </div>
                    <p style="color: #667eea; font-size: 20px; font-weight: 600; margin: 20px 0 0 0;">${getScoreCategory(results.totalScore)}</p>
                </div>

                <!-- Category Breakdown -->
                <h2 style="color: #1f2937; font-size: 18px; margin: 0 0 20px 0;">Your Creative Profile</h2>
                <table style="width: 100%; border-collapse: collapse;">
                    ${categoryBars}
                </table>

                <!-- Insights -->
                <div style="background: linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(240, 147, 251, 0.1)); border-radius: 15px; padding: 25px; margin-top: 30px;">
                    <h3 style="color: #667eea; margin: 0 0 15px 0;">💡 Key Insights</h3>
                    <ul style="color: #4b5563; margin: 0; padding-left: 20px; line-height: 1.8;">
                        ${generateInsights(results.scores)}
                    </ul>
                </div>

                <!-- CTA -->
                <div style="text-align: center; margin-top: 40px; padding-top: 30px; border-top: 1px solid #e5e7eb;">
                    <p style="color: #4b5563; margin: 0 0 20px 0;">Discover more about yourself with our other assessments:</p>
                    <a href="#" style="display: inline-block; background: linear-gradient(135deg, #fa709a, #fee140); color: #1f2937; text-decoration: none; padding: 15px 30px; border-radius: 10px; font-weight: 600;">View All 20 Assessments</a>
                </div>
            </div>

            <!-- Footer -->
            <div style="text-align: center; padding: 30px; color: #9ca3af; font-size: 12px;">
                <p style="margin: 0 0 10px 0;">© 2024 CreativeSpark Assessment. All rights reserved.</p>
                <p style="margin: 0;">
                    <a href="#" style="color: #9ca3af;">Privacy Policy</a> •
                    <a href="#" style="color: #9ca3af;">Terms of Service</a> •
                    <a href="#" style="color: #9ca3af;">Unsubscribe</a>
                </p>
            </div>
        </div>
    </body>
    </html>
    `;
}

function getScoreCategory(score) {
    if (score >= 90) return '🌟 Creative Genius';
    if (score >= 80) return '🎨 Highly Creative';
    if (score >= 70) return '💡 Creative Thinker';
    if (score >= 60) return '✨ Developing Creator';
    if (score >= 50) return '🌱 Emerging Creative';
    return '🔮 Creative Explorer';
}

function generateInsights(scores) {
    const insights = [];

    // Find highest and lowest categories
    const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    const highest = sorted[0];
    const lowest = sorted[sorted.length - 1];

    const labels = {
        visual: 'Visual Creativity',
        ideation: 'Ideation',
        problem: 'Problem Solving',
        flex: 'Flexibility',
        innovation: 'Innovation'
    };

    insights.push(`<li>Your strongest area is <strong>${labels[highest[0]]}</strong> at ${highest[1]}%</li>`);
    insights.push(`<li>Consider developing your <strong>${labels[lowest[0]]}</strong> skills for a more balanced creative profile</li>`);

    if (scores.ideation > 70) {
        insights.push(`<li>You excel at generating new ideas - perfect for brainstorming sessions!</li>`);
    }

    if (scores.problem > 70) {
        insights.push(`<li>Your problem-solving abilities are above average - you tackle challenges effectively</li>`);
    }

    if (scores.flex > 70) {
        insights.push(`<li>Your flexibility allows you to adapt quickly to changing situations</li>`);
    }

    return insights.join('');
}

// Webhook for Stripe events (optional)
app.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
    const sig = req.headers['stripe-signature'];
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

    let event;

    try {
        event = stripeClient.webhooks.constructEvent(req.body, sig, webhookSecret);
    } catch (err) {
        console.error('Webhook signature verification failed:', err.message);
        return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    // Handle the event
    switch (event.type) {
        case 'payment_intent.succeeded':
            console.log('Payment succeeded:', event.data.object.id);
            break;
        case 'payment_intent.payment_failed':
            console.log('Payment failed:', event.data.object.id);
            break;
        default:
            console.log(`Unhandled event type: ${event.type}`);
    }

    res.json({ received: true });
});

// Start server
app.listen(PORT, () => {
    console.log(`
    ╔═══════════════════════════════════════════════════════════╗
    ║                                                           ║
    ║   ✦ CreativeSpark Assessment Server                       ║
    ║                                                           ║
    ║   Server running at: http://localhost:${PORT}               ║
    ║                                                           ║
    ║   Open your browser and visit the URL above to start!     ║
    ║                                                           ║
    ╚═══════════════════════════════════════════════════════════╝
    `);
});

module.exports = app;
