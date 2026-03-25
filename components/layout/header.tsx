"use client"

import { Bell } from "lucide-react"

export default function Header() {
  return (
    <header className="flex items-center justify-between bg-white px-6 py-4 border-b">
      
      <div>
        <h1 className="font-semibold text-lg">Olá, Usuário</h1>
        <p className="text-sm text-gray-500">
          {new Date().toLocaleDateString("pt-BR", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </p>
      </div>

      <div className="flex items-center gap-4">
        <Bell />
        <input
          placeholder="Buscar"
          className="border rounded px-3 py-1 text-sm"
        />
      </div>

    </header>
  )
}