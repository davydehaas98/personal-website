import React from 'react'

type SectionHeaderProps = {
  icon: React.ReactNode
  title: string
  level?: 2 | 3
  id?: string
}

const line = 'h-0.5 max-w-28 flex-1 rounded-full from-transparent to-accent'

export const SectionHeader = ({ icon, title, level = 2, id }: SectionHeaderProps): React.JSX.Element => {
  const Heading = level === 2 ? 'h2' : 'h3'
  return (
    <div className={`flex items-center justify-center gap-4 ${level === 3 ? 'mt-14' : ''}`}>
      <span className={`bg-linear-to-r ${line}`} />
      <div className="flex flex-none items-center gap-3">
        <span className="grid size-12 flex-none place-items-center rounded-full border border-accent text-brand *:w-5">
          {icon}
        </span>
        <Heading id={id} className="text-[1.5rem]">
          {title}
        </Heading>
      </div>
      <span className={`bg-linear-to-l ${line}`} />
    </div>
  )
}
