import { ChartNoAxesColumn, SquareLibrary } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className='hidden lg:block w-[250px] sm:w-[300px] space-y-8 border-r border-gray-300 dark:border-gray-700 bg-[#f0f0f0] p-5 sticky top-0 h-screen'>
      <div className='space-y-5 my-15'>
  <Link
    to='dashboard'
    className='flex items-center gap-3 text-gray-700 hover:text-black dark:text-red-800 dark:hover:text-gray-700'
  >
    <ChartNoAxesColumn size={22} />
    <h1 className='text-lg font-medium'>Dashboard</h1>
  </Link>

  <Link
    to='course'
    className='flex items-center gap-3 text-gray-700 hover:text-black dark:text-red-800 dark:hover:text-gray-700'
  >
    <SquareLibrary size={22} />
    <h1 className='text-lg font-medium'>Courses</h1>
  </Link>
</div>
    </div>
  )
}

export default Sidebar