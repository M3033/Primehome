import React from "react";
import Image from "next/image";
import { Button } from "../button/button";

export const PropertyValuesComp = ({
  data = [],
  titleProp = true,
  construction,
  cols2 = false,
}: {
  data: {
    id: number;
    title?: string;
    description: string;
    image: string;
  }[];
  titleProp?: boolean;
  construction?: boolean;
  cols2?: boolean;
}) => {
  return (
    <div className={`${cols2 ? "ml-0 mx-4 xl:mr-20" : "mx-4 xl:mx-20"}`}>
      <div
        className={`grid ${
          cols2 ? "md:!grid-cols-2" : "sm:!grid-cols-2 md:!grid-cols-3 "
        }  pb-10  gap-5 mb-5`}
      >
        {data.map(
          ({
            id,
            title,
            description,
            image,
          }: {
            id: number;
            title?: string;
            description: string;
            image: string;
          }) => (
            <div
              key={id}
              className="border border-black bg-[#162B6F] text-white hover:text-black hover:bg-gray-100 duration-700 ease-in-out color-white rounded-md p-5 hover:shadow-md hover:border-0"
            >
              <div className="pt-5">
                <div className="flex gap-4 items-center">
                  <div className="relative h-14 w-14">
                    <Image
                      fill
                      alt={title || ""}
                      objectFit="contain"
                      className="absolute"
                      src={image}
                    />
                  </div>
                  {titleProp ? <h5 className="font-medium ">{title}</h5> : null}
                </div>
                <p className="py-2 text-[13px]  mt-5">{description}</p>
              </div>
            </div>
          )
        )}
        {!cols2 ? (
          <div className="border hover:shadow-lg shadow-md border-gray-100 duration-500   rounded-md p-5 sm:col-span-2">
            <div className="pt-5">
              <div className="sm:flex gap-4 items-center justify-between">
                <div className="h-12">
                  {construction
                    ? "Farming project"
                    : "Unlock the Value of Your Property Today"}
                </div>
                {!construction ? (
                  <Button
                    title="Learn More"
                    className="bg-black hover!text-white w-full sm:w-auto hover:!scale-x-105 transition-all ease-linear hover:bg-gray-100 hover:border hover:!text-black duration-300 "
                  />
                ) : null}
              </div>
              <p className="py-2 text-[13px] text-black mt-5">
                {construction
                  ? "Ready to experience hassle-free property management? Explore our Property Management Service categories and let us handle the complexities while you enjoy the benefits of property ownership."
                  : "Ready to unlock the true value of your property? Explore our Property Selling Service categories and let us help you achieve   the best deal possible for your valuable asset."}
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};
