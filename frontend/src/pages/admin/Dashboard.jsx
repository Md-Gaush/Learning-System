import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import React from 'react'

const Dashboard = () => {
  return (
    <div className='grid grid-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mt-15 gap-3'>
       <Card className='shadow-lg hover:shadow-xl transition-shadow duration-300'>
        <CardHeader>
             <CardTitle>Total Sales</CardTitle>
        </CardHeader>
        <CardContent>
          <p className='text-3xl font-bold text-blue-600'>400</p>
        </CardContent>
       </Card>
       <Card className='shadow-lg hover:shadow-xl transition-shadow duration-300'>
        <CardHeader>
             <CardTitle>Total Revenue</CardTitle>
        </CardHeader>
        <CardContent>
          <p className='text-3xl font-bold text-blue-600'>1200</p>
        </CardContent>
       </Card>
    </div>
   
  )
}

export default Dashboard