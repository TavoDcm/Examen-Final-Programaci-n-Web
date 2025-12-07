import { Eye } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Eye className="w-6 h-6" />
              <span className="text-lg font-semibold">Visión Clara</span>
            </div>
            <p className="text-sm opacity-75">Tu salud visual es nuestra prioridad</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Servicios</h4>
            <ul className="space-y-2 text-sm opacity-75">
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Examen Visual
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Lentes
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Monturas
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Empresa</h4>
            <ul className="space-y-2 text-sm opacity-75">
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Sobre Nosotros
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Carreras
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm opacity-75">
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Privacidad
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Términos
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-100 transition">
                  Cookies
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8">
          <p className="text-center text-sm opacity-75">© 2025 Óptica Visión Clara. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
