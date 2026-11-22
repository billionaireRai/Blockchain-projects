'use client'

import React from 'react'
import { ScrollToTop } from '@/lib/autoscroll.utils'
import { ArrowUpCircleIcon } from 'lucide-react'

export const EasyTopScroll = ({ children }:{ children : React.ReactNode } ) => {
  return (
    <div className="relative flex flex-col overflow-y-auto overflow-x-hidden rounded-lg" >
      {children}
      <button 
       onClick={() => { ScrollToTop() }} 
       className="fixed right-5 bottom-2 hover:scale-101 hover:bg-red-50 p-1 rounded-full cursor-pointer backdrop-blur-md">
        <ArrowUpCircleIcon size={35} />
      </button>
    </div>
  )
}

