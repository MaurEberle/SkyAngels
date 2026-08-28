import { format } from 'date-fns'
import { de } from 'date-fns/locale'
import { CalendarDays } from 'lucide-react'
import type { DateRange } from 'react-day-picker'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import './DateRangeField.scss'

type DateRangeFieldProps = {
  value: DateRange | undefined
  onChange: (range: DateRange | undefined) => void
}

export function DateRangeField({ value, onChange }: DateRangeFieldProps) {
  const label =
    value?.from && value.to
      ? `${format(value.from, 'dd.MM.yyyy', { locale: de })} – ${format(value.to, 'dd.MM.yyyy', { locale: de })}`
      : value?.from
        ? `${format(value.from, 'dd.MM.yyyy', { locale: de })} – …`
        : 'Zeitraum wählen'

  return (
    <div className="date-range-field">
      <Popover>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="outline"
            className="date-range-field__trigger"
          >
            <CalendarDays />
            <span>{label}</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent align="start" className="date-range-field__calendar">
          <Calendar
            mode="range"
            selected={value}
            onSelect={onChange}
            numberOfMonths={1}
            disabled={{ before: new Date() }}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}
