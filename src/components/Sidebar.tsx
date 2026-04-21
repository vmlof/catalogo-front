import { NavLink } from "react-router-dom"
import { LayoutGrid, Package, Home, Moon, Sun } from "lucide-react"
import { cn } from "@/lib/utils"
import { useTheme } from "./theme-provider"
import { Button } from "@/components/ui/button"

const items = [
  { name: "Início", path: "/", icon: Home },
  { name: "Categorias", path: "/categorias", icon: LayoutGrid },
  { name: "Produtos", path: "/produtos", icon: Package },
]

export function Sidebar() {
  const { theme, setTheme } = useTheme()

  return (
    <div className="flex h-screen w-64 flex-col border-r bg-card text-card-foreground">
      <div className="flex items-center justify-between p-6">
        <h1 className="text-xl font-bold tracking-tight">Catálogo</h1>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          {theme === "dark" ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </Button>
      </div>
      <nav className="flex-1 space-y-1 px-3 py-4">
        {items.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                isActive
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground"
              )
            }
          >
            <item.icon className="h-4 w-4" />
            {item.name}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
