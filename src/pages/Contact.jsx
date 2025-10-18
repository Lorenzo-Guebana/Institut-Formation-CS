import React from 'react'

export default function Contact() {
  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">Contactez-nous</h2>

      <div className="bg-white p-6 rounded shadow-sm max-w-2xl">
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Nom</label>
            <input className="mt-1 block w-full border rounded px-3 py-2" placeholder="Votre nom" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input className="mt-1 block w-full border rounded px-3 py-2" placeholder="votre@exemple.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Message</label>
            <textarea className="mt-1 block w-full border rounded px-3 py-2" rows="4" />
          </div>
          <div>
            <button className="bg-indigo-700 text-white px-4 py-2 rounded">Envoyer</button>
          </div>
        </form>
      </div>
    </section>
  )
}
