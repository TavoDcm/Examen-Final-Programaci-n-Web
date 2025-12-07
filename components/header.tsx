"use client"

import React from "react"

import { useState } from "react"
import { Eye, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AppointmentModal } from "@/components/appointment-modal"
import { AuthModal, UserMenu } from "@/components/auth-modal"
import { CartModal } from "@/components/cart-modal"
import { useCart } from "@/hooks/use-cart"

export function Header() {
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false)
  const [isAuthOpen, setIsAuthOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isUserMenuVisible, setIsUserMenuVisible] = useState(false)

  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const { items } = useCart()

  React.useEffect(() => {
    const user = localStorage.getItem("user")
    setIsLoggedIn(!!user)
  }, [])

  const cartCount = items.length

  return (
    <>
      <header className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b-2 border-blue-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Eye className="w-6 h-6 text-blue-600" />
            <span className="text-xl font-semibold text-blue-600">Visión Clara</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-sm text-foreground/70 hover:text-blue-600 transition font-medium">
              Servicios
            </a>
            <a href="#products" className="text-sm text-foreground/70 hover:text-blue-600 transition font-medium">
              Productos
            </a>
            <a href="#contact" className="text-sm text-foreground/70 hover:text-blue-600 transition font-medium">
              Contacto
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {isLoggedIn && (
              <div onClick={() => setIsUserMenuVisible(!isUserMenuVisible)} className="cursor-pointer">
                <UserMenu />
              </div>
            )}

            {!isLoggedIn && (
              <Button
                onClick={() => setIsAuthOpen(true)}
                variant="outline"
                className="border-blue-300 text-blue-600 hover:bg-blue-50"
              >
                Iniciar Sesión
              </Button>
            )}

            <Button
              onClick={() => setIsAppointmentOpen(true)}
              className="bg-blue-600 text-white hover:bg-blue-700 font-semibold transition-all hover:shadow-lg"
            >
              Agendar Cita
            </Button>
          </div>
        </div>
      </header>

      <AppointmentModal isOpen={isAppointmentOpen} onClose={() => setIsAppointmentOpen(false)} />
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  )
}
