import React from "react";
import Image from "next/image";
import { Button } from "../button/button";

const data = [
  {
    id: 1,
    title: "Exceptional Service!",
    description:
      " Our experience with Prime Homes was outstanding. Their team&apos;s dedication and professionalism made finding our    dream home a breeze. Highly recommended!",
    image: "/assets/images/pic1.png",
    name: "Wade Warren",
  },
  {
    id: 2,
    title: "Efficient and Reliable",
    description:
      "Prime Homes provided us with top-notch service. They helped us sell our property quickly and at a great price. We couldn't be happier with the results.",
    image: "/assets/images/pic2.png",
    name: "Emelie Thomson",
  },
  {
    id: 3,
    title: "Trusted Advisors",
    description:
      "Prime Homes team guided us through the entire buying process. Their knowledge and commitment to our needs were impressive. Thank you for your support!",
    image: "/assets/images/pic3.png",
    name: "John Mans",
  },
];

export const TestimonialsComp = ({
  btnTitle = "View Testimonials",
  btnClassName = "bg-black text-white",
}: {
  btnTitle?: string;
  btnClassName?: string;
}) => {
  return (
    <div className="mx-4 xl:mx-20">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 border-black border-b pb-10  gap-5 mb-5">
        {data.map(({ id, title, image, description, name }) => (
          <div
            key={id}
            className="border  hover:-translate-y-[20px] duration-500 last:grid hidden sm:grid border-black rounded-md p-5"
          >
            <div>
              <div className="flex items-center gap-4">
                {Array.from({ length: 5 }).map((_, index: number) => (
                  <div key={index} className="relative h-8 mb-5 w-8">
                    <Image
                      alt={`star-${index + 1}`}
                      className="absolute inset-0 w-full h-full object-cover"
                      src="/assets/images/round-star.png"
                      layout="fill"
                    />
                  </div>
                ))}
              </div>
              <h5 className="font-medium">{title}</h5>
              <p className="py-2 text-[13px] text-black">{description}</p>
            </div>
            <div className="flex gap-4 items-center">
              <div className="relative h-10 my-5 w-10">
                <Image
                  alt={`Wade Warren`}
                  className="absolute inset-0 w-full h-full object-cover"
                  src={image}
                  layout="fill"
                />
              </div>
              <div>
                <h6>{name}</h6>
                <p className="text-gray-500 text-sm">Gambia</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="md:flex hidden  justify-between">
        <div className="flex items-center py-4">
          <p>01</p>&nbsp;of&nbsp;<p>60</p>
        </div>
        <div className="flex items-center gap-4 py-4">
          <div className="relative h-8 mb-5 w-8">
            <Image
              alt={`prev`}
              className="absolute inset-0 w-full h-full object-cover"
              src="/assets/images/prev.png"
              layout="fill"
            />
          </div>
          <div className="relative h-8 mb-5 w-8">
            <Image
              alt={`next`}
              className="absolute inset- w-full h-full object-cover"
              src="/assets/images/next.png"
              layout="fill"
            />
          </div>
        </div>
      </div>
      <div className="md:hidden gap-2 justify-between w-full  flex items-center  py-4">
        <Button title={btnTitle} className={btnClassName} />
        <div className="md:hidden gap-2 justify-end   flex items-center  py-4">
          <Image
            alt={`prev`}
            height={31}
            width={31}
            src="/assets/images/prev.png"
          />
          <div className="flex items-center">
            <p>01</p>&nbsp;of&nbsp;<p>60</p>
          </div>
          <Image
            alt={`next`}
            height={31}
            width={31}
            src="/assets/images/next.png"
          />
        </div>
      </div>
    </div>
  );
};
