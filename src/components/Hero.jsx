import React from 'react'

export default function Hero() {
  return (
    <div className="bg-indigo-700 text-white rounded-lg p-8">
      <h1 className="text-3xl font-bold">Devenez un expert en cybersécurité</h1>
      <p className="mt-2 max-w-2xl">Formations intensives, encadrement professionnel, et projets réels pour lancer votre carrière en sécurité informatique.</p>
      <div className="mt-4">
        <a href="/formations" className="bg-white text-indigo-700 px-4 py-2 rounded font-medium">Voir les formations</a>
      </div>
    </div>
  )
}
