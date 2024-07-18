import React from "react";
import { FeaturedPropertiesHeading } from "../featuredPropertiesHeading/featuredPropertiesHeading";
import Image from "next/image";

export const OurValues = () => {
  return (
    <div className="lg:flex mx-4  lg:-mt-0 lg:mr-4 xl:mx-20 lg:my-20 my-10">
      <div className="w-[70%] -ml-4 md:-ml-20">
        <FeaturedPropertiesHeading
          title="Our Values"
          description="Our story is one of continuous growth and evolution. We started as a small team with big dreams, determined to create a real estate platform that transcended the ordinary."
          showBtn={false}
        />
      </div>
      <div className="sm:border-8 border border-black sm:border-gray-100 lg:max-w-[50rem] w-full rounded-lg p-8">
        <div className="sm:flex items-center gap-6 border-b pb-5 border-black">
          <div className="sm:border-r border-b sm:border-b-0 w-full border-black">
            <div className="flex items-center ">
              <div className="relative h-11 w-11">
                <Image
                  fill
                  alt={"close"}
                  objectFit="contain"
                  className="absolute"
                  src="/assets/images/v1.png"
                />
              </div>
              <h2 className="px-2 text-black font-bold">Trust</h2>
            </div>
            <p className="text-[14px] text-gray-500 py-5 pr-4 lg:pr-0">
              Trust is the cornerstone of every successful real estate
              transaction.
            </p>
          </div>
          <div className="max-w-[50rem] w-full pt-4 sm:pt-0">
            <div className="flex items-center ">
              <div className="relative h-11 w-11">
                <Image
                  fill
                  alt={"close"}
                  objectFit="contain"
                  className="absolute"
                  src="/assets/images/v2.png"
                />
              </div>
              <h2 className="px-2 text-black font-bold">Excellence</h2>
            </div>
            <p className="text-[14px] text-gray-500 py-5">
              We set the bar high for ourselves. From the properties we list to
              the services we provide.
            </p>
          </div>
        </div>
        <div className="sm:flex items-center gap-6 pt-5 sm:border-black">
          <div className="sm:border-r border-b sm:border-b-0 w-full border-black">
            <div className="flex items-center ">
              <div className="relative h-11 w-11">
                <Image
                  fill
                  alt={"close"}
                  objectFit="contain"
                  className="absolute"
                  src="/assets/images/v3.png"
                />
              </div>
              <h2 className="px-2 text-black font-bold">Client-Centric</h2>
            </div>
            <p className="text-[14px] text-gray-500 py-5 pr-4 lg:pr-0">
              Your dreams and needs are at the center of our universe. We
              listen, understand.
            </p>
          </div>
          <div className="max-w-[50rem] w-full">
            <div className="flex items-center pt-4 sm:pt-0">
              <div className="relative h-11 w-11">
                <Image
                  fill
                  alt={"close"}
                  objectFit="contain"
                  className="absolute"
                  src="/assets/images/v4.png"
                />
              </div>
              <h2 className="px-2 text-black font-bold">Our Commitment</h2>
            </div>
            <p className="text-[14px] text-gray-500 py-5">
              We are dedicated to providing you with the highest level of
              service, professionalism, and support.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
