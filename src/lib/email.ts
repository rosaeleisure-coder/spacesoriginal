import nodemailer from 'nodemailer';

// Create flexible transporter - usage of Ethereal or real SMTP depends on env vars
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.ethereal.email',
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false, // true for 465, false for other ports
    auth: {
        user: process.env.SMTP_USER, // generated ethereal user
        pass: process.env.SMTP_PASS, // generated ethereal password
    },
});

export async function sendEmail({
    to,
    subject,
    html,
}: {
    to: string;
    subject: string;
    html: string;
}) {
    try {
        // If no real credentials, just log it (development mode)
        if (!process.env.SMTP_USER) {
            console.log('--- EMAIL MOCK SEND ---');
            console.log(`To: ${to}`);
            console.log(`Subject: ${subject}`);
            console.log('--- END EMAIL MOCK ---');
            return { success: true, mock: true };
        }

        const info = await transporter.sendMail({
            from: '"Spaces & Stories" <team@spacesandstories.com>',
            to,
            subject,
            html,
        });

        console.log("Message sent: %s", info.messageId);
        return { success: true, messageId: info.messageId };
    } catch (error) {
        console.error("Error sending email:", error);
        return { success: false, error };
    }
}
