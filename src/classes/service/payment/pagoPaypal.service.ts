import { Pagos } from "../../../interfaces/pagos.interface";

export class ProcesarPagoPaypal implements Pagos {
    procesarPago(monto: number, destinatario: string): void {
        console.log('Se ha procesado un pago por: ', monto, ' Al destinatario: ', destinatario);

    }
}