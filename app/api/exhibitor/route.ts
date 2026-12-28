
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"DOEXIM Expo" <${process.env.SMTP_USER}>`,
      to: "connect@prosira.com",
      replyTo: body.email,
      subject: `New Exhibitor Registration - ${body.company}`,
      html: `
        <h2>New Exhibitor Registration</h2>
        <hr />
        <p><b>Company:</b> ${body.company}</p>
        <p><b>Contact Name:</b> ${body.contactName}</p>
        <p><b>Email:</b> ${body.email}</p>
        <p><b>Mobile:</b> ${body.mobile}</p>
        <p><b>Zone:</b> ${body.zone}</p>
        <p><b>Booth Size:</b> ${body.boothSize || "Not specified"}</p>
        <p><b>Message:</b> ${body.message || "No message"}</p>
        <hr />
        <p>DOEXIM Global Trade Expo 2027</p>
      `,
    });

    return NextResponse.json({
      success: true,
      message: "Registration submitted successfully.",
    });

  } catch (error) {
    console.error("Exhibitor Email Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to send registration email.",
      },
      { status: 500 }
    );
  }
}