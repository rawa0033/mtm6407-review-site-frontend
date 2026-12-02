export function assetUrl(value) {
  if (!value || typeof value !== 'string') return ''
  if (/^https?:\/\//i.test(value)) return value
  return `${import.meta.env.BASE_URL}${value.replace(/^\//, '')}`
}
