import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import {
  productService,
  type CreateProductDTO,
} from "@/services/productService"
import { toast } from "sonner"

export const PRODUCTS_QUERY_KEY = ["products"]

export function useProducts(categoryName?: string, searchId?: string) {
  const queryClient = useQueryClient()

  const productsQuery = useQuery({
    queryKey: [PRODUCTS_QUERY_KEY, categoryName, searchId],
    queryFn: async () => {
      if (searchId) {
        try {
          const product = await productService.getById(Number(searchId))
          return [product]
        } catch (error) {
          return []
        }
      }
      return productService.getAll(
        categoryName === "all" ? undefined : categoryName
      )
    },
  })

  const createMutation = useMutation({
    mutationFn: (data: CreateProductDTO) => productService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PRODUCTS_QUERY_KEY })
      toast.success("Produto criado com sucesso")
    },
    onError: (error: Error) => {
      toast.error(error.message || "Erro ao criar produto")
    },
  })

  const deleteMutation = useMutation({
    mutationFn: (id: number) => productService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PRODUCTS_QUERY_KEY })
      toast.success("Produto excluído")
    },
    onError: (error: Error) => {
      toast.error(error.message || "Erro ao excluir produto")
    },
  })

  return {
    products: productsQuery.data ?? [],
    isLoading: productsQuery.isLoading,
    isCreating: createMutation.isPending,
    isDeleting: deleteMutation.isPending,
    createProduct: createMutation.mutateAsync,
    deleteProduct: deleteMutation.mutateAsync,
  }
}
