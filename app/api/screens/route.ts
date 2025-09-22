import { NextResponse } from "next/server"

// Симуляция базы данных экранов
const screens = [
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
    analytics: {
      views: 1234,
      clicks: 567,
      avgTime: 154,
      conversion: 0.125,
    },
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
    analytics: {
      views: 756,
      clicks: 234,
      avgTime: 89,
      conversion: 0.089,
    },
  },
]

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const platform = searchParams.get("platform")
  const status = searchParams.get("status")

  let filteredScreens = screens

  if (platform && platform !== "all") {
    filteredScreens = filteredScreens.filter((screen) => screen.platform === platform || screen.platform === "all")
  }

  if (status) {
    filteredScreens = filteredScreens.filter((screen) => screen.status === status)
  }

  return NextResponse.json({
    success: true,
    data: filteredScreens,
    meta: {
      total: filteredScreens.length,
      timestamp: new Date().toISOString(),
    },
  })
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const newScreen = {
      id: Date.now().toString(),
      name: body.name || "Новый экран",
      platform: body.platform || "all",
      status: "draft",
      components: body.components || [],
      analytics: {
        views: 0,
        clicks: 0,
        avgTime: 0,
        conversion: 0,
      },
    }

    screens.push(newScreen)

    return NextResponse.json({
      success: true,
      data: newScreen,
      message: "Экран успешно создан",
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Ошибка при создании экрана",
      },
      { status: 400 },
    )
  }
}
