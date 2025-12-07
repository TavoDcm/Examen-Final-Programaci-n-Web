"use client"

import { ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/use-cart"
import { useState } from "react"

const products = [
  {
    id: 1,
    name: "Lentes Premium UV",
    category: "Protección",
    price: "$180",
    image: "/modern-glasses-frames-premium.jpg",
  },
  {
    id: 2,
    name: "Monturas Clásicas",
    category: "Estilo",
    price: "$120",
    image: "/classic-eyeglasses-frame.jpg",
  },
  {
    id: 3,
    name: "Gafas de Sol",
    category: "Accesorios",
    price: "$150",
    image: "/sunglasses-fashion-style.jpg",
  },
  {
    id: 4,
    name: "Lentes Progresivas",
    category: "Tecnología",
    price: "$280",
    image: "/progressive-lens-glasses.jpg",
  },
]

export function Products() {
  const { addItem } = useCart()
  const [addedId, setAddedId] = useState<number | null>(null)

  const handleAddToCart = (product: (typeof products)[0]) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    })
    setAddedId(product.id)
    setTimeout(() => setAddedId(null), 2000)
  }

  return (
    <section id="products" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-foreground mb-4">Nuestros Productos</h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Descubre nuestra selección de lentes y monturas de calidad premium
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group rounded-lg overflow-hidden border border-blue-200 hover:border-blue-400 transition bg-white shadow-sm hover:shadow-md"
            >
              <div className="relative overflow-hidden bg-muted h-48">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="p-4 space-y-3">
                <p className="text-xs text-blue-600 font-semibold">{product.category}</p>
                <h3 className="text-lg font-semibold text-foreground">{product.name}</h3>
                <p className="text-blue-600 text-lg font-bold">{product.price}</p>
                <Button
                  onClick={() => handleAddToCart(product)}
                  className={`w-full transition-all ${
                    addedId === product.id ? "bg-green-500 text-white" : "bg-blue-600 text-white hover:bg-blue-700"
                  }`}
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  {addedId === product.id ? "Agregado ✓" : "Agregar al Carrito"}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
