"use client"

import { useState } from "react"
import { Eye, EyeOff } from "lucide-react"
import BgLeft from "@/components/bg-left"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import Logo from "@/components/logo"
export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">
      
      {/* LEFT SIDE */}
      <div className="hidden md:flex items-center justify-center bg-[#1C1F3A] relative">
        <BgLeft className="absolute inset-0 w-full h-full" />
      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center justify-center bg-gray-100 px-6">
        <div className="w-full max-w-md space-y-6">

          {/* LOGO */}
          <div className="text-center">
            <Logo className="w-[237px] h-[82px]" />
          </div>

          {/* FORM */}
          <div className="space-y-4">

            <div>
              <label className="text-sm text-gray-600">Email ou RGA</label>
              <Input placeholder="johndoe@email.com" />
            </div>

            <div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Senha</span>
                <a href="#" className="text-xs hover:underline">
                  Esqueceu sua senha?
                </a>
              </div>

              {/* INPUT COM OLHO */}
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  className="pr-10"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Checkbox id="remember" />
              <label htmlFor="remember" className="text-sm text-gray-600">
                Mantenha-me conectado
              </label>
            </div>

            <Button className="w-[448px] h-[48px] bg-[#1C1F3A] hover:bg-[#151730]">
                Entrar
            </Button>

            <div className="text-center">
              <a href="#" className="text-sm text-orange-500 hover:underline">
                Criar conta
              </a>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}