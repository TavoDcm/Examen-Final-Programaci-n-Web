import { Button } from "@/components/ui/button"
import { Phone, Mail, MapPin } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-serif text-foreground mb-8">Contáctanos</h2>
            <p className="text-lg text-foreground/70 mb-12">
              ¿Tienes preguntas o quieres agendar tu cita? Nos encantaría escucharte.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4">
                <Phone className="w-6 h-6 text-primary flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">Teléfono</p>
                  <p className="text-foreground/60">+34 912 345 678</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Mail className="w-6 h-6 text-primary flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">Email</p>
                  <p className="text-foreground/60">info@visionclara.com</p>
                </div>
              </div>
              <div className="flex gap-4">
                <MapPin className="w-6 h-6 text-primary flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground">Ubicación</p>
                  <p className="text-foreground/60">Calle Principal 123, Madrid</p>
                </div>
              </div>
            </div>
          </div>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Tu nombre"
              className="w-full px-4 py-3 bg-secondary text-foreground placeholder:text-foreground/50 rounded-lg border border-border focus:outline-none focus:border-primary transition"
            />
            <input
              type="email"
              placeholder="Tu email"
              className="w-full px-4 py-3 bg-secondary text-foreground placeholder:text-foreground/50 rounded-lg border border-border focus:outline-none focus:border-primary transition"
            />
            <textarea
              placeholder="Tu mensaje"
              rows={5}
              className="w-full px-4 py-3 bg-secondary text-foreground placeholder:text-foreground/50 rounded-lg border border-border focus:outline-none focus:border-primary transition resize-none"
            />
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-6 text-base">
              Enviar Mensaje
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
