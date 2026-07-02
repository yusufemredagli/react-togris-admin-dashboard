import { db } from "../config/db";

import type {ResultSetHeader} from "mysql2"

import type {Product, ProductRow, CreateProductInput} from "../types/product.types";

export async function findAllProducts(): Promise<Product[]>{
    const [rows] = await db.query<ProductRow>(
        "SELECT * FROM products ORDER BY id DESC"
    )
    return rows;
}

export async function createProduct(data: CreateProductInput): Promise<Product>{
    const [result] = await db.query<ResultSetHeader>(
        `INSERT INTO products (name, category, price, stock, status)
     VALUES (?, ?, ?, ?, ?)`,[data.name,data.category,data.price,data.stock,data.status]
    )
     const [rows] = await db.query<ProductRow[]>(
        "SELECT * FROM products WHERE id = ?",
        [result.insertId]
    );

    return rows[0];
}