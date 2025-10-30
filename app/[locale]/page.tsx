"use client"

import { useState } from "react"
import { useTranslations } from 'next-intl'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Users, Calendar, DollarSign, Heart, BookOpen, Star, UserPlus, CalendarPlus, Mail, Phone } from "lucide-react"
import { Sidebar } from "./components/sidebar"
import { Header } from "./components/header"

export default function Dashboard() {
  const [activeModule, setActiveModule] = useState("dashboard")
  const t = useTranslations()

  const stats = [
    {
      title: t('stats.activeMembers'),
      value: "342",
      change: t('stats.activeMembersChange'),
      icon: Users,
      color: "text-blue-600",
    },
    {
      title: t('stats.upcomingEvents'),
      value: "8",
      change: t('stats.upcomingEventsChange'),
      icon: Calendar,
      color: "text-green-600",
    },
    {
      title: t('stats.monthlyDonations'),
      value: "$18,450",
      change: t('stats.monthlyDonationsChange'),
      icon: DollarSign,
      color: "text-purple-600",
    },
    {
      title: t('stats.activeVolunteers'),
      value: "67",
      change: t('stats.activeVolunteersChange'),
      icon: Heart,
      color: "text-red-600",
    },
  ]

  const upcomingEvents = [
    {
      title: t('events.shabbatService'),
      date: t('events.shabbatServiceTime'),
      attendees: 45,
      type: t('events.typeService'),
    },
    {
      title: t('events.torahStudy'),
      date: t('events.torahStudyTime'),
      attendees: 18,
      type: t('events.typeStudy'),
    },
    {
      title: t('events.communityDinner'),
      date: t('events.communityDinnerTime'),
      attendees: 78,
      type: t('events.typeSocial'),
    },
    {
      title: t('events.hebrewSchool'),
      date: t('events.hebrewSchoolTime'),
      attendees: 23,
      type: t('events.typeEducation'),
    },
  ]

  const recentMembers = [
    {
      name: "Sarah Cohen",
      nameHe: "שרה כהן",
      email: "sarah.cohen@email.com",
      phone: "(555) 123-4567",
      joinDate: `${t('months.dec')} 2024`,
      status: t('members.status'),
    },
    {
      name: "David Goldberg",
      nameHe: "דוד גולדברג",
      email: "d.goldberg@email.com",
      phone: "(555) 234-5678",
      joinDate: `${t('months.dec')} 2024`,
      status: t('members.status'),
    },
    {
      name: "Rachel Stern",
      nameHe: "רחל שטרן",
      email: "rachel.stern@email.com",
      phone: "(555) 345-6789",
      joinDate: `${t('months.nov')} 2024`,
      status: t('members.status'),
    },
  ]

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeModule={activeModule} setActiveModule={setActiveModule} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
          <div className="max-w-7xl mx-auto">
            {/* Welcome Section */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{t('dashboard.welcome')}</h1>
              <p className="text-gray-600">{t('dashboard.subtitle')}</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-600">{stat.title}</CardTitle>
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                    <p className="text-xs text-gray-500 mt-1">{stat.change}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {/* Upcoming Events */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-blue-600" />
                      {t('events.title')}
                    </CardTitle>
                    <CardDescription>{t('events.description')}</CardDescription>
                  </div>
                  <Button size="sm" className="gap-2">
                    <CalendarPlus className="h-4 w-4" />
                    {t('events.addEvent')}
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {upcomingEvents.map((event, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h4 className="font-medium text-gray-900">{event.title}</h4>
                          <p className="text-sm text-gray-600">{event.date}</p>
                        </div>
                        <div className="text-right rtl:text-left">
                          <Badge variant="secondary" className="mb-1">
                            {event.type}
                          </Badge>
                          <p className="text-xs text-gray-500">{event.attendees} {t('events.attending')}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Members */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-green-600" />
                      {t('members.title')}
                    </CardTitle>
                    <CardDescription>{t('members.description')}</CardDescription>
                  </div>
                  <Button size="sm" className="gap-2">
                    <UserPlus className="h-4 w-4" />
                    {t('members.addMember')}
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentMembers.map((member, index) => (
                      <div key={index} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg rtl:space-x-reverse">
                        <Avatar>
                          <AvatarImage src={`/placeholder.svg?height=40&width=40`} />
                          <AvatarFallback>
                            {member.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gray-900 truncate">{member.name}</p>
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <Mail className="h-3 w-3" />
                              {member.email}
                            </span>
                            <span className="flex items-center gap-1">
                              <Phone className="h-3 w-3" />
                              {member.phone}
                            </span>
                          </div>
                        </div>
                        <div className="text-right rtl:text-left">
                          <Badge variant="outline" className="text-xs">
                            {member.status}
                          </Badge>
                          <p className="text-xs text-gray-500 mt-1">{t('members.joined')} {member.joinDate}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-600" />
                  {t('actions.quickActions')}
                </CardTitle>
                <CardDescription>{t('actions.quickActionsDesc')}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <Users className="h-6 w-6" />
                    <span className="text-sm">{t('actions.memberDirectory')}</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <Calendar className="h-6 w-6" />
                    <span className="text-sm">{t('actions.eventCalendar')}</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <DollarSign className="h-6 w-6" />
                    <span className="text-sm">{t('actions.donations')}</span>
                  </Button>
                  <Button variant="outline" className="h-20 flex-col gap-2">
                    <BookOpen className="h-6 w-6" />
                    <span className="text-sm">{t('actions.hebrewSchool')}</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
