import type { IconifyJSON } from '@iconify/types'

import { addCollection } from '@iconify/react'

import collections from '@/assets/icons.json'

for (const collection of Object.values(collections)) addCollection(collection as IconifyJSON)
