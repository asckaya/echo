import { Icon, type IconProps } from '@iconify/react'

import { cn } from '@/lib/utils'

interface DynamicIconProps extends Omit<IconProps, 'icon'> {
  className?: string
  name: string
}

const DynamicIcon = ({ className, name, ...props }: DynamicIconProps) => {
  return <Icon className={cn('h-4 w-4 flex-shrink-0 inline-block', className)} icon={name} {...props} />
}

export default DynamicIcon
