
export interface Pagos {
    procesarPago(monto: number, destinatario: string): void;
}