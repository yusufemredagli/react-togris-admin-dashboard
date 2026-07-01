import type {Request , Response} from "express";
import { testDbConnection} from "../config/db";

export function checkApiHealth(req: Request, res: Response){
    res.json({
        success: true,
        message: "Backend calisiyor",
    })
}

export async function checkDbHealth(req: Request, res: Response) {
    const result = await testDbConnection();
    try{
        res.json({
            success: true,
            message: "mysql baglantisi basarili",
            result,
        })
    }catch(error){
        console.error(`db baglantisinde hata var `);
        res.status(500).json({
            success:false,
            message: "veritabani baglantisinde hata var",
            error: error instanceof Error ? error.message : "Bilinmeyen hata",
        })
    }
}