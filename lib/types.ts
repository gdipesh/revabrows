export type AppointmentStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed'

export interface Appointment {
  id: string
  name: string
  email: string
  phone: string
  service: string
  service_price: string
  date: string
  time_slot: string
  notes?: string
  status: AppointmentStatus
  created_at: string
}

export interface Service {
  name: string
  price: string
  description?: string
  duration?: string
  category: 'threading' | 'waxing' | 'specialty'
}

export const SERVICES: Service[] = [
  // Threading
  { name: 'Eyebrow Threading', price: '$10', category: 'threading', duration: '15 min' },
  { name: 'Upper Lip Threading', price: '$7', category: 'threading', duration: '10 min' },
  { name: 'Chin Threading', price: '$7', category: 'threading', duration: '10 min' },
  { name: 'Forehead Threading', price: '$7', category: 'threading', duration: '10 min' },
  { name: 'Side Burns Threading', price: '$12', category: 'threading', duration: '15 min' },
  { name: 'Full Face Threading', price: '$35', category: 'threading', duration: '45 min' },
  // Waxing
  { name: 'Eyebrow Waxing', price: '$12 & Up', category: 'waxing', duration: '15 min' },
  { name: 'Upper Lip Waxing', price: '$8 & Up', category: 'waxing', duration: '10 min' },
  { name: 'Chin Waxing', price: '$8 & Up', category: 'waxing', duration: '10 min' },
  { name: 'Brazilian Wax', price: '$50 & Up', category: 'waxing', duration: '45 min' },
  { name: 'Full Leg Wax', price: '$55 & Up', category: 'waxing', duration: '60 min' },
  { name: 'Half Leg Wax', price: '$35 & Up', category: 'waxing', duration: '30 min' },
  { name: 'Full Arm Wax', price: '$40 & Up', category: 'waxing', duration: '30 min' },
  { name: 'Under Arm Wax', price: '$18 & Up', category: 'waxing', duration: '20 min' },
  // Specialty
  { name: 'Eyebrow Tinting', price: '$25', category: 'specialty', duration: '20 min', description: 'Lasts approx. 2 weeks' },
  { name: 'Henna Tattoo', price: '$20–$350', category: 'specialty', description: 'From simple to intricate designs' },
  { name: 'Microblading', price: '$550', category: 'specialty', duration: '2–3 hrs', description: 'Semi-permanent brow enhancement' },
  { name: 'Ombre Brows', price: '$550', category: 'specialty', duration: '2–3 hrs', description: 'Powdered brow effect' },
  { name: 'Facial', price: '$60', category: 'specialty', duration: '60 min', description: 'Conventional facial service' },
]

export const TIME_SLOTS = [
  '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
  '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM',
  '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM',
  '6:00 PM', '6:30 PM',
]
