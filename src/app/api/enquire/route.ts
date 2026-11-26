import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/data/site-config";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, phone, email, service, petType, preferredDate, message, honeypot } = body;

    // 1. Anti-spam honeypot detection
    if (honeypot && honeypot.trim() !== "") {
      console.warn("[Spam Blocked] Honeypot field filled:", honeypot);
      return NextResponse.json({ success: true, message: "Enquiry processed." }, { status: 200 });
    }

    // 2. Server-side validation
    if (!fullName || typeof fullName !== "string" || fullName.trim().length === 0) {
      return NextResponse.json(
        { error: "Full Name is required." },
        { status: 400 }
      );
    }

    if (!phone || typeof phone !== "string") {
      return NextResponse.json(
        { error: "Phone number is required." },
        { status: 400 }
      );
    }

    const cleanPhone = phone.replace(/[^0-9]/g, "");
    if (cleanPhone.length < 10) {
      return NextResponse.json(
        { error: "Please provide a valid 10-digit phone number." },
        { status: 400 }
      );
    }

    const enquiryRecord = {
      timestamp: new Date().toISOString(),
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email ? email.trim() : "",
      service: service || "General Consultation",
      petType: petType || "Dog",
      preferredDate: preferredDate || "Flexible",
      message: message ? message.trim() : "",
    };

    console.log("[New Appointment Enquiry]", enquiryRecord);

    // 3. Optional: Forward to Google Sheets Webhook if configured
    const sheetWebhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;
    if (sheetWebhookUrl) {
      try {
        await fetch(sheetWebhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(enquiryRecord),
        });
      } catch (err) {
        console.warn("[Google Sheets Webhook Failed]", err);
      }
    }

    // 4. Optional: Dispatch Email notification via Resend if API Key exists
    const resendApiKey = process.env.RESEND_API_KEY;
    const ownerEmail = process.env.OWNER_NOTIFICATION_EMAIL || "contact@maruthipetclinic.com";
    if (resendApiKey) {
      try {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${resendApiKey}`,
          },
          body: JSON.stringify({
            from: "Maruthi Pet Clinic <notifications@maruthipetclinic.com>",
            to: [ownerEmail],
            subject: `New Pet Appointment: ${enquiryRecord.fullName} (${enquiryRecord.petType})`,
            html: `
              <h2>New Appointment Booking</h2>
              <p><strong>Name:</strong> ${enquiryRecord.fullName}</p>
              <p><strong>Phone:</strong> ${enquiryRecord.phone}</p>
              <p><strong>Email:</strong> ${enquiryRecord.email || "N/A"}</p>
              <p><strong>Pet Type:</strong> ${enquiryRecord.petType}</p>
              <p><strong>Requested Service:</strong> ${enquiryRecord.service}</p>
              <p><strong>Preferred Date:</strong> ${enquiryRecord.preferredDate}</p>
              <p><strong>Notes / Symptoms:</strong> ${enquiryRecord.message || "None"}</p>
              <p><em>Received from website on ${enquiryRecord.timestamp}</em></p>
            `,
          }),
        });
      } catch (err) {
        console.warn("[Resend Email Failed]", err);
      }
    }

    // 5. Build WhatsApp direct confirmation link for client convenience
    const waText = encodeURIComponent(
      `Hello Maruthi Pet Clinic, I just submitted an appointment request for ${enquiryRecord.fullName} (${enquiryRecord.petType} - ${enquiryRecord.service}). Kindly confirm my slot.`
    );
    const whatsappLink = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${waText}`;

    return NextResponse.json(
      {
        success: true,
        message: "Thank you, we'll call you shortly.",
        whatsappLink,
        data: enquiryRecord,
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error("API error handling enquiry:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred while saving your enquiry." },
      { status: 500 }
    );
  }
}
