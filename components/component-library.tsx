"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Plus, Settings } from "lucide-react"

const componentCategories = [
  {
    name: "Основные",
    components: [
      { id: "button", name: "Кнопка", description: "Интерактивная кнопка для действий", icon: "🔘" },
      { id: "input", name: "Поле ввода", description: "Текстовое поле для ввода данных", icon: "📝" },
      { id: "text", name: "Текст", description: "Статический текстовый блок", icon: "📄" },
      { id: "image", name: "Изображение", description: "Отображение картинок", icon: "🖼️" },
    ],
  },
  {
    name: "Навигация",
    components: [
      { id: "header", name: "Заголовок", description: "Шапка экрана с заголовком", icon: "📋" },
      { id: "menu", name: "Меню", description: "Навигационное меню", icon: "☰" },
      { id: "tabs", name: "Вкладки", description: "Переключение между разделами", icon: "📑" },
      { id: "breadcrumb", name: "Хлебные крошки", description: "Навигационная цепочка", icon: "🍞" },
    ],
  },
  {
    name: "Контент",
    components: [
      { id: "card", name: "Карточка", description: "Контейнер для группировки контента", icon: "🃏" },
      { id: "list", name: "Список", description: "Вертикальный список элементов", icon: "📋" },
      { id: "grid", name: "Сетка", description: "Сетка элементов", icon: "⚏" },
      { id: "banner", name: "Баннер", description: "Рекламный или информационный баннер", icon: "🎯" },
    ],
  },
  {
    name: "Формы",
    components: [
      { id: "form", name: "Форма", description: "Контейнер для полей формы", icon: "📝" },
      { id: "select", name: "Выпадающий список", description: "Выбор из списка опций", icon: "📋" },
      { id: "checkbox", name: "Чекбокс", description: "Множественный выбор", icon: "☑️" },
      { id: "radio", name: "Радиокнопка", description: "Единственный выбор из группы", icon: "🔘" },
    ],
  },
]

export function ComponentLibrary() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold text-foreground">Библиотека компонентов</h3>
          <p className="text-muted-foreground">Доступные UI компоненты для создания экранов</p>
        </div>
        <Button variant="outline">
          <Plus className="w-4 h-4 mr-2" />
          Создать компонент
        </Button>
      </div>

      <div className="flex items-center space-x-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input placeholder="Поиск компонентов..." className="pl-10" />
        </div>
        <Badge variant="secondary">47 компонентов</Badge>
      </div>

      <div className="space-y-8">
        {componentCategories.map((category) => (
          <div key={category.name}>
            <h4 className="text-lg font-medium text-foreground mb-4">{category.name}</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {category.components.map((component) => (
                <Card key={component.id} className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="text-2xl">{component.icon}</div>
                      <Button variant="ghost" size="sm">
                        <Settings className="w-3 h-3" />
                      </Button>
                    </div>
                    <CardTitle className="text-base">{component.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm">{component.description}</CardDescription>
                    <div className="mt-3 flex gap-2">
                      <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                        Добавить
                      </Button>
                      <Button size="sm" variant="ghost">
                        Настроить
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
