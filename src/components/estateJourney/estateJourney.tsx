import Image from "next/image";
import React from "react";
import { Button } from "../button/button";

export const EstateJourney = () => {
  return (
    <div className="relative">
      <div className="relative h-80 my-2 md:my-5 w-full">
        <Image
          alt={`Estate Journey Background`}
          className="absolute  w-full h-80 object-cover"
          src="/assets/images/estate-journey-background.png"
          layout="fill"
          objectFit="cover"
        />
      </div>
      <div className="md:flex items-center mx-4 xl:mx-20 absolute top-10 sm:top-20 md:top-16 xl:top-1/3">
        <div>
          {" "}
          <h1 className="text-2xl font-bold text-black">
            Start Your Real Estate Journey Today
          </h1>
          <p className="text-gray-500 text-xs md:text-base py-4 md:w-[90%] xl:w-[70%]">
            Your dream property is just a click away. Whether you&apos;re
            looking for a new home, a strategic investment, or expert real
            estate advice, Prime Homes is here to assist you every step of the
            way. Take the first step towards your real estate goals and explore
            our available properties or get in touch with our team for
            personalized assistance.
          </p>
        </div>
        <Button
          className="md:!min-w-max w-full md:w-auto"
          hrefLink="/properties"
          title="Explore Properties"
        />
      </div>
    </div>
  );
};
