"use client"

import { useLocale, useTranslations } from 'next-intl'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Bell, Search, User, Settings, LogOut, Sun } from "lucide-react"
import { LanguageSwitcher } from '@/components/language-switcher'
import { format } from 'date-fns'
import { he, enUS } from 'date-fns/locale'

export function Header() {
  const locale = useLocale()
  const t = useTranslations()

  const hebrewDate = "כ״ח כסלו תשפ״ה" // Example Hebrew date - will be dynamic later

  const dateLocale = locale === 'he' ? he : enUS
  const gregorianDate = format(new Date(), 'PPPP', { locale: dateLocale })

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left side - Search and Date */}
        <div className="flex items-center gap-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 rtl:left-auto rtl:right-3" />
            <Input placeholder={locale === 'he' ? 'חיפוש חברים, אירועים...' : 'Search members, events...'} className="pl-10 w-80 rtl:pl-3 rtl:pr-10" />
          </div>

          <div className="hidden md:block">
            <div className="text-sm">
              <p className="font-medium text-gray-900">{gregorianDate}</p>
              <p className="text-gray-500 text-right font-hebrew" dir="rtl">
                {hebrewDate}
              </p>
            </div>
          </div>
        </div>

        {/* Right side - Language, Notifications and User Menu */}
        <div className="flex items-center gap-4">
          {/* Language Switcher */}
          <LanguageSwitcher />

          {/* Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
                  3
                </Badge>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80">
              <DropdownMenuLabel>{locale === 'he' ? 'הודעות' : 'Notifications'}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="flex flex-col items-start p-4">
                <div className="font-medium">{locale === 'he' ? 'הרשמת חבר חדש' : 'New Member Registration'}</div>
                <div className="text-sm text-gray-500">{locale === 'he' ? 'שרה כהן הצטרפה לקהילה' : 'Sarah Cohen has joined the community'}</div>
                <div className="text-xs text-gray-400 mt-1">{locale === 'he' ? 'לפני שעתיים' : '2 hours ago'}</div>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex flex-col items-start p-4">
                <div className="font-medium">{locale === 'he' ? 'תזכורת לאירוע' : 'Event Reminder'}</div>
                <div className="text-sm text-gray-500">{locale === 'he' ? 'תפילת שבת מתחילה בעוד שעה' : 'Shabbat service starts in 1 hour'}</div>
                <div className="text-xs text-gray-400 mt-1">{locale === 'he' ? 'לפני שעה' : '1 hour ago'}</div>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex flex-col items-start p-4">
                <div className="font-medium">{locale === 'he' ? 'תרומה התקבלה' : 'Donation Received'}</div>
                <div className="text-sm text-gray-500">{locale === 'he' ? 'תרומה של $500 מדוד גולדברג' : '$500 donation from David Goldberg'}</div>
                <div className="text-xs text-gray-400 mt-1">{locale === 'he' ? 'לפני 3 שעות' : '3 hours ago'}</div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Theme Toggle */}
          <Button variant="ghost" size="icon">
            <Sun className="h-5 w-5" />
          </Button>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                <Avatar className="h-10 w-10">
                  <AvatarImage src="/placeholder.svg?height=40&width=40" alt="Rabbi" />
                  <AvatarFallback>RB</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">{locale === 'he' ? 'הרב בנימין' : 'Rabbi Benjamin'}</p>
                  <p className="text-xs leading-none text-muted-foreground">rabbi@kehilat.org</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4 rtl:mr-0 rtl:ml-2" />
                <span>{locale === 'he' ? 'פרופיל' : 'Profile'}</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4 rtl:mr-0 rtl:ml-2" />
                <span>{locale === 'he' ? 'הגדרות' : 'Settings'}</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <LogOut className="mr-2 h-4 w-4 rtl:mr-0 rtl:ml-2" />
                <span>{locale === 'he' ? 'התנתק' : 'Log out'}</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
