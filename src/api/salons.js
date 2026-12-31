import axios from 'axios'
import { SALONS_URL } from '../constants/api'

export async function getSalons(signal) {
  const { data } = await axios.get(SALONS_URL, { signal, timeout: 5000 })
  if (!Array.isArray(data)) throw new Error('Unexpected response')
  return data
}

export async function setFavourite({ id, favourite }) {
  const { data } = await axios.patch(`${SALONS_URL}/${id}`, { favourite }, { timeout: 5000 })
  return data
}
