import { zodResolver } from '@hookform/resolvers/zod'
import { format } from 'date-fns'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { DateRangeField } from '@/components/sections/Contact/ContactForm/DateRangeField/DateRangeField'
import {
  contactSchema,
  type ContactFormValues,
} from '@/components/sections/Contact/ContactForm/contactSchema'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { contactCopy, services } from '@/data/content'
import { sendContactMessage } from '@/lib/contact'
import './ContactForm.scss'

export function ContactForm() {
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      email: '',
      phone: '',
      location: '',
      service: '',
      message: '',
    },
  })

  const onSubmit = async (values: ContactFormValues) => {
    try {
      await sendContactMessage({
        email: values.email,
        phone: values.phone,
        location: values.location,
        service: values.service,
        dateFrom: format(values.dateFrom, 'yyyy-MM-dd'),
        dateTo: format(values.dateTo, 'yyyy-MM-dd'),
        message: values.message?.trim() || undefined,
      })
      toast.success(contactCopy.toastOkTitle, {
        description: contactCopy.toastOkBody,
      })
      form.reset()
    } catch {
      toast.error(contactCopy.toastErrorTitle, {
        description: contactCopy.toastErrorBody,
      })
    }
  }

  return (
    <Form {...form}>
      <form className="contact-form" onSubmit={form.handleSubmit(onSubmit)}>
        <div className="contact-form__grid">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="contact-form__field">
                <FormLabel>E-Mail</FormLabel>
                <FormControl>
                  <Input type="email" autoComplete="email" placeholder="name@example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem className="contact-form__field">
                <FormLabel>Telefon</FormLabel>
                <FormControl>
                  <Input type="tel" autoComplete="tel" placeholder="+49 …" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="location"
            render={({ field }) => (
              <FormItem className="contact-form__field">
                <FormLabel>Ort</FormLabel>
                <FormControl>
                  <Input
                    autoComplete="address-level2"
                    placeholder={contactCopy.locationPlaceholder}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="service"
            render={({ field }) => (
              <FormItem className="contact-form__field">
                <FormLabel>{contactCopy.serviceLabel}</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Bitte wählen" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {services.map((service) => (
                      <SelectItem key={service.value} value={service.value}>
                        {service.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="contact-form__span">
            <FormField
              control={form.control}
              name="dateFrom"
              render={() => (
                <FormItem className="contact-form__field">
                  <FormLabel>Zeitraum / Datum</FormLabel>
                  <FormControl>
                    <DateRangeField
                      value={{
                        from: form.watch('dateFrom'),
                        to: form.watch('dateTo'),
                      }}
                      onChange={(range) => {
                        form.setValue('dateFrom', range?.from as Date, {
                          shouldValidate: true,
                        })
                        form.setValue('dateTo', range?.to as Date, {
                          shouldValidate: true,
                        })
                      }}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="contact-form__span">
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem className="contact-form__field">
                  <FormLabel>{contactCopy.messageLabel}</FormLabel>
                  <FormControl>
                    <Textarea
                      rows={4}
                      placeholder={contactCopy.messagePlaceholder}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>
        <Button
          type="submit"
          size="lg"
          className="contact-form__submit"
          disabled={form.formState.isSubmitting}
        >
          {form.formState.isSubmitting ? contactCopy.submitting : contactCopy.submit}
        </Button>
      </form>
    </Form>
  )
}
