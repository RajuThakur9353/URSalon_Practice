import axios from 'axios'
import { BOOKINGS_URL } from '../constants/api'

export async function createBooking(booking) {
  const { data } = await axios.post(BOOKINGS_URL, booking, { timeout: 5000 })
  return data
}
