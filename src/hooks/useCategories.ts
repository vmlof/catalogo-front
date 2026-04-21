import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { categoryService } from "@/services/categoryService"
import { toast } from "sonner"

export const CATEGORIES_QUERY_KEY = ["categories"]

export function useCategories() {
  const queryClient = useQueryClient()

  const categoriesQuery = useQuery({
    queryKey: CATEGORIES_QUERY_KEY,
    queryFn: () => categoryService.getAll(),
  })

  const createMutation = useMutation({
    mutationFn: (name: string) => categoryService.create(name),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CATEGORIES_QUERY_KEY })
      toast.success("Categoria criada com sucesso")
    },
    onError: (error: Error) => {
      toast.error(error.message || "Erro ao criar categoria")
    },
  })

  const deleteMutation = useMutation({
    mutationFn: (id: number) => categoryService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CATEGORIES_QUERY_KEY })
      toast.success("Categoria excluída")
    },
    onError: (error: Error) => {
      toast.error(error.message || "Erro ao excluir categoria")
    },
  })

  return {
    categories: categoriesQuery.data ?? [],
    isLoading: categoriesQuery.isLoading,
    isCreating: createMutation.isPending,
    isDeleting: deleteMutation.isPending,
    createCategory: createMutation.mutateAsync,
    deleteCategory: deleteMutation.mutateAsync,
  }
}
