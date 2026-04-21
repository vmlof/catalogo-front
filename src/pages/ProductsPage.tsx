import { useState } from "react"
import { useProducts } from "@/hooks/useProducts"
import { useCategories } from "@/hooks/useCategories"
import { ProductForm } from "./products/ProductForm"
import { ProductTable } from "./products/ProductTable"
import { ProductFilters } from "./products/ProductFilters"
import { type CreateProductDTO } from "@/services/productService"

export function ProductsPage() {
  const [filterCategory, setFilterCategory] = useState<string>("all")
  const [searchId, setSearchId] = useState<string>("")

  const {
    products,
    isLoading: isLoadingProducts,
    isCreating,
    createProduct,
    deleteProduct,
  } = useProducts(filterCategory, searchId)

  const { categories, isLoading: isLoadingCategories } = useCategories()

  async function handleCreate(data: CreateProductDTO) {
    await createProduct(data)
  }

  async function handleDelete(id: number) {
    if (!confirm("Deseja realmente excluir este produto?")) return
    await deleteProduct(id)
  }

  const isLoading = isLoadingProducts || isLoadingCategories

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Produtos</h2>
      </div>

      <ProductForm
        categories={categories}
        onSubmit={handleCreate}
        isCreating={isCreating}
      />

      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold">Listagem</h3>
          <ProductFilters
            searchId={searchId}
            onSearchIdChange={setSearchId}
            filterCategory={filterCategory}
            onFilterCategoryChange={setFilterCategory}
            categories={categories}
          />
        </div>

        <ProductTable
          products={products}
          onDelete={handleDelete}
          isLoading={isLoading}
        />
      </div>
    </div>
  )
}
