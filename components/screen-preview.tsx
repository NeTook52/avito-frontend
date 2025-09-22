"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Heart, Star, MapPin } from "lucide-react"

interface UIComponent {
  id: string
  type: string
  props: Record<string, any>
  children?: UIComponent[]
}

interface Screen {
  id: string
  name: string
  platform: "mobile" | "web" | "all"
  components: UIComponent[]
  status: "draft" | "published"
}

interface ScreenPreviewProps {
  screen: Screen
}

export function ScreenPreview({ screen }: ScreenPreviewProps) {
  const renderComponent = (component: UIComponent) => {
    switch (component.type) {
      case "header":
        return (
          <div key={component.id} className="text-center py-6 bg-primary text-primary-foreground">
            <h1 className="text-2xl font-bold">{component.props.title}</h1>
            {component.props.subtitle && <p className="text-primary-foreground/80 mt-2">{component.props.subtitle}</p>}
          </div>
        )

      case "search":
        return (
          <div key={component.id} className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input placeholder={component.props.placeholder || "Поиск..."} className="pl-10" />
            </div>
          </div>
        )

      case "categories":
        return (
          <div key={component.id} className="p-4">
            <h3 className="text-lg font-semibold mb-4">{component.props.title}</h3>
            <div className="grid grid-cols-2 gap-3">
              {["Автомобили", "Недвижимость", "Работа", "Услуги"].map((category) => (
                <Card key={category} className="p-3 text-center cursor-pointer hover:shadow-md transition-shadow">
                  <div className="text-2xl mb-2">🚗</div>
                  <div className="text-sm font-medium">{category}</div>
                </Card>
              ))}
            </div>
          </div>
        )

      case "product-card":
        return (
          <Card key={component.id} className="m-4">
            <CardContent className="p-4">
              <div className="aspect-video bg-muted rounded-lg mb-3 flex items-center justify-center">
                <span className="text-muted-foreground">📷 Фото товара</span>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-foreground">{component.props.title}</h4>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-primary">{component.props.price}</span>
                  <Button variant="ghost" size="sm">
                    <Heart className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <MapPin className="w-3 h-3 mr-1" />
                  {component.props.location}
                </div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="text-xs text-muted-foreground ml-1">(4.8)</span>
                </div>
              </div>
            </CardContent>
          </Card>
        )

      default:
        return (
          <div key={component.id} className="p-4 bg-muted rounded-lg m-2">
            <div className="text-sm text-muted-foreground">Компонент: {component.type}</div>
          </div>
        )
    }
  }

  return (
    <div className="border rounded-lg bg-background overflow-hidden">
      {/* Mobile Frame */}
      <div className="bg-card border-b p-2 flex items-center justify-center">
        <Badge variant="outline" className="text-xs">
          {screen.platform === "mobile"
            ? "Мобильная версия"
            : screen.platform === "web"
              ? "Веб версия"
              : "Универсальная версия"}
        </Badge>
      </div>

      <div className="max-h-96 overflow-y-auto">
        {screen.components.length > 0 ? (
          screen.components.map(renderComponent)
        ) : (
          <div className="p-8 text-center text-muted-foreground">
            <div className="text-4xl mb-4">📱</div>
            <p>Экран пуст</p>
            <p className="text-sm">Добавьте компоненты для создания интерфейса</p>
          </div>
        )}
      </div>
    </div>
  )
}
