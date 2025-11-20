import { Item } from "../interfaces/items.interface";
import { Pedido } from "./pedido";

export class ProcesadorPedido{   
    private _pedido: Pedido; 

    public getPedido(){
        return this._pedido;
    }
    public setPedido(pedido: Pedido){
        this._pedido = pedido;
    }
    constructor(pedido: Pedido){
        this._pedido = pedido;
    }
}