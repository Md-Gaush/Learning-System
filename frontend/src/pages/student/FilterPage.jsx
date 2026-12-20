import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import React, { useEffect, useState } from "react";

const categories = [
    {id:"nextjs",label:"Next "},
    {id:"data science",label:"Data Science"},
    {id:"frontend development",label:"Frontend Development"},
    {id:"fullstack development",label:"Fullstack Development"},
    {id:"backend development",label:"Backend Development"},
    {id:"mern stack devlopment",label:"MERN Stack Devlopment"},
    {id:"javascript",label:"JavaScript"},
    {id:"html",label:"Html"},
   
]


const FilterPage = ({handleFilterChange}) => {
   const [selectedCategories,setSelectedCategories] = useState("")
   const [sortByPrice,setSortByPrice] = useState("")

        const handleCategoryChange = (categoryId) =>{
            setSelectedCategories((prevCategories)=>{
              const newCategories = prevCategories.includes(categoryId) ? prevCategories.filter((id)=> id !== categoryId) : [...prevCategories,categoryId]
             // return the new array (important)
             return newCategories;
            })
        }
       

    const selectByPriceHandler = (selectedValue) => {
        setSortByPrice(selectedValue)
    }

    useEffect(()=>{
      handleFilterChange(selectedCategories,sortByPrice)
     
    },[selectedCategories,sortByPrice])
   

  return (
    <div className="w-full md:w-[20%]">
      <div className="flex items-center justify-between">
        <h1 className="font-semibold text-lg md:text-xl ">Filter Options</h1>
        <Select  onValueChange={(value)=>selectByPriceHandler(value)}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              <SelectLabel>Sort by price</SelectLabel>
              <SelectItem value="low">Low to High</SelectItem>
              <SelectItem value="high">High to Low</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      <Separator className="my-4" />
      <div>
        <h1 className="font-semibold mb-2">CATEGORY</h1>
        {
            categories.map((category)=>(
                <div className="flex items-center space-x-2 my-2" key={category.id}>
                    <Checkbox id={category.id} onCheckedChange={()=>{handleCategoryChange(category.id)}}/>
                        <Label className='text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70'>{category.label}</Label>
                </div>
            ))
        }
      </div>
    </div>
  );
};

export default FilterPage;
