import React from 'react'

const courses = [
  { id: 1, title: 'Analyste SOC', length: '12 semaines', level: 'Débutant → Intermédiaire', desc: 'Surveillance, détection et réponse aux incidents.' },
  { id: 2, title: 'Pentesting & Red Team', length: '10 semaines', level: 'Intermédiaire', desc: 'Tests d’intrusion et simulation d’attaques.' },
  { id: 3, title: 'Sécurité Cloud', length: '8 semaines', level: 'Intermédiaire', desc: 'Sécurisation d’environnements cloud (AWS, Azure).' }
]

function CourseCard({ c }) {
  return (
    <article className="bg-white p-6 rounded-lg shadow-sm border">
      <h3 className="text-xl font-semibold text-indigo-700">{c.title}</h3>
      <p className="text-sm text-gray-600 mt-2">{c.desc}</p>
      <div className="mt-4 text-sm text-gray-500">Durée: {c.length} • Niveau: {c.level}</div>
      <button className="mt-4 inline-block bg-indigo-700 text-white px-4 py-2 rounded hover:bg-indigo-800">En savoir plus</button>
    </article>
  )
}

export default function Courses() {
  return (
    <section>
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Nos formations</h2>
        <p className="text-gray-600">Des parcours orientés pratique et emploi.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {courses.map(c => <CourseCard key={c.id} c={c} />)}
      </div>
    </section>
  )
}
