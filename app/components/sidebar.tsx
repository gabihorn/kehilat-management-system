"use client"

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
  const menuItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: Home,
      description: "Overview & Analytics",
    },
    {
      id: "members",
      label: "Members",
      icon: Users,
      description: "Member Management",
    },
    {
      id: "events",
      label: "Events",
      icon: Calendar,
      description: "Services & Activities",
    },
    {
      id: "donations",
      label: "Donations",
      icon: DollarSign,
      description: "Financial Contributions",
    },
    {
      id: "volunteers",
      label: "Volunteers",
      icon: Heart,
      description: "Community Helpers",
    },
    {
      id: "education",
      label: "Hebrew School",
      icon: BookOpen,
      description: "Educational Programs",
    },
    {
      id: "communications",
      label: "Communications",
      icon: MessageSquare,
      description: "Newsletters & Announcements",
    },
    {
      id: "reports",
      label: "Reports",
      icon: BarChart3,
      description: "Analytics & Insights",
    },
    {
      id: "facilities",
      label: "Facilities",
      icon: Building,
      description: "Building Management",
    },
    {
      id: "settings",
      label: "Settings",
      icon: Settings,
      description: "System Configuration",
    },
  ]

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
      {/* Logo/Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <Star className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="font-bold text-gray-900">Kehilat</h2>
            <p className="text-xs text-gray-500">Management Suite</p>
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
                "w-full justify-start h-auto p-3 text-left",
                activeModule === item.id
                  ? "bg-blue-600 text-white hover:bg-blue-700"
                  : "text-gray-700 hover:bg-gray-100",
              )}
              onClick={() => setActiveModule(item.id)}
            >
              <item.icon className="h-5 w-5 mr-3 flex-shrink-0" />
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
          <p>Kehilat Management v1.0</p>
          <p>Serving our community</p>
        </div>
      </div>
    </div>
  )
}
