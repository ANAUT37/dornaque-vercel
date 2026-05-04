"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { User, Mail, Phone, MapPin, Calendar, Camera, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/lib/auth-context"
import AccountLayout from "@/components/account-layout"

export default function ProfilePage() {
  const router = useRouter()
  const { user, isLoading: authLoading, updateProfile } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    birthDate: "",
  })

  useEffect(() => {
    if (!user && !authLoading) {
      router.push("/login")
    }
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        country: user.country || "",
        birthDate: user.birthDate || "",
      })
    }
  }, [user, authLoading, router])

  const handleSave = async () => {
    setIsSaving(true)
    const success = await updateProfile(formData)
    setIsSaving(false)
    
    if (success) {
      setIsEditing(false)
      setShowSuccess(true)
      setTimeout(() => setShowSuccess(false), 3000)
    }
  }

  if (!user) {
    return null
  }

  return (
    <AccountLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-serif text-2xl font-bold text-foreground">Mi Perfil</h1>
            <p className="text-muted-foreground mt-1">
              Administra tu información personal
            </p>
          </div>
          {!isEditing ? (
            <Button onClick={() => setIsEditing(true)}>
              Editar Perfil
            </Button>
          ) : (
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                Cancelar
              </Button>
              <Button onClick={handleSave} disabled={isSaving}>
                {isSaving ? "Guardando..." : "Guardar Cambios"}
              </Button>
            </div>
          )}
        </div>

        {/* Success Message */}
        {showSuccess && (
          <div className="flex items-center gap-2 bg-green-50 text-green-700 p-4 rounded-lg">
            <Check className="h-5 w-5" />
            <span>Perfil actualizado correctamente</span>
          </div>
        )}

        {/* Avatar Section */}
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center gap-6">
            <div className="relative">
              <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center">
                <User className="h-12 w-12 text-primary" />
              </div>
              {isEditing && (
                <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground hover:bg-primary/90 transition-colors">
                  <Camera className="h-4 w-4" />
                </button>
              )}
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">{user.name}</h2>
              <p className="text-muted-foreground">{user.email}</p>
              <p className="text-sm text-muted-foreground mt-1">
                Miembro desde {new Date(user.createdAt).toLocaleDateString("es-ES", { month: "long", year: "numeric" })}
              </p>
            </div>
          </div>
        </div>

        {/* Personal Information */}
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="font-semibold text-foreground mb-6">Información Personal</h3>
          
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <Label htmlFor="name" className="flex items-center gap-2 text-muted-foreground mb-2">
                <User className="h-4 w-4" />
                Nombre completo
              </Label>
              {isEditing ? (
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              ) : (
                <p className="text-foreground">{formData.name || "-"}</p>
              )}
            </div>

            <div>
              <Label htmlFor="email" className="flex items-center gap-2 text-muted-foreground mb-2">
                <Mail className="h-4 w-4" />
                Correo electrónico
              </Label>
              {isEditing ? (
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              ) : (
                <p className="text-foreground">{formData.email || "-"}</p>
              )}
            </div>

            <div>
              <Label htmlFor="phone" className="flex items-center gap-2 text-muted-foreground mb-2">
                <Phone className="h-4 w-4" />
                Teléfono
              </Label>
              {isEditing ? (
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+34 600 000 000"
                />
              ) : (
                <p className="text-foreground">{formData.phone || "-"}</p>
              )}
            </div>

            <div>
              <Label htmlFor="country" className="flex items-center gap-2 text-muted-foreground mb-2">
                <MapPin className="h-4 w-4" />
                País
              </Label>
              {isEditing ? (
                <Input
                  id="country"
                  value={formData.country}
                  onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  placeholder="España"
                />
              ) : (
                <p className="text-foreground">{formData.country || "-"}</p>
              )}
            </div>

            <div>
              <Label htmlFor="birthDate" className="flex items-center gap-2 text-muted-foreground mb-2">
                <Calendar className="h-4 w-4" />
                Fecha de nacimiento
              </Label>
              {isEditing ? (
                <Input
                  id="birthDate"
                  type="date"
                  value={formData.birthDate}
                  onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                />
              ) : (
                <p className="text-foreground">
                  {formData.birthDate
                    ? new Date(formData.birthDate).toLocaleDateString("es-ES", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })
                    : "-"}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Security Section */}
        <div className="bg-card rounded-xl border border-border p-6">
          <h3 className="font-semibold text-foreground mb-6">Seguridad</h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div>
                <p className="font-medium text-foreground">Contraseña</p>
                <p className="text-sm text-muted-foreground">Última actualización hace 3 meses</p>
              </div>
              <Button variant="outline" size="sm">
                Cambiar
              </Button>
            </div>
            
            <div className="flex items-center justify-between py-3">
              <div>
                <p className="font-medium text-foreground">Verificación en dos pasos</p>
                <p className="text-sm text-muted-foreground">Añade una capa extra de seguridad</p>
              </div>
              <Button variant="outline" size="sm">
                Configurar
              </Button>
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-card rounded-xl border border-destructive/20 p-6">
          <h3 className="font-semibold text-destructive mb-2">Zona de Peligro</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Una vez que elimines tu cuenta, no hay vuelta atrás. Por favor, ten cuidado.
          </p>
          <Button variant="outline" className="text-destructive border-destructive/30 hover:bg-destructive/10">
            Eliminar Cuenta
          </Button>
        </div>
      </div>
    </AccountLayout>
  )
}
