import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendListingNotification(to: string, farmerName: string, cropName: string) {
  try {
    await resend.emails.send({
      from: "AgriConnect <onboarding@resend.dev>",
      to: [to],
      subject: "New Interest in your Harvest!",
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #f0f0f0; border-radius: 20px;">
          <h1 style="color: #15803d; font-size: 24px; font-weight: 800;">AgriConnect Marketplace</h1>
          <p style="font-size: 16px; color: #333;">Hello <strong>${farmerName}</strong>,</p>
          <p style="font-size: 16px; color: #333;">Great news! A buyer has just inquired about your <strong>${cropName}</strong> harvest in Punjab.</p>
          <div style="background-color: #f0fdf4; padding: 20px; border-radius: 15px; margin: 20px 0;">
            <p style="margin: 0; font-weight: bold; color: #166534;">📦 Next Steps:</p>
            <ul style="color: #166534; font-size: 14px;">
              <li>Log in to your Dashboard</li>
              <li>View the "Recent Inquiries" tab</li>
              <li>Negotiate and finalize the deal</li>
            </ul>
          </div>
          <p style="font-size: 14px; color: #999;">Best regards,<br/>The AgriConnect Growth Team</p>
        </div>
      `,
    });
    return { success: true };
  } catch (err) {
    console.error("Resend error:", err);
    return { success: false };
  }
}
