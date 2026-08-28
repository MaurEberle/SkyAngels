import { z } from 'zod'

export const contactSchema = z
  .object({
    email: z.email('Bitte eine gültige E-Mail angeben'),
    phone: z.string().min(6, 'Bitte eine Telefonnummer angeben'),
    location: z.string().min(2, 'Bitte einen Ort angeben'),
    dateFrom: z.date('Bitte Startdatum wählen'),
    dateTo: z.date('Bitte Enddatum wählen'),
    service: z.string().min(1, 'Bitte eine Leistung wählen'),
  })
  .refine((value) => value.dateTo >= value.dateFrom, {
    message: 'Das Enddatum muss am oder nach dem Startdatum liegen',
    path: ['dateTo'],
  })

export type ContactFormValues = z.infer<typeof contactSchema>
