import { Button } from '@/components/ui/button'
import { ArrowBigLeft, ArrowLeft } from 'lucide-react'
import React from 'react'
import { Link, useParams } from 'react-router-dom'
import LectrueTab from './LectrueTab'

const EditLecture = () => {
    const params = useParams()
    const courseId = params.id
  return (
    <>
    <div className='flex items-center justify-between mb-5 mt-20 px-15'>
        <div className='flex items-center gap-2'>
         <Link to={`/admin/course/${courseId}/lecture`}>
          <Button size="icon" variant='outline' className='rounded-full'>
            <ArrowLeft size={16}/>
          </Button>
         </Link>
         <h1 className='font-bold text-xl'>Update Your Lecture</h1>
        </div>
        
    </div>
    <div className='w-[70%] mx-15'>
    <LectrueTab/>
    </div>
    
      
    </>
  )
}

export default EditLecture