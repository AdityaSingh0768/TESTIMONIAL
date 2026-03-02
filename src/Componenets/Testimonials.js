import React, { useState } from "react";
import { Card } from "./Card";
import {FiChevronLeft,FiChevronRight } from 'react-icons/fi'
export const Testimonials = (props) => {
 let [index,setindex]=useState(0)
  let reviews = props.reviews;
  function leftshifthanlder(){
      if (index-1<0){
        setindex(reviews.length-1);
      }else{
      setindex(index-1)
      }
  }

  function rightshifthanlder(){
     if (index+1>=reviews.length){
        setindex(0);
      }else{
      setindex(index+1)
      }

  }
   function surprisehandler(){
          let randomIndex = Math.floor(Math.random() * reviews.length);
           setindex(randomIndex);
   }
  return (
    <div className="w-[85vw] md:w-[700px] rounded-md bg-white flex flex-col justify-center items-center mt-10 p-10 transition-all duration-700 hover:shadow-xl">
      <Card review={reviews[index]}></Card>

        <div className="flex text-3xl mt-10 gap-3 text-violet-400 font-bold mx-auto">
        <button className="cursor-pointer  hover:text-violet-500"
        onClick={leftshifthanlder}><FiChevronLeft></FiChevronLeft></button>
        <button className="cursor-pointer  hover:text-violet-500" onClick={rightshifthanlder}><FiChevronRight></FiChevronRight></button>
      </div>
      <div className="mt-6"><button
      onClick={surprisehandler} className="bg-violet-400 hover:bg-violet-500 transition-all duration-200 cursor-pointer  px-10 py-2 rounded-md font-bold text-white text-lg">Surprise Me</button>
       </div>
    </div>
  );
};
