import { getLocalizedData } from '@/data'
import { getLocale } from '@/paraglide/runtime'

export const useLocalizedData = () => getLocalizedData(getLocale())
