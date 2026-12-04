
import nodemailer from "nodemailer";
import { env } from "./env.js";

const transporter = nodemailer.createTransport({
  host: env.SMTP_HOST,
  port: env.SMTP_PORT,
  secure: env.SMTP_PORT === 465,
  auth: {
    user: env.SMTP_USER,
    pass: env.SMTP_PASS,
  },
});

export const verifyMailConnection = async (): Promise<void> => {
  await transporter.verify();
  console.log("SMTP Server Connected Successfully!");
};

export const sendOtpEmail = async (
  email: string,
  otp: string
): Promise<void> => {
  await transporter.sendMail({
    from: env.SMTP_FROM,
    to: email,
    subject: "Your Login Verification OTP",
    text: `Your login verification code is ${otp}. It expires in 5 minutes. Do not share this code with anyone.`,
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h2>Login Verification</h2>
        <p>Use the following OTP to complete your login:</p>
        <h1 style="letter-spacing: 8px;">${otp}</h1>
        <p>This code expires in 5 minutes.</p>
        <p>Please do not share this code with anyone.</p>
      </div>
    `,
  });
};

export default transporter;
