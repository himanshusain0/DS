import { contactSubmissionSchema } from "@/lib/contact-schema";

const googleSheetsWebAppUrl =
  "https://script.google.com/macros/s/AKfycbwlSOwfDIsNM2bCgM_Y1yBeiztOWfcmBmyUsAVO1W42OfvzgJlvzz6iV1ZxL9b_3I2d/exec";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json({ message: "Please check the form and try again." }, { status: 400 });
  }

  const parsed = contactSubmissionSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ message: "Some details are missing or invalid. Please review the form." }, { status: 400 });
  }

  try {
    const response = await fetch(googleSheetsWebAppUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
      signal: AbortSignal.timeout(15_000),
      cache: "no-store",
    });

    if (!response.ok) {
      return Response.json({ message: "We could not send your enquiry right now. Please try again." }, { status: 502 });
    }

    const responseText = await response.text();
    let result: unknown;

    try {
      result = JSON.parse(responseText);
    } catch {
      return Response.json({ message: "Google Sheets returned an unexpected response. Please check the web app deployment." }, { status: 502 });
    }

    if (!result || typeof result !== "object" || !("success" in result) || result.success !== true) {
      const scriptMessage = result && typeof result === "object" && "message" in result && typeof result.message === "string"
        ? result.message.slice(0, 240)
        : "Google Sheets could not save this enquiry.";
      return Response.json({ message: scriptMessage }, { status: 502 });
    }

    const successMessage = "message" in result && typeof result.message === "string"
      ? result.message
      : "Your enquiry has been sent.";

    return Response.json({ message: successMessage });
  } catch {
    return Response.json({ message: "We could not reach the enquiry service. Please try again shortly." }, { status: 502 });
  }
}
