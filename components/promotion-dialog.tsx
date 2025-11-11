"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { ScrollArea } from "@/components/ui/scroll-area"

interface Product {
  id: number
  name: string
  category: string
  price: number
}

interface Promotion {
  id?: number
  name: string
  code: string
  discount: number
  discountType: "percentage" | "fixed"
  startDate: string
  endDate: string
  description: string
  status: "active" | "inactive" | "scheduled"
  applicableProducts: number[]
  applyToAllProducts: boolean
}

interface PromotionDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (promotion: Promotion) => void
  promotion?: Promotion | null
}

export function PromotionDialog({ open, onOpenChange, onSubmit, promotion }: PromotionDialogProps) {
  const [formData, setFormData] = useState<Promotion>(
    promotion || {
      name: "",
      code: "",
      discount: 0,
      discountType: "percentage",
      startDate: "",
      endDate: "",
      description: "",
      status: "active",
      applicableProducts: [],
      applyToAllProducts: true,
    },
  )

  const [products] = useState<Product[]>([
    { id: 1, name: "iPhone 15 Pro", category: "สมาร์ทโฟน", price: 42900 },
    { id: 2, name: "MacBook Air M3", category: "คอมพิวเตอร์", price: 44900 },
    { id: 3, name: "AirPods Pro", category: "อุปกรณ์เสริม", price: 8990 },
    { id: 4, name: "iPad Pro", category: "แท็บเล็ต", price: 35900 },
  ])

  useEffect(() => {
    if (promotion) {
      setFormData(promotion)
    }
  }, [promotion])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
    onOpenChange(false)
  }

  const toggleProduct = (productId: number) => {
    setFormData((prev) => ({
      ...prev,
      applicableProducts: prev.applicableProducts.includes(productId)
        ? prev.applicableProducts.filter((id) => id !== productId)
        : [...prev.applicableProducts, productId],
    }))
  }

  const toggleApplyToAll = (checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      applyToAllProducts: checked,
      applicableProducts: checked ? [] : prev.applicableProducts,
    }))
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[650px] max-h-[90vh] overflow-y-auto">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{promotion ? "แก้ไขโปรโมชั่น" : "สร้างโปรโมชั่นใหม่"}</DialogTitle>
            <DialogDescription>กรอกรายละเอียดโปรโมชั่นและเลือกสินค้าที่ต้องการใช้ส่วนลด</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">ชื่อโปรโมชั่น</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="ลดราคาพิเศษสิ้นปี"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="code">รหัสโปรโมชั่น</Label>
              <Input
                id="code"
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                placeholder="NEWYEAR2024"
                className="font-mono"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="discountType">ประเภทส่วนลด</Label>
                <Select
                  value={formData.discountType}
                  onValueChange={(value: "percentage" | "fixed") => setFormData({ ...formData, discountType: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="percentage">เปอร์เซ็นต์ (%)</SelectItem>
                    <SelectItem value="fixed">จำนวนเงิน (฿)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="discount">ส่วนลด {formData.discountType === "percentage" ? "(%)" : "(฿)"}</Label>
                <Input
                  id="discount"
                  type="number"
                  value={formData.discount}
                  onChange={(e) => setFormData({ ...formData, discount: Number.parseFloat(e.target.value) })}
                  placeholder={formData.discountType === "percentage" ? "10" : "500"}
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="startDate">วันที่เริ่มต้น</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="endDate">วันที่สิ้นสุด</Label>
                <Input
                  id="endDate"
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="grid gap-3 border rounded-lg p-4 bg-muted/30">
              <div className="flex items-center justify-between">
                <Label className="text-base font-semibold">สินค้าที่ใช้โปรโมชั่น</Label>
                <div className="flex items-center gap-2">
                  <Checkbox id="applyToAll" checked={formData.applyToAllProducts} onCheckedChange={toggleApplyToAll} />
                  <label
                    htmlFor="applyToAll"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    ใช้กับสินค้าทั้งหมด
                  </label>
                </div>
              </div>

              {!formData.applyToAllProducts && (
                <ScrollArea className="h-[200px] rounded-md border p-3 bg-background">
                  <div className="space-y-3">
                    {products.map((product) => (
                      <div key={product.id} className="flex items-start gap-3 p-2 rounded hover:bg-muted/50">
                        <Checkbox
                          id={`product-${product.id}`}
                          checked={formData.applicableProducts.includes(product.id)}
                          onCheckedChange={() => toggleProduct(product.id)}
                        />
                        <div className="flex-1 space-y-0.5">
                          <label
                            htmlFor={`product-${product.id}`}
                            className="text-sm font-medium leading-none cursor-pointer"
                          >
                            {product.name}
                          </label>
                          <p className="text-xs text-muted-foreground">
                            {product.category} • ฿{product.price.toLocaleString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              )}

              {!formData.applyToAllProducts && formData.applicableProducts.length > 0 && (
                <p className="text-xs text-muted-foreground">เลือกแล้ว {formData.applicableProducts.length} รายการ</p>
              )}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="description">รายละเอียด</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="เงื่อนไขและรายละเอียดเพิ่มเติม..."
                rows={3}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="status">สถานะ</Label>
              <Select
                value={formData.status}
                onValueChange={(value: "active" | "inactive" | "scheduled") =>
                  setFormData({ ...formData, status: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">ใช้งานอยู่</SelectItem>
                  <SelectItem value="scheduled">กำหนดเวลา</SelectItem>
                  <SelectItem value="inactive">ปิดการใช้งาน</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              ยกเลิก
            </Button>
            <Button type="submit">บันทึก</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
