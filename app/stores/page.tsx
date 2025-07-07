"use client"

import { MapPin, Phone, Clock, Star } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Store {
  id: number
  name: string
  address: string
  city: string
  state: string
  phone: string
  hours: {
    weekdays: string
    saturday: string
    sunday: string
  }
  services: string[]
  rating: number
  image: string
  specialties: string[]
}

const stores: Store[] = [
  {
    id: 1,
    name: "ClimbGear Boulder Central",
    address: "123 Mountain View Ave",
    city: "Boulder",
    state: "Colorado",
    phone: "(555) 123-4567",
    hours: {
      weekdays: "9:00 AM - 7:00 PM",
      saturday: "9:00 AM - 6:00 PM",
      sunday: "10:00 AM - 5:00 PM",
    },
    services: ["Gear Repair", "Technical Advice", "Rentals", "Courses"],
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1748696009702-3620b0ad0d72?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    specialties: ["Sport Climbing", "Bouldering", "Alpinism"],
  },
  {
    id: 2,
    name: "ClimbGear Denver Downtown",
    address: "456 Urban Climb St",
    city: "Denver",
    state: "Colorado",
    phone: "(555) 234-5678",
    hours: {
      weekdays: "10:00 AM - 8:00 PM",
      saturday: "9:00 AM - 7:00 PM",
      sunday: "11:00 AM - 6:00 PM",
    },
    services: ["Gear Repair", "Technical Advice", "Events"],
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1609712363167-5702138e49dc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    specialties: ["Urban Climbing", "Fitness", "Beginners"],
  },
  {
    id: 3,
    name: "ClimbGear Aspen Mountain",
    address: "789 Alpine Ridge Rd",
    city: "Aspen",
    state: "Colorado",
    phone: "(555) 345-6789",
    hours: {
      weekdays: "8:00 AM - 6:00 PM",
      saturday: "8:00 AM - 7:00 PM",
      sunday: "9:00 AM - 5:00 PM",
    },
    services: ["Mountain Guides", "Premium Rentals", "Expeditions", "Advanced Courses"],
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1633949972096-195ac6adcc2a?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    specialties: ["Alpinism", "Ice Climbing", "Expeditions"],
  },
  {
    id: 4,
    name: "ClimbGear Salt Lake City",
    address: "321 Canyon View Blvd",
    city: "Salt Lake City",
    state: "Utah",
    phone: "(555) 456-7890",
    hours: {
      weekdays: "9:00 AM - 7:00 PM",
      saturday: "8:00 AM - 8:00 PM",
      sunday: "10:00 AM - 6:00 PM",
    },
    services: ["Gear Repair", "Technical Advice", "Rentals", "Workshops"],
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1745031774866-44cd961537d9?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    specialties: ["Traditional Climbing", "Multi-pitch", "Canyons"],
  },
  {
    id: 5,
    name: "ClimbGear Portland Northwest",
    address: "654 Forest Peak Ave",
    city: "Portland",
    state: "Oregon",
    phone: "(555) 567-8901",
    hours: {
      weekdays: "10:00 AM - 7:00 PM",
      saturday: "9:00 AM - 6:00 PM",
      sunday: "11:00 AM - 5:00 PM",
    },
    services: ["Technical Advice", "Rentals", "Local Community"],
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1690251670795-8f74a1037c23?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    specialties: ["Rock Climbing", "Outdoor Lifestyle", "Sustainability"],
  },
  {
    id: 6,
    name: "ClimbGear Seattle Vertical",
    address: "987 Summit Street",
    city: "Seattle",
    state: "Washington",
    phone: "(555) 678-9012",
    hours: {
      weekdays: "9:00 AM - 8:00 PM",
      saturday: "8:00 AM - 7:00 PM",
      sunday: "10:00 AM - 6:00 PM",
    },
    services: ["Gear Repair", "Technical Advice", "Rentals", "Events"],
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1686397141115-320ba1631f62?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    specialties: ["Alpine Climbing", "Icefalls", "Mountaineering"],
  },
]

export default function StoresPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Our Stores</h1>
          <p className="text-xl">Find the nearest ClimbGear store to you</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Stores Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stores.map((store) => (
            <Card key={store.id} className="hover:shadow-lg transition-shadow">
              <div className="aspect-video overflow-hidden rounded-t-lg">
                <img src={store.image || "/placeholder.svg"} alt={store.name} className="w-full h-full object-cover" />
              </div>

              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg">{store.name}</CardTitle>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{store.rating}</span>
                  </div>
                </div>
                <CardDescription>
                  <div className="flex items-center gap-1 mb-1">
                    <MapPin className="h-4 w-4" />
                    {store.address}, {store.city}, {store.state}
                  </div>
                  <div className="flex items-center gap-1">
                    <Phone className="h-4 w-4" />
                    {store.phone}
                  </div>
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Hours */}
                <div>
                  <h4 className="font-medium mb-2 flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    Hours
                  </h4>
                  <div className="text-sm text-gray-600 space-y-1">
                    <div className="flex justify-between">
                      <span>Mon - Fri:</span>
                      <span>{store.hours.weekdays}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday:</span>
                      <span>{store.hours.saturday}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday:</span>
                      <span>{store.hours.sunday}</span>
                    </div>
                  </div>
                </div>

                {/* Specialties */}
                <div>
                  <h4 className="font-medium mb-2">Specialties</h4>
                  <div className="flex flex-wrap gap-1">
                    {store.specialties.map((specialty, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Services */}
                <div>
                  <h4 className="font-medium mb-2">Services</h4>
                  <div className="flex flex-wrap gap-1">
                    {store.services.map((service, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {service}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
