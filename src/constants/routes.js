export const ROUTES = {
  HOME: '/',
  SALON_DETAILS: '/salons/:id',
  NOT_FOUND: '*',
}

export const salonPath = (id) => ROUTES.SALON_DETAILS.replace(':id', id)
