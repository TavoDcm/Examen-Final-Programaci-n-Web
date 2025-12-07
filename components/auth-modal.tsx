"use client"

import type React from "react"

import { useState } from "react"
import { X, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (isLogin) {
      if (!email || !password) {
        setError("Por favor completa todos los campos")
        return
      }
      // Guardar datos de login en localStorage
      localStorage.setItem("user", JSON.stringify({ email, name: email.split("@")[0] }))
    } else {
      if (!name || !email || !password) {
        setError("Por favor completa todos los campos")
        return
      }
      // Guardar datos de registro en localStorage
      localStorage.setItem("user", JSON.stringify({ email, name }))
    }

    setEmail("")
    setPassword("")
    setName("")
    onClose()
    window.location.reload()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
        {/* Header with gradient */}
        <div className="bg-gradient-to-r from-primary to-accent p-6 relative">
          <h2 className="text-2xl font-bold text-white text-balance">{isLogin ? "Iniciar Sesión" : "Registrarse"}</h2>
          <button onClick={onClose} className="absolute top-4 right-4 p-1 hover:bg-white/20 rounded-full transition">
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Form content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Nombre Completo</label>
              <Input
                type="text"
                placeholder="Tu nombre"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border-primary/30 focus:border-primary"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Correo Electrónico</label>
            <Input
              type="email"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border-primary/30 focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Contraseña</label>
            <Input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border-primary/30 focus:border-primary"
            />
          </div>

          {error && (
            <div className="bg-destructive/10 border border-destructive/30 text-destructive text-sm p-3 rounded-lg">
              {error}
            </div>
          )}

          <Button
            type="submit"
            className="w-full bg-primary text-white hover:bg-primary/90 font-semibold h-11 transition-all hover:shadow-lg"
          >
            {isLogin ? "Iniciar Sesión" : "Registrarse"}
          </Button>

          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-muted-foreground">o</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="w-full text-primary hover:text-primary/80 font-semibold transition"
          >
            {isLogin ? "¿No tienes cuenta? Regístrate" : "¿Ya tienes cuenta? Inicia sesión"}
          </button>
        </form>
      </div>
    </div>
  )
}

export function UserMenu() {
  const [user, setUser] = useState<{ email: string; name: string } | null>(null)

  // Effect to check user on mount
  useState(() => {
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  })

  const handleLogout = () => {
    localStorage.removeItem("user")
    setUser(null)
    window.location.reload()
  }

  if (!user) return null

  return (
    <div className="flex items-center gap-3">
      <div className="flex flex-col items-end">
        <p className="text-sm font-semibold text-foreground">{user.name}</p>
        <p className="text-xs text-muted-foreground">{user.email}</p>
      </div>
      <button onClick={handleLogout} className="p-2 hover:bg-muted rounded-lg transition" title="Cerrar sesión">
        <LogOut className="w-5 h-5 text-primary" />
      </button>
    </div>
  )
}
