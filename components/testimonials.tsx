const testimonials = [
  {
    text: "Excelente atención y calidad en los lentes. Me siento muy satisfecho con mi compra.",
    author: "Carlos M.",
    role: "Cliente Regular",
  },
  {
    text: "Los profesionales fueron muy atentos al explicarme todas las opciones disponibles.",
    author: "María G.",
    role: "Cliente",
  },
  {
    text: "Desde el primer día con mis lentes progresivos veo y me siento mejor. Muy recomendado.",
    author: "Juan P.",
    role: "Cliente Premium",
  },
]

export function Testimonials() {
  return (
    <section className="py-20 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-foreground mb-4">Lo que dicen nuestros clientes</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.author} className="bg-card rounded-lg p-8 border border-border">
              <p className="text-lg text-foreground/80 mb-4 italic">"{testimonial.text}"</p>
              <p className="font-semibold text-foreground">{testimonial.author}</p>
              <p className="text-sm text-foreground/60">{testimonial.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
