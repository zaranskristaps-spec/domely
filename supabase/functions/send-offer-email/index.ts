import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        {
          status: 400,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { data: submission, error: dbError } = await supabase
      .from("contact_submissions")
      .insert({
        name,
        email,
        message,
        status: "new"
      })
      .select()
      .single();

    if (dbError) {
      console.error("Database error:", dbError);
      return new Response(
        JSON.stringify({ error: "Failed to save submission" }),
        {
          status: 500,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    const resendApiKey = Deno.env.get("RESEND_API_KEY");

    if (resendApiKey) {
      const emailBody = `
New offer request from Domely Property Solutions website:

Name: ${name}
Email: ${email}

Message:
${message}

---
This is an automated notification from your website contact form.
      `;

      const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background-color: #2563eb; color: white; padding: 20px; text-align: center; }
    .content { background-color: #f9fafb; padding: 20px; margin: 20px 0; }
    .field { margin: 15px 0; }
    .label { font-weight: bold; color: #1f2937; }
    .value { color: #4b5563; margin-top: 5px; }
    .message-box { background-color: white; padding: 15px; border-left: 4px solid #2563eb; margin-top: 10px; }
    .footer { text-align: center; color: #6b7280; font-size: 12px; margin-top: 20px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h2>New Offer Request</h2>
    </div>
    <div class="content">
      <div class="field">
        <div class="label">Name:</div>
        <div class="value">${name}</div>
      </div>
      <div class="field">
        <div class="label">Email:</div>
        <div class="value"><a href="mailto:${email}">${email}</a></div>
      </div>
      <div class="field">
        <div class="label">Message:</div>
        <div class="message-box">${message.replace(/\n/g, '<br>')}</div>
      </div>
    </div>
    <div class="footer">
      This is an automated notification from your Domely Property Solutions website contact form.
    </div>
  </div>
</body>
</html>
      `;

      try {
        const emailPayload = {
          from: "Domely Website <info@domely.lv>",
          reply_to: email,
          to: ["info@domely.lv"],
          subject: `New Offer Request from ${name}`,
          text: emailBody,
          html: htmlContent,
        };

        console.log("Sending email with payload:", JSON.stringify(emailPayload, null, 2));

        const resendResponse = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${resendApiKey}`,
          },
          body: JSON.stringify(emailPayload),
        });

        const responseText = await resendResponse.text();
        console.log("Resend response status:", resendResponse.status);
        console.log("Resend response:", responseText);

        if (!resendResponse.ok) {
          console.error("Resend API error - Status:", resendResponse.status);
          console.error("Resend API error - Response:", responseText);

          await supabase
            .from("contact_submissions")
            .update({
              email_sent: false,
              email_error: `Resend error ${resendResponse.status}: ${responseText}`
            })
            .eq("id", submission.id);

          return new Response(
            JSON.stringify({
              success: false,
              message: "Submission saved but email notification failed",
              emailError: responseText
            }),
            {
              status: 200,
              headers: {
                ...corsHeaders,
                "Content-Type": "application/json",
              },
            }
          );
        } else {
          console.log("Email sent successfully!");

          await supabase
            .from("contact_submissions")
            .update({
              email_sent: true,
              email_sent_at: new Date().toISOString()
            })
            .eq("id", submission.id);
        }
      } catch (emailError) {
        console.error("Error sending email:", emailError);

        await supabase
          .from("contact_submissions")
          .update({
            email_sent: false,
            email_error: String(emailError)
          })
          .eq("id", submission.id);

        return new Response(
          JSON.stringify({
            success: false,
            message: "Submission saved but email notification failed",
            emailError: String(emailError)
          }),
          {
            status: 200,
            headers: {
              ...corsHeaders,
              "Content-Type": "application/json",
            },
          }
        );
      }
    }

    return new Response(
      JSON.stringify({ success: true, message: "Submission received successfully" }),
      {
        status: 200,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error("Error:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});
