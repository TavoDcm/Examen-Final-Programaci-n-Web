"use client"

import type React from "react"

import { useState } from "react"
import { Calendar, Clock, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface AppointmentModalProps {
  isOpen: boolean
  onClose: () => void
}

export function AppointmentModal({ isOpen, onClose }: AppointmentModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    comment: "",
  })
  const [selectedDate, setSelectedDate] = useState<string>("")
  const [selectedTime, setSelectedTime] = useState<string>("")
  const [currentMonth, setCurrentMonth] = useState(new Date())

  if (!isOpen) return null

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleDateSelect = (day: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
    setSelectedDate(date.toISOString().split("T")[0])
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedDate || !selectedTime) {
      alert("Por favor selecciona fecha y hora")
      return
    }
    console.log("Cita agendada:", { ...formData, date: selectedDate, time: selectedTime })
    alert("Cita agendada exitosamente")
    setFormData({ name: "", phone: "", address: "", comment: "" })
    setSelectedDate("")
    setSelectedTime("")
    onClose()
  }

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const daysInMonth = getDaysInMonth(currentMonth)
  const firstDay = getFirstDayOfMonth(currentMonth)
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)
  const emptyDays = Array.from({ length: firstDay }, (_, i) => i)

  const timeSlots = ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17:00"]

  const monthName = currentMonth.toLocaleString("es-ES", { month: "long", year: "numeric" })

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-border bg-gradient-to-r from-primary to-secondary">
          <h2 className="text-2xl font-bold text-primary-foreground">Agendar Cita</h2>
          <button
            onClick={onClose}
            className="text-primary-foreground hover:bg-primary-foreground/10 p-2 rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Personal Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <span className="text-primary">📋</span> Información Personal
            </h3>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Nombre del Paciente *</label>
              <Input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Juan García"
                required
                className="border-2 border-muted focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Número de Teléfono *</label>
              <Input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="+34 612 34 56 78"
                required
                className="border-2 border-muted focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Dirección *</label>
              <Input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="Calle Principal 123, Madrid"
                required
                className="border-2 border-muted focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Comentarios Adicionales</label>
              <textarea
                name="comment"
                value={formData.comment}
                onChange={handleInputChange}
                placeholder="Agrega cualquier información relevante sobre tu cita..."
                rows={3}
                className="w-full px-3 py-2 border-2 border-muted rounded-lg focus:border-primary focus:outline-none resize-none text-foreground bg-input placeholder:text-muted-foreground"
              />
            </div>
          </div>

          {/* Calendar and Time Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Calendar */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <Calendar className="w-5 h-5 text-accent" /> Selecciona Fecha
              </h3>

              <div className="bg-secondary/5 rounded-lg p-4 border-2 border-muted">
                <div className="flex justify-between items-center mb-4">
                  <button
                    type="button"
                    onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
                    className="px-3 py-1 text-sm font-medium text-primary hover:bg-primary/10 rounded-lg transition"
                  >
                    ←
                  </button>
                  <span className="font-semibold text-foreground capitalize">{monthName}</span>
                  <button
                    type="button"
                    onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
                    className="px-3 py-1 text-sm font-medium text-primary hover:bg-primary/10 rounded-lg transition"
                  >
                    →
                  </button>
                </div>

                <div className="grid grid-cols-7 gap-2 mb-2">
                  {["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sab"].map((day) => (
                    <div key={day} className="text-center text-xs font-semibold text-muted-foreground">
                      {day}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-2">
                  {emptyDays.map((_, i) => (
                    <div key={`empty-${i}`} className="aspect-square" />
                  ))}
                  {days.map((day) => {
                    const isSelected =
                      selectedDate ===
                      new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day).toISOString().split("T")[0]
                    const isToday = new Date().getDate() === day && new Date().getMonth() === currentMonth.getMonth()

                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => handleDateSelect(day)}
                        className={`aspect-square rounded-lg font-semibold text-sm transition ${
                          isSelected
                            ? "bg-primary text-primary-foreground"
                            : isToday
                              ? "bg-accent text-accent-foreground"
                              : "bg-muted text-foreground hover:bg-muted/80"
                        }`}
                      >
                        {day}
                      </button>
                    )
                  })}
                </div>
              </div>

              {selectedDate && (
                <div className="text-sm text-accent font-medium">
                  Fecha seleccionada:{" "}
                  {new Date(selectedDate).toLocaleDateString("es-ES", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </div>
              )}
            </div>

            {/* Time Selection */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <Clock className="w-5 h-5 text-accent" /> Selecciona Hora
              </h3>

              <div className="bg-secondary/5 rounded-lg p-4 border-2 border-muted">
                <div className="grid grid-cols-2 gap-3">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setSelectedTime(time)}
                      className={`py-3 px-4 rounded-lg font-medium transition ${
                        selectedTime === time
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-foreground hover:bg-muted/80"
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              {selectedTime && <div className="text-sm text-accent font-medium">Hora seleccionada: {selectedTime}</div>}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4 border-t border-border">
            <Button type="button" onClick={onClose} variant="outline" className="flex-1 bg-transparent">
              Cancelar
            </Button>
            <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
              Confirmar Cita
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
