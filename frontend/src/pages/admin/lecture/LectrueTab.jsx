import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { useEditLectureMutation, useGetLectureByIdQuery, useRemoveLectureMutation } from "@/features/api/courseApi";
import axios from "axios";
import { Loader2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

const MEDIA_API = `http://localhost:8080/media`

const LectrueTab = () => {
   const navigate = useNavigate()  

  const [title,setTitle] = useState("");
  const[uploadVideoInfo,setUploadVideoInfo] = useState(null)
  const [isFree,setIsFree] = useState(false)
  const [mediaProgress,setMediaProgress] = useState(false)
  const[uploadProgress,setUploadProgress] = useState(0)
  const [btnDisable,setBtnDisable] = useState(true)
  const params = useParams()
  const {id,lectureId} = params

 
  const {data:lectureData} = useGetLectureByIdQuery(lectureId)
  const lecture = lectureData?.lecture
  useEffect(()=>{
       setTitle(lecture?.lectureTitle)
       setIsFree(lecture?.isPreviewFree)
       setUploadVideoInfo(lecture?.videoInfo)
  },[lectureData])
  const [editLecture,{data,isLoading,error,isSuccess}] = useEditLectureMutation()
  const [removeLecture,{isLoading:removeLoading,isSuccess:removeSuccess,data:removeData}] = useRemoveLectureMutation()

  const editLectureHandler = async()=>{
       editLecture({lectureTitle:title,videoInfo:uploadVideoInfo, isPreviewFree:isFree,courseId: id,lectureId})
  }
       

  // handle image upload
  const fileChangeHandler = async(e)=>{
    const file = e.target.files[0]
    if(file){
      const formData = new FormData();
      formData.append("file",file)
      setMediaProgress(true)
      try {
        const res = await axios.post(`${MEDIA_API}/upload-video`,formData,{
          onUploadProgress:({loaded,total})=>{
            setUploadProgress(Math.round((loaded*100/total)))
          },
          timeout: 60000, // 2 minutes

        })
        if(res.data.success){
          
          setUploadVideoInfo({videoUrl:res?.data?.data?.url,publicId:res?.data?.data?.public_id})
          setBtnDisable(false)
          toast.success(res?.data?.message)
        }
      } catch (error) {
        console.log(error)
        toast.error("video upload failed")
      }finally{
        setMediaProgress(false)
      }
    }
  }
  const removeLectureHandler = async()=>{
    await removeLecture(lectureId)
  }

  useEffect(()=>{
    if(isSuccess){
     toast.success(data.message)

    }
    if(error){
     toast.error(error.data.message)
    }
  },[isSuccess,error])

  useEffect(()=>{
     if(removeSuccess){
      toast.success(removeData.message)
      navigate(-1)
     }
  },[removeSuccess])


  return (
    <Card>
      <CardHeader className="">
        <div>
          <CardTitle>Edit Lecture</CardTitle>
          <CardDescription>
            Make change and click save when done
          </CardDescription>
        </div>
        <div className="flex items-center">
          <Button variant="destructive" onClick={removeLectureHandler} disabled={removeLoading}>
            {
              removeLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin"/> Please Waiting</> : "Remove Lecture"
            }
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label>Title</Label>
          <Input
            type="text"
            name=""
            placeholder="Ex. Introduction to JavaScript"
            className="w-[60%]"
           value={title}
           onChange={(e)=>setTitle(e.target.value)}
          />
        </div>
        <div>
          <Label>
            Video<span className="text-red-500">*</span>
          </Label>
          <Input type="file" name="" 
          className="w-fit"
           accept="video/*"
           onChange={fileChangeHandler} 
          />
        </div>
        <div className=" space-y-2">
          <div className="flex items-center space-x-2">
          <Switch 
          id="airplane-mode" 
           checked={isFree}
              onCheckedChange={(value) => setIsFree(value)}
            />
            <Label htmlFor="airplane-mode" >Is This Video Is FREE</Label>
          </div>
          {
            mediaProgress && (
              <div className="my-4">
                 <Progress value={uploadProgress} />
                 <p>{uploadProgress}% uploaded</p>
              </div>
            )
          }
        </div>
        <div className="mt-4">
           <Button onClick={editLectureHandler} disabled={isLoading}>
            {
              isLoading ?  <><Loader2 className="mr-2 h-4 w-4 animate-spin"/> Please Waiting</> : 'Update Lecture'
            }
           </Button>
          </div>
      </CardContent>
    </Card>
  );
};

export default LectrueTab;
