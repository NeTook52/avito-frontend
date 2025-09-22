"use client"

import { useState } from "react"
import { AdminPanel } from "@/components/admin-panel"
import { ClientApp } from "@/components/client-app"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Settings, Smartphone, Monitor, BarChart3, Search, MapPin, Heart, ShoppingCart } from "lucide-react"

export default function HomePage() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="min-h-screen bg-background">
      <header className="avito-header border-b border-gray-600">
        
      </header>

      <div className="bg-white border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="flex space-x-1">
                  
                  
                </div>
                <span className="text-2xl font-bold text-foreground">Avito</span>
              </div>

              <div className="flex items-center space-x-2 ml-8">
                
                <div className="flex-1 max-w-2xl">
                  
                </div>
                
              </div>
            </div>

            <div className="flex items-center space-x-2">
              
              
            </div>
          </div>
        </div>
      </div>

      <div className="avito-category-bg border-b border-border">
        
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Обзор
            </TabsTrigger>
            <TabsTrigger value="admin" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Админ панель
            </TabsTrigger>
            <TabsTrigger value="mobile" className="flex items-center gap-2">
              <Smartphone className="w-4 h-4" />
              Мобильное приложение
            </TabsTrigger>
            <TabsTrigger value="web" className="flex items-center gap-2">
              <Monitor className="w-4 h-4" />
              Веб-приложение
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="border border-border">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg font-semibold">Активные экраны</CardTitle>
                  <CardDescription className="text-muted-foreground">Количество настроенных UI экранов</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary">24</div>
                  <p className="text-sm text-muted-foreground mt-2">+3 за последнюю неделю</p>
                </CardContent>
              </Card>

              <Card className="border border-border">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg font-semibold">Компоненты</CardTitle>
                  <CardDescription className="text-muted-foreground">Доступные UI компоненты</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-600">47</div>
                  <p className="text-sm text-muted-foreground mt-2">Кнопки, карточки, формы</p>
                </CardContent>
              </Card>

              <Card className="border border-border">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg font-semibold">Платформы</CardTitle>
                  <CardDescription className="text-muted-foreground">Поддерживаемые платформы</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-blue-600">3</div>
                  <p className="text-sm text-muted-foreground mt-2">Android, iOS, Web</p>
                </CardContent>
              </Card>
            </div>

            <Card className="border border-border">
              <CardHeader>
                <CardTitle className="text-xl font-semibold">Backend-driven UI Framework</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Система управления интерфейсами для быстрого обновления без прохождения модерации сторов
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground flex items-center">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                      Визуальный редактор
                    </h4>
                    <p className="text-sm text-muted-foreground ml-5">
                      Создание экранов через drag & drop интерфейс без программирования
                    </p>
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground flex items-center">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                      Обновления в реальном времени
                    </h4>
                    <p className="text-sm text-muted-foreground ml-5">
                      Изменения применяются мгновенно без перезапуска приложений
                    </p>
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground flex items-center">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                      A/B тестирование
                    </h4>
                    <p className="text-sm text-muted-foreground ml-5">
                      Тестирование различных вариантов интерфейса на разных группах пользователей
                    </p>
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-semibold text-foreground flex items-center">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                      Детальная аналитика
                    </h4>
                    <p className="text-sm text-muted-foreground ml-5">
                      Отслеживание взаимодействий пользователей и эффективности интерфейсов
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="admin">
            <AdminPanel />
          </TabsContent>

          <TabsContent value="mobile">
            <ClientApp platform="mobile" />
          </TabsContent>

          <TabsContent value="web">
            <ClientApp platform="web" />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
