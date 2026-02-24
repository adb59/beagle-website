import { NextRequest, NextResponse } from "next/server"
import { supabase } from "@/lib/supabase/client"
import { sendAssessmentResultsEmail } from "@/lib/email"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    const requiredFields = ["email"]
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        )
      }
    }

    // Save to Supabase
    let data: { id?: string } | null = null
    if (supabase) {
      const { data: insertData, error: supabaseError } = await supabase
        .from("leads")
        .insert({
          first_name: body.firstName || "Visitor",
          last_name: body.lastName || "-",
          email: body.email,
          company: body.company || "Not Provided",
          role: body.role || "Not Provided",
          phone: body.phone || null,
          scores: body.scores || {},
          total_score: body.totalScore || 0,
          maturity_level: body.maturityLevel || "ad_hoc",
          lead_tier: body.leadTier || "nurture",
          personalization_tags: body.scores?.personalizationTags || [],
        })
        .select()
        .single()

      data = insertData
      if (supabaseError) {
        console.error("Supabase error:", supabaseError)
      }
    } else {
      console.warn("Supabase not configured — skipping lead save")
    }

    // Send email with assessment results
    try {
      await sendAssessmentResultsEmail({
        firstName: body.firstName,
        lastName: body.lastName,
        email: body.email,
        company: body.company,
        totalScore: body.totalScore || 0,
        maturityLevel: body.maturityLevel || "ad_hoc",
        // pdfUrl will be added by n8n workflow if PDF generation is enabled
      })
    } catch (emailError) {
      console.error("Email sending error:", emailError)
      // Continue even if email fails
    }

    // Trigger n8n webhook
    const n8nWebhook = process.env.N8N_WEBHOOK_ASSESSMENT
    if (n8nWebhook) {
      try {
        await fetch(n8nWebhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...body,
            supabaseId: data?.id,
          }),
        })
      } catch (n8nError) {
        console.error("n8n webhook error:", n8nError)
        // Continue even if n8n fails
      }
    }

    return NextResponse.json(
      { success: true, message: "Assessment submitted successfully", id: data?.id },
      { status: 200 }
    )
  } catch (error) {
    console.error("Assessment submission error:", error)
    return NextResponse.json(
      { error: "Failed to submit assessment" },
      { status: 500 }
    )
  }
}
