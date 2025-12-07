import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="pt-24 pb-20 bg-gradient-to-br from-background via-background to-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl lg:text-6xl font-serif text-foreground leading-tight text-balance mb-6">
              Ve el mundo con claridad
            </h1>
            <p className="text-lg text-foreground/70 text-balance mb-8">
              En Óptica Visión Clara ofrecemos las mejores monturas y lentes diseñadas para tu estilo de vida. Servicios
              profesionales y personalizados.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-base">
                Agendar Examen
              </Button>
              <Button
                variant="outline"
                className="px-8 py-6 text-base border-primary text-primary hover:bg-primary/10 bg-transparent"
              >
                Explorar Catálogo
              </Button>
            </div>
          </div>

          <div className="rounded-lg overflow-hidden shadow-xl">
            <img
              src="/woman-wearing-stylish-glasses-outdoors-sunlight.jpg"
              alt="Mujer con lentes de estilo"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
