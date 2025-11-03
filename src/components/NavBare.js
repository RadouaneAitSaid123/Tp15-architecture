'use client'

import {PopoverGroup,} from '@headlessui/react'
import {Link} from 'react-router-dom'

export default function NavBare() {

    return (
        <header className="bg-white">
            <nav aria-label="Global" className="mx-auto flex max-w-7xl  justify-between p-6 lg:px-8">
                <div className="flex items-center gap-x-8 lg:flex-1">
                    <a href="#" className="-m-1.5 p-1.5">
                        <span className="sr-only">Your Company</span>
                        <img
                            alt=""
                            src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
                            className="h-8 w-auto"
                        />
                    </a>
                    <PopoverGroup className="hidden lg:flex lg:gap-x-6">
                        <Link to="/comptes" className="text-sm\/6 font-semibold text-gray-900">
                            Comptes
                        </Link>
                        <Link to="/transactions" className="text-sm\/6 font-semibold text-gray-900">
                            Transactions
                        </Link>
                    </PopoverGroup>
                </div>

            </nav>
        </header>
    )
}
