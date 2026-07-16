import nodemailer from "nodemailer";
import "dotenv/config";

export const verifyEmail = async (token, email) => {
    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.MAIL_USER,
                pass: process.env.MAIL_PASS
            }
        });

        const mailConfiguration = {
            from: process.env.MAIL_USER,
            to: email, // ✅ clean email
            subject: "Email Verification",
            html: `
                <h2>Email Verification</h2>
                <p>Click the link below to verify your email:</p>
                <a href="http://localhost:5173/verify/${token}">
                    Verify Email
                </a>
            `
        };

        const info = await transporter.sendMail(mailConfiguration);

        console.log("✅ Email sent Successfully");
        console.log(info);

        return true;

    } catch (error) {
        console.log("❌ Email Error:", error.message);
        return false;
    }
};