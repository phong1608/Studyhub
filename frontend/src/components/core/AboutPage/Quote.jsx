import React from 'react'
import HighlightText from '../HomePage/HighlightText'

const Quote = () => {
  return (
    <div className=" text-xl md:text-4xl font-semibold mx-auto py-5 pb-20 text-center text-white">
        Chúng tôi tự tin về chất lượng giảng dạy của chúng tôi. Nền tảng chúng tối  <HighlightText text={"kết hợp công nghệ tiên tiến"} />,{" "}
        <span className="bg-gradient-to-b from-[#FF512F] to-[#F09819] text-transparent bg-clip-text font-bold">
             kèm nội dung hấp dẫn
        </span>
        , và cộng đồng hỗ trợ để mang lại cho bạn một{" "}
        
        <span className="bg-gradient-to-b from-[#E65C00] to-[#F9D423] text-transparent bg-clip-text font-bold">
            {" "}
            trải nghiệm học tập vượt trội
        </span> 
    </div>
  )
}

export default Quote