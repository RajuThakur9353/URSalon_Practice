import { useRef } from 'react'
import { useForm } from 'react-hook-form'
import { useMutation } from '@tanstack/react-query'
import { createBooking } from '../api/bookings'
import { TIME_SLOTS } from '../constants/timeSlots'
import Field from './Field'

// Local date as YYYY-MM-DD
const today = () => new Date().toLocaleDateString('en-CA')

export default function BookingForm({ salon }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()
  const { mutateAsync, isSuccess, isError } = useMutation({ mutationFn: createBooking })
  // A ref changes immediately, so a second click cannot slip in before the button is disabled
  const sending = useRef(false)

  const onSubmit = async (values) => {
    if (sending.current) return
    sending.current = true
    try {
      await mutateAsync({ ...values, name: values.name.trim(), salonId: salon.id })
    } catch {
      sending.current = false // allow a retry after a failure
    }
  }

  if (isSuccess) {
    return <p role="status" className="mt-6 text-green-700">Booking confirmed!</p>
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 max-w-md space-y-3">
      <h2 className="font-semibold">Book an appointment</h2>
      <Field label="Name" id="name" error={errors.name}>
        <input {...register('name', { validate: (v) => v.trim() !== '' || 'Enter your name' })} />
      </Field>
      <Field label="Phone" id="phone" error={errors.phone}>
        <input
          type="tel"
          inputMode="numeric"
          {...register('phone', {
            required: 'Enter your phone number',
            pattern: { value: /^\d{10}$/, message: 'Phone number must be exactly 10 digits' },
          })}
        />
      </Field>
      <Field label="Service" id="service" error={errors.service}>
        <select {...register('service', { required: 'Choose a service' })}>
          <option value="">Select a service</option>
          {salon.services.map((s) => <option key={s}>{s}</option>)}
        </select>
      </Field>
      <Field label="Date" id="date" error={errors.date}>
        <input
          type="date"
          min={today()}
          {...register('date', {
            required: 'Choose a date',
            validate: (v) => v >= today() || 'Date cannot be in the past',
          })}
        />
      </Field>
      <Field label="Time slot" id="time" error={errors.time}>
        <select
          {...register('time', {
            required: 'Choose a time slot',
            validate: (v, form) =>
              new Date(`${form.date}T${v}`) > new Date() || !form.date || 'This time has already passed',
          })}
        >
          <option value="">Select a time</option>
          {TIME_SLOTS.map((t) => <option key={t}>{t}</option>)}
        </select>
      </Field>
      {isError && <p role="alert" className="text-red-700">Booking failed. Please try again.</p>}
      <button disabled={isSubmitting} className="rounded-lg bg-rose-700 px-5 py-2 text-white disabled:opacity-50">
        {isSubmitting ? 'Booking…' : 'Book'}
      </button>
    </form>
  )
}
