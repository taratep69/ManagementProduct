"use client"

import { Sidebar } from "@/components/sidebar"
import { StatsCard } from "@/components/stats-card"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, Tag, TrendingUp, ShoppingCart, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const salesData = [
  { name: "ม.ค.", sales: 4000, revenue: 2400 },
  { name: "ก.พ.", sales: 3000, revenue: 1398 },
  { name: "มี.ค.", sales: 2000, revenue: 9800 },
  { name: "เม.ย.", sales: 2780, revenue: 3908 },
  { name: "พ.ค.", sales: 1890, revenue: 4800 },
  { name: "มิ.ย.", sales: 2390, revenue: 3800 },
]

const recentProducts = [
  { id: 1, name: "iPhone 15 Pro", category: "สมาร์ทโฟน", price: "฿42,900", status: "active" },
  { id: 2, name: "MacBook Air M3", category: "คอมพิวเตอร์", price: "฿44,900", status: "active" },
  { id: 3, name: "AirPods Pro", category: "อุปกรณ์เสริม", price: "฿8,990", status: "active" },
  { id: 4, name: "iPad Pro", category: "แท็บเล็ต", price: "฿35,900", status: "low-stock" },
]

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="flex-1 lg:ml-64 p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Dashboard</h1>
          <p className="text-muted-foreground">ภาพรวมการดำเนินงานและสถิติสำคัญของคุณ</p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <StatsCard
            title="สินค้าทั้งหมด"
            value="142"
            description="สินค้าในระบบ"
            icon={Package}
            trend={{ value: "+12%", positive: true }}
          />
          <StatsCard
            title="โปรโมชั่นที่ใช้งานอยู่"
            value="8"
            description="แคมเปญที่กำลังดำเนินการ"
            icon={Tag}
            trend={{ value: "+3", positive: true }}
          />
          <StatsCard
            title="ยอดขายรวม"
            value="฿1,245,890"
            description="เดือนนี้"
            icon={TrendingUp}
            trend={{ value: "+18%", positive: true }}
          />
          <StatsCard
            title="คำสั่งซื้อ"
            value="1,284"
            description="เดือนนี้"
            icon={ShoppingCart}
            trend={{ value: "-5%", positive: false }}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-2 mb-8">
          {/* Sales Chart */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>ยอดขายรายเดือน</CardTitle>
              <CardDescription>ภาพรวมยอดขาย 6 เดือนล่าสุด</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="name" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    dot={{ fill: "hsl(var(--primary))" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Revenue Chart */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>รายได้</CardTitle>
              <CardDescription>เปรียบเทียบรายได้รายเดือน</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="name" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="sales" fill="hsl(var(--accent))" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Recent Products */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>สินค้าล่าสุด</CardTitle>
            <CardDescription>สินค้าที่เพิ่มเข้ามาล่าสุดในระบบ</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="font-medium">{product.name}</div>
                    <div className="text-sm text-muted-foreground">{product.category}</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="font-semibold">{product.price}</div>
                      <div className={`text-xs ${product.status === "active" ? "text-green-600" : "text-orange-600"}`}>
                        {product.status === "active" ? "พร้อมขาย" : "สต็อกต่ำ"}
                      </div>
                    </div>
                    {product.status === "active" ? (
                      <ArrowUpRight className="h-4 w-4 text-green-600" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4 text-orange-600" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
