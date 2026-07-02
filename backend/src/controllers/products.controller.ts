import type {Request, Response } from "express";

import {getAllProducts,addProduct} from "../services/products.service"


export async function getProducts(req: Request , res: Response){
    try{
        const products = await getAllProducts();


        res.json({
            succes:true,
            count: products.length,
            data: products,
        });
    }catch(error){
        console.error("urun cekme hatasi:",error);

        res.status(500).json({
            success:false,
            message:"urunler cekilirken bir hata olustu",
        })
    }
}

export async function createProduct(req: Request, res: Response){
    try {
        const product = await addProduct(req.body);

        res.status(201).json({
            success:true,
            message: "Urun basariyla eklendi",
            data: product,
        })
    } catch (error) {
        res.status(400).json({
        success: false,
        message: error instanceof Error ? error.message : "Ürün eklenemedi.",
        });
    }
}

