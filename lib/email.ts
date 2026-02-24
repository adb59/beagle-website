import { Resend } from "resend"

function getResendClient() {
  if (!process.env.RESEND_API_KEY) return null
  return new Resend(process.env.RESEND_API_KEY)
}

export interface AssessmentEmailData {
  firstName: string
  lastName: string
  email: string
  company: string
  totalScore: number
  maturityLevel: string
  pdfUrl?: string
}

export async function sendAssessmentResultsEmail(
  data: AssessmentEmailData
): Promise<{ success: boolean; error?: string }> {
  try {
    const resend = getResendClient()
    if (!resend) {
      console.warn("RESEND_API_KEY not configured")
      return { success: false, error: "Email service not configured" }
    }

    const { error } = await resend.emails.send({
      from: "Beagle AI Solutions <info@beaglecorp.com>",
      to: data.email,
      subject: `Your AI Maturity Score: ${data.totalScore} — Here's Your Personalized Guide`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
          </head>
          <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="background-color: #4F7CFF; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
              <h1 style="margin: 0;">Your AI Maturity Score</h1>
              <div style="font-size: 48px; font-weight: bold; margin: 20px 0;">${data.totalScore}</div>
              <p style="margin: 0; font-size: 18px;">${data.maturityLevel.charAt(0).toUpperCase() + data.maturityLevel.slice(1)}</p>
            </div>
            
            <div style="background-color: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px;">
              <p>Hi ${data.firstName},</p>
              
              <p>Thank you for taking our AI Maturity Diagnostic! Your personalized implementation guide is attached.</p>
              
              <p><strong>Your Results:</strong></p>
              <ul>
                <li>AI Maturity Score: <strong>${data.totalScore}/100</strong></li>
                <li>Maturity Level: <strong>${data.maturityLevel.charAt(0).toUpperCase() + data.maturityLevel.slice(1)}</strong></li>
              </ul>
              
              ${data.pdfUrl ? `<p><a href="${data.pdfUrl}" style="display: inline-block; background-color: #4F7CFF; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; margin: 20px 0;">Download Full Report (PDF)</a></p>` : ''}
              
              <p>Next steps:</p>
              <ol>
                <li>Review your personalized recommendations</li>
                <li>Book a free 30-minute discovery call to discuss your results</li>
                <li>Identify quick wins you can implement in the next 90 days</li>
              </ol>
              
              <p style="margin-top: 30px;">
                <a href="https://beagleaisolutions.com#calendly" style="display: inline-block; background-color: #4F7CFF; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px;">Book Your Free Strategy Call</a>
              </p>
              
              <p style="margin-top: 30px; font-size: 14px; color: #666;">
                Questions? Reply to this email or contact us at info@beaglecorp.com
              </p>
              
              <p style="margin-top: 20px; font-size: 14px; color: #666;">
                Best regards,<br>
                The Beagle AI Solutions Team
              </p>
            </div>
          </body>
        </html>
      `,
      attachments: data.pdfUrl
        ? [
            {
              filename: `AI-Maturity-Report-${data.company}-${Date.now()}.pdf`,
              path: data.pdfUrl,
            },
          ]
        : [],
    })

    if (error) {
      console.error("Resend error:", error)
      return { success: false, error: error.message }
    }

    return { success: true }
  } catch (error) {
    console.error("Email sending error:", error)
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    }
  }
}

export async function sendDiscoveryCallPrepEmail(
  email: string,
  firstName: string,
  callDate: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const resend = getResendClient()
    if (!resend) {
      return { success: false, error: "Email service not configured" }
    }

    const { error } = await resend.emails.send({
      from: "Beagle AI Solutions <info@beaglecorp.com>",
      to: email,
      subject: `Looking forward to our call on ${callDate}!`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
          </head>
          <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
            <p>Hi ${firstName},</p>
            
            <p>We're looking forward to our discovery call on <strong>${callDate}</strong>!</p>
            
            <p>To make the most of our 30 minutes together, here's what to expect:</p>
            <ul>
              <li>Review of your AI Maturity Score (if you've taken the assessment)</li>
              <li>Discussion of your specific challenges and goals</li>
              <li>Identification of 2-3 high-impact AI opportunities</li>
              <li>Strategic insights you can use regardless of whether you work with us</li>
            </ul>
            
            <p>No preparation needed — just come ready to discuss your business!</p>
            
            <p>See you soon,<br>The Beagle AI Solutions Team</p>
          </body>
        </html>
      `,
    })

    if (error) {
      return { success: false, error: error.message }
    }

    return { success: true }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    }
  }
}
