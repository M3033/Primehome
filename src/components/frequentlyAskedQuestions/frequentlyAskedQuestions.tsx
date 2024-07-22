"use client";
import Image from "next/image";
import React from "react";
import { Button } from "../button/button";
import { usePathname } from "next/navigation";

export const FrequentlyAskedQuestions = ({
  data = [],
  btnTitle = "View All FAQ’s",
  btnClassName = "!bg-black border border-black",
  col1 = false,
}: {
  col1?: boolean;
  data: {
    id: number;
    title: string;
    description: string;
  }[];
  btnTitle?: string;
  btnClassName?: string;
}) => {
  const current = usePathname();
  return (
    <div className="mx-4 xl:mx-20">
      <div
        className={`grid ${
          col1 ? "md:grid-cols-1" : " md:grid-cols-2 border-b"
        }lg:grid-cols-3 border-black  pb-10  gap-5 mb-5`}
      >
        {data.map(
          ({
            id,
            description = " Our experience with Prime Homes was outstanding. Their               team&apos;s dedication and professionalism made finding our     dream home a breeze. Highly recommended!",
            title = "Exceptional Service!",
          }: {
            id: number;
            title: string;
            description: string;
          }) => (
            <div
              key={id}
              className="border shadow hover:scale-105 bg-[#162B6F] text-white duration-300 ease-in-out hidden md:block last:block  rounded-md p-5"
            >
              <div className="pt-5 md:flex-1">
                <h5 className="font-medium">{title}</h5>
                <p className="py-2 text-[13px] text-white mt-5">
                  {description}
                </p>
              </div>
              <div className="flex gap-4 items-center">
                <Button
                  hrefLink={current === "/" ? "/about" : "/properties"}
                  title={col1 ? "Learn More" : "Read More"}
                  className={`border border-white flex-1  md:w-max  my-4 transition duration-300 ease-linear ${
                    col1
                      ? "!hover:gray-500 bg-gray-100 !text-black "
                      : "hover:bg-black hover:text-black bg-transparent !text-white"
                  }`}
                />
              </div>
            </div>
          )
        )}
      </div>
      {!col1 ? (
        <>
          {" "}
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
        </>
      ) : null}
    </div>
  );
};
