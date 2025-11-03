import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, Users, Award, Clock } from "lucide-react"

export function StatsSection() {
  const stats = [
    {
      icon: Users,
      value: "500+",
      label: "Estudiantes Activos",
      description: "Confiando en nuestra metodología",
    },
    {
      icon: TrendingUp,
      value: "25%+",
      label: "Ingresantes Medicina",
      description: "La más alta tasa de ingreso",
    },
    {
      icon: Award,
      value: "15+",
      label: "Becas Otorgadas",
      description: "A estudiantes destacados",
    },
    {
      icon: Clock,
      value: "60+",
      label: "Años de Experiencia",
      description: "Formando profesionales",
    },
  ]

  return (
    <section id="stats" className="py-16 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4 text-balance">Resultados que nos respaldan</h2>
          <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
            Más de seis décadas formando a los mejores profesionales del país
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="font-semibold text-card-foreground mb-1">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.description}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
