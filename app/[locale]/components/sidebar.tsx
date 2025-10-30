"use client"

import { useTranslations } from 'next-intl'
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Home,
  Users,
  Calendar,
  DollarSign,
  Heart,
  BookOpen,
  MessageSquare,
  Settings,
  BarChart3,
  Star,
  Building,
} from "lucide-react"

interface SidebarProps {
  activeModule: string
  setActiveModule: (module: string) => void
}

export function Sidebar({ activeModule, setActiveModule }: SidebarProps) {
  const t = useTranslations('sidebar')
  const tCommon = useTranslations('common')

  const menuItems = [
    {
      id: "dashboard",
      label: t('dashboard'),
      icon: Home,
      description: t('dashboardDesc'),
    },
    {
      id: "members",
      label: t('members'),
      icon: Users,
      description: t('membersDesc'),
    },
    {
      id: "events",
      label: t('events'),
      icon: Calendar,
      description: t('eventsDesc'),
    },
    {
      id: "donations",
      label: t('donations'),
      icon: DollarSign,
      description: t('donationsDesc'),
    },
    {
      id: "volunteers",
      label: t('volunteers'),
      icon: Heart,
      description: t('volunteersDesc'),
    },
    {
      id: "education",
      label: t('education'),
      icon: BookOpen,
      description: t('educationDesc'),
    },
    {
      id: "communications",
      label: t('communications'),
      icon: MessageSquare,
      description: t('communicationsDesc'),
    },
    {
      id: "reports",
      label: t('reports'),
      icon: BarChart3,
      description: t('reportsDesc'),
    },
    {
      id: "facilities",
      label: t('facilities'),
      icon: Building,
      description: t('facilitiesDesc'),
    },
    {
      id: "settings",
      label: t('settings'),
      icon: Settings,
      description: t('settingsDesc'),
    },
  ]

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col rtl:border-r-0 rtl:border-l">
      {/* Logo/Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <Star className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="font-bold text-gray-900">{tCommon('appName')}</h2>
            <p className="text-xs text-gray-500">{tCommon('appSubtitle')}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <Button
              key={item.id}
              variant={activeModule === item.id ? "default" : "ghost"}
              className={cn(
                "w-full justify-start h-auto p-3 text-left rtl:text-right",
                activeModule === item.id
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "text-gray-700 hover:bg-gray-100",
              )}
              onClick={() => setActiveModule(item.id)}
            >
              <item.icon className="h-5 w-5 mr-3 flex-shrink-0 rtl:mr-0 rtl:ml-3" />
              <div className="flex-1 min-w-0">
                <div className="font-medium">{item.label}</div>
                <div className={cn("text-xs truncate", activeModule === item.id ? "text-blue-100" : "text-gray-500")}>
                  {item.description}
                </div>
              </div>
            </Button>
          ))}
        </nav>
      </ScrollArea>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <div className="text-xs text-gray-500 text-center">
          <p>{tCommon('appName')} {tCommon('version')}</p>
          <p>{tCommon('tagline')}</p>
        </div>
      </div>
    </div>
  )
}
