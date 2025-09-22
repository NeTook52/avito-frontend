"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ComponentLibrary } from "@/components/component-library"
import { ScreenPreview } from "@/components/screen-preview"
import { Plus, Save, Eye, Settings, Layers } from "lucide-react"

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

export function AdminPanel() {
  const [screens, setScreens] = useState<Screen[]>([
    {
      id: "1",
      name: "Главная страница",
      platform: "all",
      status: "published",
      components: [
        {
          id: "header-1",
          type: "header",
          props: { title: "Добро пожаловать в Avito", subtitle: "Найдите всё что нужно" },
        },
        {
          id: "search-1",
          type: "search",
          props: { placeholder: "Что ищете?" },
        },
        {
          id: "categories-1",
          type: "categories",
          props: { title: "Популярные категории" },
        },
      ],
    },
    {
      id: "2",
      name: "Страница товара",
      platform: "mobile",
      status: "draft",
      components: [
        {
          id: "product-1",
          type: "product-card",
          props: { title: "iPhone 15 Pro", price: "120 000 ₽", location: "Москва" },
        },
      ],
    },
  ])

  const [selectedScreen, setSelectedScreen] = useState<Screen | null>(screens[0])
  const [activeTab, setActiveTab] = useState("screens")

  const handleSaveScreen = () => {
    if (selectedScreen) {
      setScreens((prev) => prev.map((screen) => (screen.id === selectedScreen.id ? selectedScreen : screen)))
    }
  }

  const handleCreateScreen = () => {
    const newScreen: Screen = {
      id: Date.now().toString(),
      name: "Новый экран",
      platform: "all",
      status: "draft",
      components: [],
    }
    setScreens((prev) => [...prev, newScreen])
    setSelectedScreen(newScreen)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Административная панель</h2>
          <p className="text-muted-foreground">Управление UI экранами и компонентами</p>
        </div>
        <Button onClick={handleCreateScreen} className="bg-primary hover:bg-primary/90">
          <Plus className="w-4 h-4 mr-2" />
          Создать экран
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="screens" className="flex items-center gap-2">
            <Layers className="w-4 h-4" />
            Экраны
          </TabsTrigger>
          <TabsTrigger value="components" className="flex items-center gap-2">
            <Settings className="w-4 h-4" />
            Компоненты
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center gap-2">
            <Eye className="w-4 h-4" />
            Аналитика
          </TabsTrigger>
        </TabsList>

        <TabsContent value="screens" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Screen List */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Список экранов</CardTitle>
                <CardDescription>Выберите экран для редактирования</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {screens.map((screen) => (
                  <div
                    key={screen.id}
                    className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                      selectedScreen?.id === screen.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                    onClick={() => setSelectedScreen(screen)}
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-foreground">{screen.name}</h4>
                      <Badge variant={screen.status === "published" ? "default" : "secondary"}>
                        {screen.status === "published" ? "Опубликован" : "Черновик"}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      Платформа: {screen.platform === "all" ? "Все" : screen.platform}
                    </p>
                    <p className="text-sm text-muted-foreground">Компонентов: {screen.components.length}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Screen Editor */}
            {selectedScreen && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Редактор экрана</CardTitle>
                  <CardDescription>Настройка выбранного экрана</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="screen-name">Название экрана</Label>
                    <Input
                      id="screen-name"
                      value={selectedScreen.name}
                      onChange={(e) =>
                        setSelectedScreen({
                          ...selectedScreen,
                          name: e.target.value,
                        })
                      }
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="platform">Платформа</Label>
                    <Select
                      value={selectedScreen.platform}
                      onValueChange={(value: "mobile" | "web" | "all") =>
                        setSelectedScreen({
                          ...selectedScreen,
                          platform: value,
                        })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Все платформы</SelectItem>
                        <SelectItem value="mobile">Мобильные</SelectItem>
                        <SelectItem value="web">Веб</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Компоненты экрана</Label>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {selectedScreen.components.map((component) => (
                        <div key={component.id} className="p-2 bg-muted rounded border">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">{component.type}</span>
                            <Button variant="ghost" size="sm">
                              <Settings className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button onClick={handleSaveScreen} className="flex-1">
                      <Save className="w-4 h-4 mr-2" />
                      Сохранить
                    </Button>
                    <Button variant="outline">
                      <Eye className="w-4 h-4 mr-2" />
                      Предпросмотр
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Screen Preview */}
            {selectedScreen && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Предпросмотр</CardTitle>
                  <CardDescription>Как будет выглядеть экран</CardDescription>
                </CardHeader>
                <CardContent>
                  <ScreenPreview screen={selectedScreen} />
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        <TabsContent value="components">
          <ComponentLibrary />
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Просмотры экранов</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary">1,234</div>
                <p className="text-xs text-muted-foreground">+20.1% от прошлой недели</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Клики по кнопкам</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-secondary">567</div>
                <p className="text-xs text-muted-foreground">+15.3% от прошлой недели</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Время на экране</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-accent">2:34</div>
                <p className="text-xs text-muted-foreground">Среднее время</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Конверсия</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-chart-2">12.5%</div>
                <p className="text-xs text-muted-foreground">+2.1% от прошлой недели</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Популярные экраны</CardTitle>
              <CardDescription>Самые просматриваемые экраны за последнюю неделю</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "Главная страница", views: 1234, conversion: "15.2%" },
                  { name: "Каталог товаров", views: 987, conversion: "12.8%" },
                  { name: "Страница товара", views: 756, conversion: "8.9%" },
                  { name: "Корзина", views: 543, conversion: "25.1%" },
                ].map((screen, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <h4 className="font-medium text-foreground">{screen.name}</h4>
                      <p className="text-sm text-muted-foreground">{screen.views} просмотров</p>
                    </div>
                    <Badge variant="secondary">{screen.conversion}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
