import { Item } from "../interfaces/items.interface";


// Creamos una clase pedido para mejorar la
export class Pedido {
    private _id: number;
    private _items: Item[];
    private _destinatario: string;

    constructor(items: Item[], id: number) {
        this._items = items;
        this._id = id;
    }
    public get id(): number {
        return this._id;
    }

    public set id(value: number) {
        this._id = value;
    }

    public get items(): Item[] {
        return this._items;
    }

    public set items(value: Item[]) {
        this._items = value;
    }
    public get destinatary(): string {
        return this._destinatario;
    }
    public set destinatary(value: string) {
        this._destinatario = value;
    }

    public validatePedido(): boolean {
        if (!this._id || !this._items) {
            console.error("Pedido inválido.");
            return false;
        }
        return true;
    }

    public getTotalPedido(): number {
        const total = this._items.reduce((prev, curr, ind) => {
            let total = 0;
            total = prev + (curr.precio * curr.cantidad);
            return total;
        }, 0)
        return total;
    }

}