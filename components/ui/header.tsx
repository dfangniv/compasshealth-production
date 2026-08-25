'use client'

import { useState, useEffect } from 'react'

import Link from 'next/link'
import Logo from './logo'
import Dropdown from '@/components/utils/dropdown'
import MobileMenu from './mobile-menu'

export default function Header() {

  return (
    <header className="fixed z-30 w-full bg-white shadow-lg backdrop-blur-sm transition duration-300 ease-in-out md:bg-opacity-90">
      <div className="wide-width mx-auto px-5 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Site branding */}
          <div className="mr-3 shrink-0 xl:mr-4">
            <Logo />
          </div>

          {/* Desktop navigation */}
          <nav className="hidden min-w-0 grow overflow-x-auto lg:flex [scrollbar-width:thin]">
            {/* Desktop sign in links */}
            <ul className="flex min-w-max grow flex-nowrap items-center gap-0.5 xl:gap-1">
              <li>
                <Link href="/schema" className="flex items-center whitespace-nowrap px-1.5 py-3 text-xs font-medium text-gray-600 transition duration-150 ease-in-out hover:text-gray-900 xl:px-2 xl:text-sm 2xl:px-3 2xl:text-base" >Schema</Link>
              </li>
              <li>
                <Link href="/datasource" className="flex items-center whitespace-nowrap px-1.5 py-3 text-xs font-medium text-gray-600 transition duration-150 ease-in-out hover:text-gray-900 xl:px-2 xl:text-sm 2xl:px-3 2xl:text-base" >Data Source</Link>
              </li>
              <li>
                <Link href="/gcnmodel" className="flex items-center whitespace-nowrap px-1.5 py-3 text-xs font-medium text-gray-600 transition duration-150 ease-in-out hover:text-gray-900 xl:px-2 xl:text-sm 2xl:px-3 2xl:text-base" >Our GCN Model</Link>
              </li>
              <li>
                <Link href="/overview" className="flex items-center whitespace-nowrap px-1.5 py-3 text-xs font-medium text-gray-600 transition duration-150 ease-in-out hover:text-gray-900 xl:px-2 xl:text-sm 2xl:px-3 2xl:text-base" >Overview</Link>
              </li>
              <li>
                <Link href="/interactionchecker" className="flex items-center whitespace-nowrap px-1.5 py-3 text-xs font-medium text-gray-600 transition duration-150 ease-in-out hover:text-gray-900 xl:px-2 xl:text-sm 2xl:px-3 2xl:text-base" >Interaction Checker</Link>
              </li>
              <li>
                <Link href="/kgexplorer" className="flex items-center whitespace-nowrap px-1.5 py-3 text-xs font-medium text-gray-600 transition duration-150 ease-in-out hover:text-gray-900 xl:px-2 xl:text-sm 2xl:px-3 2xl:text-base" >KG Explorer</Link>
              </li>
              <li>
                <Link href="/tcmrecommendation" className="flex items-center whitespace-nowrap px-1.5 py-3 text-xs font-medium text-gray-600 transition duration-150 ease-in-out hover:text-gray-900 xl:px-2 xl:text-sm 2xl:px-3 2xl:text-base" >TCM Recommendation</Link>
              </li>
              <li className="ml-auto">
                <Link href="/contact" className="btn-sm ml-1 whitespace-nowrap bg-gray-900 px-2 py-2 text-xs text-gray-200 hover:bg-gray-800 xl:ml-2 xl:px-4 xl:text-sm 2xl:ml-3 2xl:text-base">
                  <span>Contact us</span>
                  <svg className="w-3 h-3 fill-current text-gray-400 shrink-0 ml-2 -mr-1" viewBox="0 0 12 12" xmlns="http://www.w3.org/2000/svg">
                    <path d="M11.707 5.293L7 .586 5.586 2l3 3H0v2h8.586l-3 3L7 11.414l4.707-4.707a1 1 0 000-1.414z" fillRule="nonzero" />
                  </svg>
                </Link>
              </li>
            </ul>

          </nav>

          <MobileMenu />

        </div>
      </div>
    </header>
  )
}
