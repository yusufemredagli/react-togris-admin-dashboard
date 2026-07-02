import type {RowDataPacket} from "mysql2";

export type ProductStatus = "active" | "passive";

export type Product = {
    id: number;
    name: string;
    category: string;
    price: number;
    stock: number;
    status: ProductStatus;
    created_at: Date;
    updated_at: Date;

}

//urun ekleme tipi / add product type

export type CreateProductInput ={
    name: string;
    category: string;
    price: number;
    stock: number;
    status: ProductStatus;
}

export type ProductRow = Product & RowDataPacket; 