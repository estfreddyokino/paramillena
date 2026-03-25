
import Header from "@/components/layout/header"
import Sidebar from "@/components/layout/siderbar"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // 🔥 depois vem do backend (JWT/session)
  const user = {
    role: "coordinator", // troca aqui pra testar
  } as const

  return (
    <div className="flex h-screen bg-gray-100">
      
      <Sidebar role={user.role} />

      <div className="flex flex-col flex-1">
        <Header />
        <main className="p-6">{children}</main>
      </div>

    </div>
  )
}