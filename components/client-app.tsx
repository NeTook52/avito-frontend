"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Heart, Star, MapPin, Filter, Grid, List, Smartphone, Monitor } from "lucide-react"

interface ClientAppProps {
  platform: "mobile" | "web"
}

export function ClientApp({ platform }: ClientAppProps) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [searchQuery, setSearchQuery] = useState("")

  // Симуляция данных товаров
  const products = [
    {
      id: 1,
      title: "iPhone 15 Pro Max 256GB",
      price: "120 000 ₽",
      location: "Москва, Центр",
      rating: 4.8,
      reviews: 124,
      image: "/iphone-15-pro-max.png",
      category: "Телефоны",
      isNew: true,
    },
    {
      id: 2,
      title: 'MacBook Air M2 13"',
      price: "95 000 ₽",
      location: "Санкт-Петербург",
      rating: 4.9,
      reviews: 89,
      image: "/macbook-air-m2.png",
      category: "Ноутбуки",
      isNew: false,
    },
    {
      id: 3,
      title: "Toyota Camry 2020",
      price: "2 500 000 ₽",
      location: "Москва, СВАО",
      rating: 4.6,
      reviews: 45,
      image: "/toyota-camry-2020.png",
      category: "Автомобили",
      isNew: false,
    },
    {
      id: 4,
      title: "2-к квартира, 65 м²",
      price: "12 000 000 ₽",
      location: "Москва, Арбат",
      rating: 4.7,
      reviews: 23,
      image: "/modern-apartment.png",
      category: "Недвижимость",
      isNew: true,
    },
  ]

  const categories = [
    { name: "Автомобили", icon: "🚗", count: 1234 },
    { name: "Недвижимость", icon: "🏠", count: 567 },
    { name: "Электроника", icon: "📱", count: 890 },
    { name: "Одежда", icon: "👕", count: 456 },
    { name: "Дом и сад", icon: "🏡", count: 234 },
    { name: "Работа", icon: "💼", count: 678 },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
            {platform === "mobile" ? <Smartphone className="w-6 h-6" /> : <Monitor className="w-6 h-6" />}
            {platform === "mobile" ? "Мобильное приложение" : "Веб-приложение"}
          </h2>
          <p className="text-muted-foreground">Демонстрация клиентского приложения с backend-driven UI</p>
        </div>
        <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
          Реальное время
        </Badge>
      </div>

      {/* App Container */}
      <Card className="overflow-hidden">
        <CardHeader className="bg-primary text-primary-foreground">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl">Avito</CardTitle>
              <CardDescription className="text-primary-foreground/80">Найдите всё что нужно</CardDescription>
            </div>
            <div className="text-2xl">🛍️</div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          {/* Search Section */}
          <div className="p-4 bg-card border-b">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Что ищете?"
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  Фильтры
                </Button>
                <Button variant="outline" size="sm">
                  Москва
                </Button>
              </div>

              <div className="flex gap-1">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                >
                  <Grid className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          <Tabs defaultValue="catalog" className="w-full">
            <TabsList className="grid w-full grid-cols-3 rounded-none border-b">
              <TabsTrigger value="catalog">Каталог</TabsTrigger>
              <TabsTrigger value="categories">Категории</TabsTrigger>
              <TabsTrigger value="favorites">Избранное</TabsTrigger>
            </TabsList>

            <TabsContent value="catalog" className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Рекомендации для вас</h3>
                <Badge variant="outline">{products.length} товаров</Badge>
              </div>

              <div
                className={`grid gap-4 ${
                  viewMode === "grid"
                    ? platform === "mobile"
                      ? "grid-cols-1"
                      : "grid-cols-2 lg:grid-cols-3"
                    : "grid-cols-1"
                }`}
              >
                {products.map((product) => (
                  <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                    <div className="relative">
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.title}
                        className="w-full h-48 object-cover"
                      />
                      {product.isNew && (
                        <Badge className="absolute top-2 left-2 bg-secondary text-secondary-foreground">Новое</Badge>
                      )}
                      <Button variant="ghost" size="sm" className="absolute top-2 right-2 bg-white/80 hover:bg-white">
                        <Heart className="w-4 h-4" />
                      </Button>
                    </div>

                    <CardContent className="p-4">
                      <div className="space-y-2">
                        <Badge variant="outline" className="text-xs">
                          {product.category}
                        </Badge>
                        <h4 className="font-semibold text-foreground line-clamp-2">{product.title}</h4>
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold text-primary">{product.price}</span>
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <MapPin className="w-3 h-3 mr-1" />
                          {product.location}
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`w-3 h-3 ${
                                  star <= Math.floor(product.rating)
                                    ? "fill-yellow-400 text-yellow-400"
                                    : "text-gray-300"
                                }`}
                              />
                            ))}
                            <span className="text-xs text-muted-foreground ml-1">({product.reviews})</span>
                          </div>
                          <Button size="sm" className="bg-primary hover:bg-primary/90">
                            Связаться
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="categories" className="p-4">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Все категории</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {categories.map((category) => (
                    <Card
                      key={category.name}
                      className="p-4 text-center cursor-pointer hover:shadow-md transition-shadow"
                    >
                      <div className="text-3xl mb-2">{category.icon}</div>
                      <h4 className="font-medium text-foreground">{category.name}</h4>
                      <p className="text-sm text-muted-foreground">{category.count} объявлений</p>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="favorites" className="p-4">
              <div className="text-center py-8">
                <div className="text-4xl mb-4">💝</div>
                <h3 className="text-lg font-semibold mb-2">Избранное пусто</h3>
                <p className="text-muted-foreground mb-4">Добавляйте понравившиеся товары в избранное</p>
                <Button>Перейти к каталогу</Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Configuration Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Информация о конфигурации</CardTitle>
          <CardDescription>Текущие настройки экрана получены с сервера</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <strong>Платформа:</strong> {platform}
            </div>
            <div>
              <strong>Версия API:</strong> v3.0
            </div>
            <div>
              <strong>Последнее обновление:</strong> {new Date().toLocaleString("ru-RU")}
            </div>
            <div>
              <strong>Компонентов на экране:</strong> 12
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
