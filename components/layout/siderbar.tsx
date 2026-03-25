"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { menuByRole } from "@/constants/menu"
import {
  LayoutDashboard,
  FileText,
  Settings,
  BarChart3,
  ClipboardList,
  Database,
  Users,
  Upload
} from "lucide-react"
import LogoLight from "@/components/logo-light"

const icons = {
  dashboard: LayoutDashboard,
  file: FileText,
  settings: Settings,
  chart: BarChart3,
  clipboard: ClipboardList,
  database: Database,
  users: Users,
  upload: Upload
}

export default function Sidebar({ role }: { role: keyof typeof menuByRole }) {
  const pathname = usePathname()
  const menu = menuByRole[role]

  return (
    <aside className="w-64 bg-[#1C1F3A] text-white flex flex-col justify-between p-4">
      
      {/* TOP */}
      <div>
        <div className="mb-6">
          <LogoLight className="w-40 h-auto" />
        </div>

        {/* USER */}
        <div className="bg-[#2A2D4A] p-3 rounded mb-6">
          <p className="text-sm font-semibold">Usuário</p>
          <p className="text-xs text-gray-300">{role}</p>
        </div>

        {/* MENU */}
        <nav className="space-y-2">
          {menu.map((item) => {
            const Icon = icons[item.icon as keyof typeof icons]
            const isActive = pathname === item.path

            return (
              <Link
                key={item.label}
                href={item.path}
                className={`flex items-center gap-2 w-full px-3 py-2 rounded transition ${
                  isActive
                    ? "bg-orange-500"
                    : "hover:bg-[#2A2D4A]"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            )
          })}
        </nav>
      </div>

      {/* BOTTOM */}
      <button className="text-sm opacity-70 hover:opacity-100">
        Sair
      </button>
    </aside>
  )
}