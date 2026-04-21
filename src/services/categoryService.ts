import { API_BASE_URL } from "../config";

export interface Category {
  id: number;
  name: string;
}

export const categoryService = {
  async getAll(): Promise<Category[]> {
    const response = await fetch(`${API_BASE_URL}/Categories`);
    if (!response.ok) throw new Error("Erro ao carregar categorias");
    return response.json();
  },

  async create(name: string): Promise<Category> {
    const response = await fetch(`${API_BASE_URL}/Categories`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    
    if (!response.ok) {
      const errorMessage = await response.text();
      throw new Error(errorMessage || "Erro ao criar categoria");
    }
    return response.json();
  },

  async delete(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/Categories/${id}`, {
      method: "DELETE",
    });
    
    if (!response.ok) {
      const errorMessage = await response.text();
      throw new Error(errorMessage || "Erro ao excluir categoria");
    }
  },
};
