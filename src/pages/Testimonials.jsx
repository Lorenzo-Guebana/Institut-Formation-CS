import React from 'react'

const testimonials = [
  { id: 1, name: 'Léa Martin', role: 'Analyste SOC', quote: 'La formation m’a permis d’obtenir un emploi en 2 mois.' },
  { id: 2, name: 'Romain Dubois', role: 'Pentester', quote: 'Les exercices pratiques sont très proches de la réalité.' }
]

export default function Testimonials() {
  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">Témoignages d’étudiants</h2>
      <div className="space-y-4">
        {testimonials.map(t => (
          <blockquote key={t.id} className="bg-white p-6 rounded shadow-sm border-l-4 border-indigo-700">
            <p className="text-gray-700">“{t.quote}”</p>
            <footer className="mt-3 text-sm text-gray-500">— {t.name}, {t.role}</footer>
          </blockquote>
        ))}
      </div>
    </section>
  )
}
