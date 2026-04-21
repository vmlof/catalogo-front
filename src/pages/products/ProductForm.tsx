import { Loader2, Plus } from "lucide-react"
import { useForm, Controller } from "react-hook-form"
import { type CreateProductDTO } from "@/services/productService"
import { type Category } from "@/services/categoryService"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { formatCurrency, parseCurrency } from "@/lib/utils"

interface ProductFormProps {
  categories: Category[]
  onSubmit: (data: CreateProductDTO) => Promise<void>
  isCreating: boolean
}

export function ProductForm({
  categories,
  onSubmit,
  isCreating,
}: ProductFormProps) {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<CreateProductDTO>({
    defaultValues: {
      name: "",
      description: "",
      price: 0,
      stock: 0,
      categoryId: 0,
    },
  })

  const onFormSubmit = async (data: CreateProductDTO) => {
    try {
      await onSubmit(data)
      reset()
    } catch {
      //
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Novo Produto</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label
                htmlFor="name"
                className={errors.name ? "text-destructive" : ""}
              >
                Nome *
              </Label>
              <Input
                id="name"
                placeholder="Nome do produto"
                disabled={isCreating}
                {...register("name", {
                  required: "Nome é obrigatório",
                  validate: (v) => v.trim() !== "" || "Nome não pode ser vazio",
                })}
              />
              {errors.name && (
                <p className="text-xs text-destructive">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="category"
                className={errors.categoryId ? "text-destructive" : ""}
              >
                Categoria *
              </Label>
              <Controller
                control={control}
                name="categoryId"
                rules={{
                  required: "Selecione uma categoria",
                  validate: (v) => v !== 0 || "Selecione uma categoria",
                }}
                render={({ field }) => (
                  <Select
                    disabled={isCreating}
                    onValueChange={(val) => field.onChange(Number(val))}
                    value={field.value === 0 ? "" : field.value.toString()}
                  >
                    <SelectTrigger id="category">
                      <SelectValue placeholder="Selecione uma categoria" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((c) => (
                        <SelectItem key={c.id} value={c.id.toString()}>
                          {c.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.categoryId && (
                <p className="text-xs text-destructive">
                  {errors.categoryId.message}
                </p>
              )}
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="description">Descrição</Label>
              <Input
                id="description"
                placeholder="Descrição do produto"
                disabled={isCreating}
                {...register("description")}
              />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="price"
                className={errors.price ? "text-destructive" : ""}
              >
                Preço *
              </Label>
              <Controller
                control={control}
                name="price"
                rules={{
                  required: "Preço é obrigatório",
                  min: {
                    value: 0.01,
                    message: "O preço deve ser maior que zero",
                  },
                }}
                render={({ field }) => (
                  <Input
                    id="price"
                    type="text"
                    placeholder="R$ 0,00"
                    disabled={isCreating}
                    value={field.value === 0 ? "" : formatCurrency(field.value)}
                    onChange={(e) =>
                      field.onChange(parseCurrency(e.target.value))
                    }
                  />
                )}
              />
              {errors.price && (
                <p className="text-xs text-destructive">
                  {errors.price.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="stock"
                className={errors.stock ? "text-destructive" : ""}
              >
                Estoque *
              </Label>
              <Input
                id="stock"
                type="number"
                placeholder="0"
                disabled={isCreating}
                {...register("stock", {
                  required: "Estoque é obrigatório",
                  valueAsNumber: true,
                  min: { value: 1, message: "Estoque deve ser maior que zero" },
                })}
              />
              {errors.stock && (
                <p className="text-xs text-destructive">
                  {errors.stock.message}
                </p>
              )}
            </div>
          </div>

          <div className="flex justify-end">
            <Button type="submit" disabled={isCreating}>
              {isCreating ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Plus className="mr-2 h-4 w-4" />
              )}
              Criar Produto
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
