import { Resend } from "resend";
import { config } from "./config";

const resend = new Resend(config.resend.apiKey);

interface SendEmailOptions {
    to: string | string[];
    subject: string;
    html: string;
}

export async function sendEmail({ to, subject, html }: SendEmailOptions) {
    if (!config.resend.apiKey) {
        console.warn("⚠️ Resend API key not configured. Email not sent.");
        return { success: false, error: "Email not configured" };
    }

    try {
        const { data, error } = await resend.emails.send({
            from: `${config.resend.fromName} <${config.resend.fromEmail}>`,
            to: Array.isArray(to) ? to : [to],
            subject,
            html,
        });

        if (error) {
            console.error("Email send error:", error);
            return { success: false, error };
        }

        return { success: true, data };
    } catch (error) {
        console.error("Email sending failed:", error);
        return { success: false, error };
    }
}

export function evaporationAlertTemplate(data: {
    locationName: string;
    date: string;
    shrinkagePercentage: number;
    shrinkageLitres: number;
    managerName: string;
}): string {
    const isHigh = data.shrinkagePercentage > 0.5;
    const color = isHigh ? "#ef4444" : "#f59e0b";

    return `
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8"></head>
    <body style="font-family: Inter, sans-serif; background: #09090b; color: #fafafa; padding: 40px;">
      <div style="max-width: 600px; margin: 0 auto; background: #1a1a1a; border-radius: 12px; padding: 32px; border: 1px solid #27272a;">
        <h1 style="color: ${color}; margin: 0 0 8px;">⚠️ Fuel Shrinkage Alert</h1>
        <p style="color: #a1a1aa; margin: 0 0 24px;">VAMI - Gas Station Management</p>
        
        <div style="background: #27272a; border-radius: 8px; padding: 16px; margin-bottom: 20px;">
          <p style="margin: 0; font-size: 18px; color: ${color};">
            <strong>${data.shrinkagePercentage.toFixed(2)}%</strong> shrinkage detected
          </p>
          <p style="margin: 4px 0 0; color: #a1a1aa;">
            ${data.shrinkageLitres.toFixed(2)} litres — ${data.date}
          </p>
        </div>
        
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px 0; color: #a1a1aa; border-bottom: 1px solid #27272a;">Location</td><td style="padding: 8px 0; border-bottom: 1px solid #27272a;">${data.locationName}</td></tr>
          <tr><td style="padding: 8px 0; color: #a1a1aa; border-bottom: 1px solid #27272a;">Manager</td><td style="padding: 8px 0; border-bottom: 1px solid #27272a;">${data.managerName}</td></tr>
          <tr><td style="padding: 8px 0; color: #a1a1aa;">Threshold</td><td style="padding: 8px 0;">0.5%</td></tr>
        </table>
        
        <p style="margin-top: 24px; color: #a1a1aa; font-size: 14px;">
          Login to VAMI to review and take action.
        </p>
        <p style="color: #71717a; font-size: 12px; margin-top: 32px;">VAMI · Gas Station Management System</p>
      </div>
    </body>
    </html>
  `;
}

export function lateSubmissionTemplate(data: {
    locationName: string;
    managerName: string;
    date: string;
}): string {
    return `
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8"></head>
    <body style="font-family: Inter, sans-serif; background: #09090b; color: #fafafa; padding: 40px;">
      <div style="max-width: 600px; margin: 0 auto; background: #1a1a1a; border-radius: 12px; padding: 32px; border: 1px solid #27272a;">
        <h1 style="color: #f59e0b; margin: 0 0 8px;">⏰ Late Submission Reminder</h1>
        <p style="color: #a1a1aa; margin: 0 0 24px;">The daily cash report has not been submitted.</p>
        
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px 0; color: #a1a1aa; border-bottom: 1px solid #27272a;">Location</td><td style="padding: 8px 0; border-bottom: 1px solid #27272a;">${data.locationName}</td></tr>
          <tr><td style="padding: 8px 0; color: #a1a1aa; border-bottom: 1px solid #27272a;">Manager</td><td style="padding: 8px 0; border-bottom: 1px solid #27272a;">${data.managerName}</td></tr>
          <tr><td style="padding: 8px 0; color: #a1a1aa;">Date</td><td style="padding: 8px 0;">${data.date}</td></tr>
        </table>
        
        <p style="margin-top: 24px; color: #a1a1aa; font-size: 14px;">
          Please submit your cash report as soon as possible.
        </p>
        <p style="color: #71717a; font-size: 12px; margin-top: 32px;">VAMI · Gas Station Management System</p>
      </div>
    </body>
    </html>
  `;
}

export function editRequestTemplate(data: {
    ownerName: string;
    managerName: string;
    recordType: string;
    reason: string;
}): string {
    return `
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8"></head>
    <body style="font-family: Inter, sans-serif; background: #09090b; color: #fafafa; padding: 40px;">
      <div style="max-width: 600px; margin: 0 auto; background: #1a1a1a; border-radius: 12px; padding: 32px; border: 1px solid #27272a;">
        <h1 style="color: #7c3aed; margin: 0 0 8px;">📝 Edit Request</h1>
        <p style="color: #a1a1aa; margin: 0 0 24px;">A manager has requested to edit a record.</p>
        
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px 0; color: #a1a1aa; border-bottom: 1px solid #27272a;">Requested by</td><td style="padding: 8px 0; border-bottom: 1px solid #27272a;">${data.managerName}</td></tr>
          <tr><td style="padding: 8px 0; color: #a1a1aa; border-bottom: 1px solid #27272a;">Record type</td><td style="padding: 8px 0; border-bottom: 1px solid #27272a;">${data.recordType}</td></tr>
          <tr><td style="padding: 8px 0; color: #a1a1aa;">Reason</td><td style="padding: 8px 0;">${data.reason}</td></tr>
        </table>
        
        <p style="margin-top: 24px; color: #a1a1aa; font-size: 14px;">
          Login to VAMI to review and approve or reject this request.
        </p>
        <p style="color: #71717a; font-size: 12px; margin-top: 32px;">VAMI · Gas Station Management System</p>
      </div>
    </body>
    </html>
  `;
}
