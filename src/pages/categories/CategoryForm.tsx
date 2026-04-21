import { useState } from "react"
import { Plus, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface CategoryFormProps {
  onSubmit: (name: string) => Promise<void>
  isCreating: boolean
}

export function CategoryForm({ onSubmit, isCreating }: CategoryFormProps) {
  const [name, setName] = useState("")

  async function handleSubmit(e: React.SubmitEvent) {
    e.preventDefault()
    if (!name.trim()) return

    try {
      await onSubmit(name)
      setName("")
    } catch {
      //
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Nova Categoria</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex gap-4">
          <div className="flex-1">
            <Input
              placeholder="Nome da categoria..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isCreating}
            />
          </div>
          <Button type="submit" disabled={isCreating || !name.trim()}>
            {isCreating ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Plus />
            )}
            Criar
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
