import { MySqlDatabase } from "./db/MYSQLDatabase";
import { Pedido } from "./pedido";


export class PedidoRepository {



    constructor() {
    }

    addNuevoPedidoOnDB(pedido: Pedido) {
        const db = new MySqlDatabase();
        db.conectarYGuardar(pedido);
        console.log('Datos guardados en la base de datos');
    }
}