"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { ProductDialog } from "@/components/product-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { Plus, Search, MoreVertical, Pencil, Trash2 } from "lucide-react"

interface Product {
  id: number
  name: string
  category: string
  price: number
  stock: number
  description: string
  status: "active" | "inactive"
}

const initialProducts: Product[] = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    category: "สมาร์ทโฟน",
    price: 42900,
    stock: 45,
    description: "สมาร์ทโฟนรุ่นใหม่ล่าสุด",
    status: "active",
  },
  {
    id: 2,
    name: "MacBook Air M3",
    category: "คอมพิวเตอร์",
    price: 44900,
    stock: 32,
    description: "โน้ตบุ๊กสำหรับการทำงาน",
    status: "active",
  },
  {
    id: 3,
    name: "AirPods Pro",
    category: "อุปกรณ์เสริม",
    price: 8990,
    stock: 120,
    description: "หูฟังไร้สายตัดเสียงรบกวน",
    status: "active",
  },
  {
    id: 4,
    name: "iPad Pro",
    category: "แท็บเล็ต",
    price: 35900,
    stock: 8,
    description: "แท็บเล็ตสำหรับมืออาชีพ",
    status: "active",
  },
]

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>(initialProducts)
  const [searchQuery, setSearchQuery] = useState("")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const handleAddProduct = (product: Product) => {
    if (editingProduct) {
      setProducts(products.map((p) => (p.id === editingProduct.id ? { ...product, id: p.id } : p)))
      setEditingProduct(null)
    } else {
      const newProduct = { ...product, id: products.length + 1 }
      setProducts([...products, newProduct])
    }
  }

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product)
    setDialogOpen(true)
  }

  const handleDeleteProduct = (id: number) => {
    setProducts(products.filter((p) => p.id !== id))
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="flex-1 lg:ml-64 p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight mb-2">จัดการสินค้า</h1>
          <p className="text-muted-foreground">เพิ่ม แก้ไข และจัดการสินค้าทั้งหมดของคุณ</p>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="ค้นหาสินค้า..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button
            onClick={() => {
              setEditingProduct(null)
              setDialogOpen(true)
            }}
          >
            <Plus className="mr-2 h-4 w-4" />
            เพิ่มสินค้า
          </Button>
        </div>

        {/* Products Table */}
        <div className="border rounded-lg bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>สินค้า</TableHead>
                <TableHead>หมวดหมู่</TableHead>
                <TableHead>ราคา</TableHead>
                <TableHead>คงเหลือ</TableHead>
                <TableHead>สถานะ</TableHead>
                <TableHead className="text-right">จัดการ</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>{product.category}</TableCell>
                  <TableCell>฿{product.price.toLocaleString()}</TableCell>
                  <TableCell>
                    <span className={product.stock < 10 ? "text-orange-600 font-medium" : ""}>{product.stock} ชิ้น</span>
                  </TableCell>
                  <TableCell>
                    <Badge variant={product.status === "active" ? "default" : "secondary"}>
                      {product.status === "active" ? "พร้อมขาย" : "ไม่พร้อมขาย"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEditProduct(product)}>
                          <Pencil className="mr-2 h-4 w-4" />
                          แก้ไข
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDeleteProduct(product.id)} className="text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" />
                          ลบ
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">ไม่พบสินค้าที่ค้นหา</p>
          </div>
        )}
      </main>

      <ProductDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSubmit={handleAddProduct}
        product={editingProduct}
      />
    </div>
  )
}
