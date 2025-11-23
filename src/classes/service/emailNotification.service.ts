import { SmtpMailer } from "./smtpEmail.service"

export class EmailNotificationService {

    enviarEmail(destinatario: string, asunto: string) {
        const mailer = new SmtpMailer()
        mailer.enviar(destinatario, asunto)
    }
}