import React from 'react'
import { Link } from 'react-router'


const Button = ({
  title,
  link
}) => {
  return (
    <Link to={link} className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#39120f] bg-[#39120f] px-5 py-3 text-sm font-semibold text-[#fffaf4] transition-colors hover:bg-[#59251e] sm:px-6 sm:text-base"
>
      {title}
    </Link>
  )
}

export default Button