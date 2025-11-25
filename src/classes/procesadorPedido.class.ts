import { IEmailProvider } from "../interfaces/emailProvider.interface";
import { Pagos } from "../interfaces/pagos.interface";
import { Pedido } from "./pedido";

export class ProcesadorPedido {

    private emailProvider: IEmailProvider;

    constructor(emailProvider: IEmailProvider) {
        this.emailProvider = emailProvider;
    }

    public sendEmailPedido(email: string, subject: string, body: string) {
        this.emailProvider.sendEmail(email, subject, body);
    }

    // Metodo orquestador que se encarga de generar toda la informacion 
    public procesar(pedido: Pedido, pago: Pagos) {
        // Principio O
        pago.procesarPago(pedido.getTotalPedido(), pedido.destinatary);
        // Principio D
        this.sendEmailPedido('prueba@gmail.com', 'Pedido generado', 'Su pedido ha sido generado');
    }
}