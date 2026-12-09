
import { NextResponse } from "next/server";

const GOOGLE_SCRIPT_URL =
"https://script.google.com/macros/s/AKfycbxmTOBtU9WhoRjwqsP-gFYHWcaz2n-Vf9qgZmtAoOxksDk-BcZBX4k11FFX-7Z9Nq0L5A/exec";
export async function POST(req: Request) {
  try {
    const body = await req.json();

    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        formType: "buyer-seller",
        ...body,
      }),
      redirect: "follow",
      cache: "no-store",
    });

    const responseText = await response.text();

    console.log("Google Script Status:", response.status);

    let data;

    try {
      data = JSON.parse(responseText);
    } catch {
      console.error(
        "Google Script returned non-JSON response:",
        responseText.substring(0, 1000)
      );

      return NextResponse.json(
        {
          success: false,
          message:
            "Google Apps Script returned an invalid response.",
        },
        { status: 502 }
      );
    }

    if (!response.ok || !data.success) {
      console.error("Google Script Error:", data);

      return NextResponse.json(
        {
          success: false,
          message: data.message || "Registration failed.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: data.message,
    });

  } catch (error) {
    console.error("Buyer Seller API Error:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Failed to submit form.",
      },
      { status: 500 }
    );
  }
}
