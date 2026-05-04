"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Bell, Globe, CreditCard, Shield, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { useAuth } from "@/lib/auth-context"
import AccountLayout from "@/components/account-layout"

export default function SettingsPage() {
  const router = useRouter()
  const { user, isLoading } = useAuth()
  const [showSuccess, setShowSuccess] = useState(false)
  
  const [notifications, setNotifications] = useState({
    email: true,
    offers: true,
    updates: false,
    reminders: true,
  })

  const [preferences, setPreferences] = useState({
    language: "es",
    currency: "EUR",
  })

  useEffect(() => {
    if (!user && !isLoading) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  const handleSave = () => {
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 3000)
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
            <h1 className="font-serif text-2xl font-bold text-foreground">Configuración</h1>
            <p className="text-muted-foreground mt-1">
              Personaliza tu experiencia y preferencias
            </p>
          </div>
          <Button onClick={handleSave}>
            Guardar Cambios
          </Button>
        </div>

        {/* Success Message */}
        {showSuccess && (
          <div className="flex items-center gap-2 bg-green-50 text-green-700 p-4 rounded-lg">
            <Check className="h-5 w-5" />
            <span>Configuración guardada correctamente</span>
          </div>
        )}

        {/* Notifications */}
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Bell className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Notificaciones</h3>
              <p className="text-sm text-muted-foreground">Gestiona cómo te comunicamos</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div>
                <Label htmlFor="email-notifications" className="font-medium">
                  Notificaciones por email
                </Label>
                <p className="text-sm text-muted-foreground">
                  Recibe actualizaciones sobre tus reservas
                </p>
              </div>
              <Switch
                id="email-notifications"
                checked={notifications.email}
                onCheckedChange={(checked) =>
                  setNotifications({ ...notifications, email: checked })
                }
              />
            </div>

            <div className="flex items-center justify-between py-3 border-b border-border">
              <div>
                <Label htmlFor="offers-notifications" className="font-medium">
                  Ofertas y promociones
                </Label>
                <p className="text-sm text-muted-foreground">
                  Descuentos exclusivos y ofertas especiales
                </p>
              </div>
              <Switch
                id="offers-notifications"
                checked={notifications.offers}
                onCheckedChange={(checked) =>
                  setNotifications({ ...notifications, offers: checked })
                }
              />
            </div>

            <div className="flex items-center justify-between py-3 border-b border-border">
              <div>
                <Label htmlFor="updates-notifications" className="font-medium">
                  Novedades del producto
                </Label>
                <p className="text-sm text-muted-foreground">
                  Nuevos destinos y funcionalidades
                </p>
              </div>
              <Switch
                id="updates-notifications"
                checked={notifications.updates}
                onCheckedChange={(checked) =>
                  setNotifications({ ...notifications, updates: checked })
                }
              />
            </div>

            <div className="flex items-center justify-between py-3">
              <div>
                <Label htmlFor="reminders-notifications" className="font-medium">
                  Recordatorios de viaje
                </Label>
                <p className="text-sm text-muted-foreground">
                  Alertas antes de tus viajes programados
                </p>
              </div>
              <Switch
                id="reminders-notifications"
                checked={notifications.reminders}
                onCheckedChange={(checked) =>
                  setNotifications({ ...notifications, reminders: checked })
                }
              />
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Globe className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Preferencias</h3>
              <p className="text-sm text-muted-foreground">Idioma y moneda predeterminados</p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <Label htmlFor="language" className="mb-2 block">Idioma</Label>
              <select
                id="language"
                value={preferences.language}
                onChange={(e) => setPreferences({ ...preferences, language: e.target.value })}
                className="w-full h-10 px-3 rounded-md border border-input bg-background text-foreground"
              >
                <option value="es">Español</option>
                <option value="en">English</option>
                <option value="fr">Français</option>
                <option value="de">Deutsch</option>
                <option value="pt">Português</option>
              </select>
            </div>

            <div>
              <Label htmlFor="currency" className="mb-2 block">Moneda</Label>
              <select
                id="currency"
                value={preferences.currency}
                onChange={(e) => setPreferences({ ...preferences, currency: e.target.value })}
                className="w-full h-10 px-3 rounded-md border border-input bg-background text-foreground"
              >
                <option value="EUR">EUR - Euro</option>
                <option value="USD">USD - Dólar estadounidense</option>
                <option value="GBP">GBP - Libra esterlina</option>
                <option value="MXN">MXN - Peso mexicano</option>
              </select>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <CreditCard className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Métodos de Pago</h3>
              <p className="text-sm text-muted-foreground">Gestiona tus tarjetas guardadas</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-12 h-8 bg-foreground/10 rounded flex items-center justify-center text-xs font-bold">
                  VISA
                </div>
                <div>
                  <p className="font-medium text-foreground">**** **** **** 4532</p>
                  <p className="text-sm text-muted-foreground">Expira 12/26</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                Eliminar
              </Button>
            </div>

            <Button variant="outline" className="w-full">
              Añadir Método de Pago
            </Button>
          </div>
        </div>

        {/* Privacy */}
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Shield className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Privacidad</h3>
              <p className="text-sm text-muted-foreground">Controla el uso de tus datos</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div>
                <Label className="font-medium">Análisis y mejoras</Label>
                <p className="text-sm text-muted-foreground">
                  Ayúdanos a mejorar compartiendo datos de uso anónimos
                </p>
              </div>
              <Switch defaultChecked />
            </div>

            <div className="flex items-center justify-between py-3">
              <div>
                <Label className="font-medium">Marketing personalizado</Label>
                <p className="text-sm text-muted-foreground">
                  Recibe recomendaciones basadas en tus preferencias
                </p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-border">
            <Button variant="link" className="p-0 h-auto text-primary">
              Descargar mis datos
            </Button>
          </div>
        </div>
      </div>
    </AccountLayout>
  )
}
