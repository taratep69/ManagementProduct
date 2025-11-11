"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { PromotionDialog } from "@/components/promotion-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { Plus, Search, MoreVertical, Pencil, Trash2, Calendar, Percent, Tag, Package } from "lucide-react"

interface Promotion {
  id: number
  name: string
  code: string
  discount: number
  discountType: "percentage" | "fixed"
  startDate: string
  endDate: string
  description: string
  status: "active" | "inactive" | "scheduled"
  usageCount?: number
  applicableProducts: number[]
  applyToAllProducts: boolean
}

const initialPromotions: Promotion[] = [
  {
    id: 1,
    name: "ลดราคาต้อนรับปีใหม่",
    code: "NEWYEAR2024",
    discount: 20,
    discountType: "percentage",
    startDate: "2024-12-20",
    endDate: "2025-01-10",
    description: "ส่วนลดพิเศษต้อนรับปีใหม่ 20%",
    status: "active",
    usageCount: 142,
    applicableProducts: [],
    applyToAllProducts: true,
  },
  {
    id: 2,
    name: "ลดราคาสินค้าหมวดโทรศัพท์",
    code: "PHONE500",
    discount: 500,
    discountType: "fixed",
    startDate: "2024-11-01",
    endDate: "2025-01-31",
    description: "ส่วนลด 500 บาท สำหรับสมาร์ทโฟนทุกรุ่น",
    status: "active",
    usageCount: 89,
    applicableProducts: [1],
    applyToAllProducts: false,
  },
  {
    id: 3,
    name: "โปรโมชั่นวันวาเลนไทน์",
    code: "VALENTINE2025",
    discount: 15,
    discountType: "percentage",
    startDate: "2025-02-10",
    endDate: "2025-02-14",
    description: "ส่วนลดพิเศษสำหรับวันวาเลนไทน์",
    status: "scheduled",
    usageCount: 0,
    applicableProducts: [3],
    applyToAllProducts: false,
  },
  {
    id: 4,
    name: "ส่วนลดลูกค้าใหม่",
    code: "WELCOME100",
    discount: 100,
    discountType: "fixed",
    startDate: "2024-01-01",
    endDate: "2024-12-31",
    description: "ส่วนลดสำหรับลูกค้าใหม่ทุกท่าน",
    status: "inactive",
    usageCount: 234,
    applicableProducts: [],
    applyToAllProducts: true,
  },
]

const products = [
  { id: 1, name: "iPhone 15 Pro" },
  { id: 2, name: "MacBook Air M3" },
  { id: 3, name: "AirPods Pro" },
  { id: 4, name: "iPad Pro" },
]

export default function PromotionsPage() {
  const [promotions, setPromotions] = useState<Promotion[]>(initialPromotions)
  const [searchQuery, setSearchQuery] = useState("")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingPromotion, setEditingPromotion] = useState<Promotion | null>(null)

  const filteredPromotions = promotions.filter(
    (promo) =>
      promo.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      promo.code.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleAddPromotion = (promotion: Promotion) => {
    if (editingPromotion) {
      setPromotions(
        promotions.map((p) =>
          p.id === editingPromotion.id ? { ...promotion, id: p.id, usageCount: p.usageCount } : p,
        ),
      )
      setEditingPromotion(null)
    } else {
      const newPromotion = { ...promotion, id: promotions.length + 1, usageCount: 0 }
      setPromotions([...promotions, newPromotion])
    }
  }

  const handleEditPromotion = (promotion: Promotion) => {
    setEditingPromotion(promotion)
    setDialogOpen(true)
  }

  const handleDeletePromotion = (id: number) => {
    setPromotions(promotions.filter((p) => p.id !== id))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "default"
      case "scheduled":
        return "secondary"
      case "inactive":
        return "outline"
      default:
        return "secondary"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "active":
        return "ใช้งานอยู่"
      case "scheduled":
        return "กำหนดเวลา"
      case "inactive":
        return "ปิดการใช้งาน"
      default:
        return status
    }
  }

  const getProductNames = (productIds: number[]) => {
    return productIds.map((id) => products.find((p) => p.id === id)?.name).filter(Boolean)
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="flex-1 lg:ml-64 p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight mb-2">จัดการโปรโมชั่น</h1>
          <p className="text-muted-foreground">สร้างและจัดการส่วนลดและโปรโมชั่นที่ผูกกับสินค้า</p>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="ค้นหาโปรโมชั่น..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button
            onClick={() => {
              setEditingPromotion(null)
              setDialogOpen(true)
            }}
          >
            <Plus className="mr-2 h-4 w-4" />
            สร้างโปรโมชั่น
          </Button>
        </div>

        {/* Promotions Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPromotions.map((promo) => (
            <Card key={promo.id} className="border-border/50 hover:border-primary/50 transition-colors">
              <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-3">
                <div className="space-y-1 flex-1">
                  <CardTitle className="text-lg leading-tight text-balance">{promo.name}</CardTitle>
                  <Badge variant={getStatusColor(promo.status)} className="mt-2">
                    {getStatusText(promo.status)}
                  </Badge>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="-mr-2 -mt-2">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => handleEditPromotion(promo)}>
                      <Pencil className="mr-2 h-4 w-4" />
                      แก้ไข
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleDeletePromotion(promo.id)} className="text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" />
                      ลบ
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50">
                  <Tag className="h-4 w-4 text-muted-foreground" />
                  <code className="text-sm font-mono font-semibold">{promo.code}</code>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-muted-foreground text-xs">
                      <Percent className="h-3.5 w-3.5" />
                      <span>ส่วนลด</span>
                    </div>
                    <div className="text-lg font-bold text-accent">
                      {promo.discountType === "percentage" ? `${promo.discount}%` : `฿${promo.discount}`}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-muted-foreground text-xs">การใช้งาน</div>
                    <div className="text-lg font-bold">{promo.usageCount || 0}</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Package className="h-3.5 w-3.5" />
                    <span>สินค้าที่ใช้ได้</span>
                  </div>
                  {promo.applyToAllProducts ? (
                    <Badge variant="outline" className="font-normal">
                      ใช้ได้กับสินค้าทั้งหมด
                    </Badge>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {getProductNames(promo.applicableProducts).map((name, idx) => (
                        <Badge key={idx} variant="secondary" className="font-normal text-xs">
                          {name}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2 text-muted-foreground">
                    <Calendar className="h-4 w-4 mt-0.5 flex-shrink-0" />
                    <div className="leading-relaxed">
                      {new Date(promo.startDate).toLocaleDateString("th-TH", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}{" "}
                      -{" "}
                      {new Date(promo.endDate).toLocaleDateString("th-TH", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </div>
                  </div>
                  {promo.description && (
                    <CardDescription className="leading-relaxed text-pretty">{promo.description}</CardDescription>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredPromotions.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">ไม่พบโปรโมชั่นที่ค้นหา</p>
          </div>
        )}
      </main>

      <PromotionDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSubmit={handleAddPromotion}
        promotion={editingPromotion}
      />
    </div>
  )
}
