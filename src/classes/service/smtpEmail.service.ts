import { IEmailProvider } from "../../interfaces/emailProvider.interface";


export class SmtpMailer implements IEmailProvider {
    public sendEmail(destinatario: string, asunto: string, body: string) {
        console.log(`Enviando email a ${destinatario} por SMTP.`);
    }
}