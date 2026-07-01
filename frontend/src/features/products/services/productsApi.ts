import { api } from "../../../services/api";

import type {ProductResponse, Product} from "../types"

export async function getProducts(): Promise<Product[]> {
    const response = await api.get<ProductResponse>("/products")

    return response.data.data;
}