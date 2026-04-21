import { useCategories } from "@/hooks/useCategories"
import { CategoryForm } from "./categories/CategoryForm"
import { CategoryTable } from "./categories/CategoryTable"

export function CategoriesPage() {
  const { categories, isLoading, isCreating, createCategory, deleteCategory } =
    useCategories()

  async function handleCreate(name: string) {
    await createCategory(name)
  }

  async function handleDelete(id: number) {
    if (!confirm("Deseja realmente excluir esta categoria?")) return
    await deleteCategory(id)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Categorias</h2>
      </div>

      <CategoryForm onSubmit={handleCreate} isCreating={isCreating} />

      <CategoryTable
        categories={categories}
        onDelete={handleDelete}
        isLoading={isLoading}
      />
    </div>
  )
}
