import { IEmailProvider } from "../../interfaces/emailProvider.interface";


export class EmailNotificationService {
    private providerEmail: IEmailProvider
    constructor(smtpProvider: IEmailProvider) {
        this.providerEmail = smtpProvider;
    }

    enviarEmail(email: string, subject: string, body: string) {
        this.providerEmail.sendEmail(email, subject, body);
    }
}