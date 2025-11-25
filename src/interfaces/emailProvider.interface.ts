
export interface IEmailProvider {
    sendEmail(email: string, subject: string, body: string): void;
}