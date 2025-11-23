

export class SmtpMailer {
    public enviar(destinatario: string, asunto: string) {
        console.log(`Enviando email a ${destinatario} por SMTP.`);
    }
}