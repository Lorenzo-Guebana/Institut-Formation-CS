import React from 'react'
import Hero from '../components/Hero'

export default function Home() {
  return (
    <section className="space-y-6">
      <Hero />

      <div className="bg-white rounded-lg shadow p-8">
        <h2 className="text-2xl font-bold text-indigo-700">Pourquoi choisir CyberAcademy ?</h2>
        <p className="mt-4 text-gray-700">Formations professionnelles en cybersécurité, conçues pour préparer les étudiants aux défis réels de la sécurité informatique.</p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 border rounded">
            <h3 className="font-semibold">Programme intensif</h3>
            <p className="text-sm text-gray-600">Bootcamp de 12 semaines pour devenir analyste SOC.</p>
          </div>
          <div className="p-4 border rounded">
            <h3 className="font-semibold">Certifications</h3>
            <p className="text-sm text-gray-600">Préparation aux certifications CompTIA, CEH et CISSP.</p>
          </div>
          <div className="p-4 border rounded">
            <h3 className="font-semibold">Projets réels</h3>
            <p className="text-sm text-gray-600">Travail sur des cas pratiques et des environnements simulés.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
