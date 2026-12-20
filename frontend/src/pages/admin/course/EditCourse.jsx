import { Button } from '@/components/ui/button'
import React from 'react'
import { Link } from 'react-router-dom'
import CourseTab from './CourseTab'

const EditCourse = () => {
  return (
    <div className='flex-1 mt-20 px-15'>
        <div className='flex items-center justify-between mb-5'>
           
            <h1 className='font-bold text-xl'>Add Detail information regarding courses</h1>
            <Link to={'lecture'}>
               <Button variant='outline' className='hover:bg-blue-500'>Go to lecture page</Button>
            </Link>
        </div>
          <CourseTab/>
    </div>
  )
}

export default EditCourse