export const definition = {
  block: 'date-url',
  name: 'Date URL',
  description: 'Opens a URL with the selected date.',
  icon: 'calendar-search',
  props: [
    {
      name: 'urlTemplate',
      type: 'string',
      url: true,
      label: 'URL Template',
      hint: 'Use {date} for the date in YYYY-MM-DD format, for example /reports/{date}.',
      required: true
    },
    {
      name: 'buttonTitle',
      type: 'string',
      label: 'Button Title',
      default: 'Open'
    }
  ]
}

export const tagName = `block-${definition.block}`
