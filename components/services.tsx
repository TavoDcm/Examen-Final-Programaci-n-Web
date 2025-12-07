import { Eye, Glasses, Users } from "lucide-react"

const services = [
  {
    icon: Eye,
    title: "Examen Visual",
    description:
      "Evaluación completa de tu visión con tecnología de última generación para diagnosticar con precisión.",
  },
  {
    icon: Glasses,
    title: "Lentes Personalizados",
    description: "Lentes diseñados específicamente para tus necesidades visuales con los mejores materiales.",
  },
  {
    icon: Users,
    title: "Asesoramiento",
    description: "Profesionales certificados que te ayudarán a elegir la montura perfecta para tu estilo.",
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-foreground mb-4">Nuestros Servicios</h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Ofrecemos soluciones integrales para tu salud visual
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className="bg-card rounded-lg p-8 border border-border hover:border-primary/50 transition"
              >
                <Icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
                <p className="text-foreground/70">{service.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
