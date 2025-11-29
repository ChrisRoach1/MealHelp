'use client'
import { use } from 'react'
 
export default function Meal({params}: {params: Promise<{ slug: string }>}) {
  const { slug } = use(params)
 
  return (
    <></>
  )
}