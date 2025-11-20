import { Pedido } from "./classes/pedido";
import { Item } from "./interfaces/items.interface";

const items: Item[] = [
    {
        cantidad: 1,
        precio: 100,
    
    },
    {
        cantidad: 2,
        precio: 200,
    
    }

];

const pedido = new Pedido(items,1);

const total = pedido.getTotalPedido();
console.log(total);