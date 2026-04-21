import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { type Category } from "@/services/categoryService"

interface ProductFiltersProps {
  searchId: string
  onSearchIdChange: (value: string) => void
  filterCategory: string
  onFilterCategoryChange: (value: string) => void
  categories: Category[]
}

export function ProductFilters({
  searchId,
  onSearchIdChange,
  filterCategory,
  onFilterCategoryChange,
  categories,
}: ProductFiltersProps) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-2">
        <span className="text-sm whitespace-nowrap text-muted-foreground">
          Buscar por ID:
        </span>
        <div className="relative w-32">
          <Search className="absolute top-2.5 left-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="ID..."
            className="pl-8"
            value={searchId}
            onChange={(e) => onSearchIdChange(e.target.value)}
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-sm whitespace-nowrap text-muted-foreground">
          Filtrar por Categoria:
        </span>
        <div className="w-50">
          <Select
            value={filterCategory}
            onValueChange={onFilterCategoryChange}
            disabled={!!searchId}
          >
            <SelectTrigger>
              <SelectValue placeholder="Todas as categorias" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas as categorias</SelectItem>
              {categories.map((c) => (
                <SelectItem key={c.id} value={c.name}>
                  {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  )
}
