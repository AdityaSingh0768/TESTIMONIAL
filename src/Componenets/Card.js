import React from "react";
import { FaQuoteLeft, FaQuoteRight } from "react-icons/fa";

export const Card = (props) => {
  let review = props.review;
  return (
    <div className="flex flex-col md:relative ">
      <div className="absolute top-[-7rem] z-[10]">
        <img
          src={review.image}
          className="spect-square rounded-full w-[140px] h-[140px] z-[25] mx-auto  "
          alt=""
        ></img>
        <div className="w-[140px] h-[140px] bg-violet-500 rounded-full absolute top-[-6px] z-[-1] left-[10px] "></div>
      </div>
      <div className="text-center  mt-7">
        <p className="font-bold text-2xl capitalize tracking-wider">{review.name}</p>
          <p className="text-sm uppercase text-violet-400">{review.job}</p>
      </div>

      <div className="text-violet-400  mx-auto mt-5">
        <FaQuoteLeft></FaQuoteLeft>
      </div>
      <div className="text-center mt-4 text-slate-500">{review.text}</div>
      <div className="text-violet-400  mx-auto mt-5">
        <FaQuoteRight></FaQuoteRight>
      </div>
    
    </div>
  );
};
