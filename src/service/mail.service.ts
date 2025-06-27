import nodemailer from 'nodemailer';

export const sendMessageNotificationEmail = async (toEmail:string, fromEmail:string, senderName:string, messageText:string)=>{
    const transporter = nodemailer.createTransport({
        service : "gmail",
        auth:{
            user: process.env.SMTP_EMAIL,
            pass : process.env.SMTP_PASSWORD
        }
    })

    const mailOptions = {
        from : `"Portfolio message" <${process.env.SMTP_EMAIL}>`,
        to : toEmail,
        subject: `Contact message from ${senderName} ${fromEmail}`,
        text:messageText
    }

    await transporter.sendMail(mailOptions);
}