import { NextResponse } from "next/server"

// Симуляция аналитических данных
const analyticsData = {
  overview: {
    totalScreens: 24,
    totalComponents: 47,
    totalViews: 12340,
    totalClicks: 5670,
    avgSessionTime: 154,
    conversionRate: 0.125,
  },
  screens: [
    {
      screenId: "1",
      name: "Главная страница",
      views: 1234,
      clicks: 567,
      avgTime: 154,
      conversion: 0.152,
      trend: "+20.1%",
    },
    {
      screenId: "2",
      name: "Каталог товаров",
      views: 987,
      clicks: 432,
      avgTime: 128,
      conversion: 0.128,
      trend: "+15.3%",
    },
    {
      screenId: "3",
      name: "Страница товара",
      views: 756,
      clicks: 234,
      avgTime: 89,
      conversion: 0.089,
      trend: "+8.7%",
    },
    {
      screenId: "4",
      name: "Корзина",
      views: 543,
      clicks: 321,
      avgTime: 67,
      conversion: 0.251,
      trend: "+25.1%",
    },
  ],
  components: [
    {
      type: "button",
      usage: 156,
      clicks: 2340,
      conversion: 0.18,
    },
    {
      type: "search",
      usage: 89,
      clicks: 1890,
      conversion: 0.23,
    },
    {
      type: "product-card",
      usage: 234,
      clicks: 3450,
      conversion: 0.15,
    },
  ],
  timeline: [
    { date: "2024-01-01", views: 1200, clicks: 450 },
    { date: "2024-01-02", views: 1350, clicks: 520 },
    { date: "2024-01-03", views: 1100, clicks: 380 },
    { date: "2024-01-04", views: 1450, clicks: 600 },
    { date: "2024-01-05", views: 1600, clicks: 720 },
    { date: "2024-01-06", views: 1800, clicks: 850 },
    { date: "2024-01-07", views: 2100, clicks: 980 },
  ],
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const type = searchParams.get("type") || "overview"
  const period = searchParams.get("period") || "7d"

  // Симуляция задержки сети
  await new Promise((resolve) => setTimeout(resolve, 100))

  switch (type) {
    case "overview":
      return NextResponse.json({
        success: true,
        data: analyticsData.overview,
        period,
      })

    case "screens":
      return NextResponse.json({
        success: true,
        data: analyticsData.screens,
        period,
      })

    case "components":
      return NextResponse.json({
        success: true,
        data: analyticsData.components,
        period,
      })

    case "timeline":
      return NextResponse.json({
        success: true,
        data: analyticsData.timeline,
        period,
      })

    default:
      return NextResponse.json(
        {
          success: false,
          error: "Неизвестный тип аналитики",
        },
        { status: 400 },
      )
  }
}
