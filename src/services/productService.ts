import { API_BASE_URL } from "../config"

export interface Product {
  id: number
  name: string
  description: string
  price: number
  stock: number
  categoryId: number
  categoryName: string
}

export interface CreateProductDTO {
  name: string
  description: string
  price: number
  stock: number
  categoryId: number
}

export const productService = {
  async getAll(categoryName?: string): Promise<Product[]> {
    const url = new URL(`${API_BASE_URL}/Products`)
    if (categoryName) {
      url.searchParams.append("categoryName", categoryName)
    }
    const response = await fetch(url.toString())
    if (!response.ok) throw new Error("Erro ao carregar produtos")
    return response.json()
  },

  async getById(id: number): Promise<Product> {
    const response = await fetch(`${API_BASE_URL}/Products/${id}`)
    if (!response.ok) throw new Error("Erro ao carregar produto")
    return response.json()
  },

  async create(data: CreateProductDTO): Promise<Product> {
    if (data.stock <= 0) {
      throw new Error("O estoque deve ser maior que zero")
    }

    const response = await fetch(`${API_BASE_URL}/Products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      const errorMessage = await response.text()
      throw new Error(errorMessage || "Erro ao criar produto")
    }
    return response.json()
  },

  async delete(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/Products/${id}`, {
      method: "DELETE",
    })

    if (!response.ok) {
      const errorMessage = await response.text()
      throw new Error(errorMessage || "Erro ao excluir produto")
    }
  },
}
