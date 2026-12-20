import React, { useEffect } from 'react'
import { Button } from './ui/button'
import { useCreateCheckoutSessionMutation } from '@/features/api/purchaseApi'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'

const BuyCourseButton = ({courseId}) => {
  const [createCheckoutSession,{data,isLoading , isSuccess , isError , error}] = useCreateCheckoutSessionMutation()

      useEffect(()=>{
         if(isSuccess){
         if(data?.url){
          window.location.href = data.url  //redirect to stripe checkout
         }else{
          toast.error("Invalid response from server")
         }
         }
         if(isError){
          toast.error(error?.data?.message || "failed to create checkout session")
         }
      },[data,isSuccess,isError,error])
    

    const purchaseCourseHandler = async ()=>{
        await createCheckoutSession(courseId)
    }

  return (
    <>
      <Button className='w-full' onClick={purchaseCourseHandler} disabled={isLoading}>
        {
          isLoading ?
          <><Loader2 className='mr-2 h-4 w-4 animate-spin'/> Please Wait..</>
           : " Purchase Course"
        }
       </Button>

    </>
  )
}

export default BuyCourseButton
