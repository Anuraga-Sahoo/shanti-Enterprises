
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Resend Credentials
const RESEND_API_KEY = 're_PqKg3HLi_Eri8Nzc9bo1CVXcDwVUUXGSw';
const BUSINESS_EMAIL = 'shantienterprises.0205@gmail.com';

// ==========================================
// EMAIL SERVICE (Real-time Order Notification)
// ==========================================
app.post('/api/send-order', async (req, res) => {
  const order = req.body;
  
  // HTML Template for Invoice/Order Summary
  const htmlContent = `
    <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; border-radius: 12px; overflow: hidden; background-color: #ffffff;">
      
      <!-- Header -->
      <div style="background: linear-gradient(135deg, #7c3aed 0%, #db2777 100%); padding: 30px; color: white; text-align: center;">
        <h1 style="margin: 0; font-size: 28px; font-weight: 700; letter-spacing: 1px;">SHANTI ENTERPRISES</h1>
        <p style="margin: 5px 0 0; opacity: 0.9; font-size: 14px;">Order Confirmation & Invoice Summary</p>
      </div>
      
      <!-- Body -->
      <div style="padding: 30px;">
        <p style="color: #333; font-size: 16px;">Dear <strong>${order.customerName}</strong>,</p>
        <p style="color: #555; line-height: 1.5;">Thank you for your purchase! We have received your order details in our system. Below is your real-time invoice summary.</p>
        
        <!-- Order Table -->
        <table style="width: 100%; border-collapse: collapse; margin: 25px 0; font-size: 14px;">
          <tr style="background-color: #f3f4f6;">
            <td style="padding: 12px; border-bottom: 2px solid #e5e7eb; color: #555;"><strong>Order ID</strong></td>
            <td style="padding: 12px; border-bottom: 2px solid #e5e7eb; text-align: right; color: #111; font-family: monospace;">${order.orderId}</td>
          </tr>
          <tr>
            <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; color: #555;"><strong>Date</strong></td>
            <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: right; color: #111;">${order.timestamp}</td>
          </tr>
           <tr>
            <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; color: #555;"><strong>Product</strong></td>
            <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: right; color: #111;">${order.productName}</td>
          </tr>
           <tr>
            <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; color: #555;"><strong>Brand</strong></td>
            <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: right; color: #111;">${order.brandName}</td>
          </tr>
          <tr>
            <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; color: #555;"><strong>Category</strong></td>
            <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: right; color: #111;">${order.category || '-'}</td>
          </tr>
           <tr>
            <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; color: #555;"><strong>Quantity</strong></td>
            <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: right; color: #111;">${order.quantity}</td>
          </tr>
           <tr>
            <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; color: #555;"><strong>Payment Status</strong></td>
            <td style="padding: 12px; border-bottom: 1px solid #e5e7eb; text-align: right; color: ${order.paymentStatus === 'Paid' ? '#22c55e' : '#eab308'}; font-weight: bold;">${order.paymentStatus.toUpperCase()}</td>
          </tr>
        </table>

        <!-- Address Info -->
        <div style="background-color: #f9fafb; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
          <p style="margin: 0 0 5px; font-size: 12px; text-transform: uppercase; color: #888; font-weight: bold;">Delivery Address</p>
          <p style="margin: 0; font-size: 14px; color: #333;">${order.address}</p>
          <p style="margin: 5px 0 0; font-size: 14px; color: #333;">${order.contactNumber}</p>
        </div>

        <div style="text-align: center; margin-top: 30px; border-top: 1px solid #eee; pt-4">
           <p style="margin: 0; font-size: 14px; color: #db2777; font-weight: bold;">Total Value: Market Price</p>
        </div>
      </div>
      
      <!-- Footer -->
      <div style="background-color: #f9fafb; padding: 20px; text-align: center; font-size: 12px; color: #6b7280; border-top: 1px solid #e0e0e0;">
        <p style="margin: 0 0 5px;"><strong>Shanti Enterprises</strong></p>
        <p style="margin: 0;">Plot No-24/1739, PJ College Road, Kesura, Bhubaneshwar, Odisha – 752101</p>
        <p style="margin: 5px 0 0;">Contact: 9853035781 | Email: shantienterprises.0205@gmail.com</p>
        <p style="margin: 15px 0 0; font-size: 10px; color: #9ca3af;">This is an automated system generated email.</p>
      </div>
    </div>
  `;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${RESEND_API_KEY}`
      },
      body: JSON.stringify({
        from: 'Shanti Enterprises <onboarding@resend.dev>',
        to: [order.email, BUSINESS_EMAIL], // Send to both User and Business
        subject: `Order Confirmation: #${order.orderId}`,
        html: htmlContent
      })
    });
    const data = await response.json();
    res.json({ success: true, data });
  } catch (error) {
    console.error("Email Error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`
  🚀 Backend Server Ready on Port ${PORT}
  ---------------------------------
  Integrations Active:
  - Resend (Email Service: User & Business)
  ---------------------------------
  `);
});
