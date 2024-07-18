import Image from "next/image";
import React from "react";
import { Button } from "../button/button";
import Link from "next/link";

export const FeaturedPropertiesHeading = ({
  showBtn = true,
  showTitle = true,
  description = " Explore our handpicked selection of featured properties. Each listing offers a glimpse into exceptional homes and investments  available through Prime Homes. Click &quot;`View Details&quot;` for  more information.",
  title = "Featured Properties",
  titleBtn = "View All Properties",
  descriptionClassName,
  whatsapp = false,
}: {
  showBtn?: boolean;
  showTitle?: boolean;
  description?: string;
  title?: string;
  titleBtn?: string;
  descriptionClassName?: string;
  whatsapp?: boolean;
}) => {
  const whatsappNumber = "+2202252662";

  return (
    <div className="py-10 mx-4 xl:mx-20">
      <div className="relative h-10 w-20">
        <Image
          fill
          alt={"close"}
          objectFit="contain"
          className="absolute"
          src={
            whatsapp ? "/assets/images/whatsapp.png" : "/assets/images/star.png"
          }
        />
      </div>
      <div className="md:flex justify-between">
        <div className={!showBtn ? "w-full" : "md:w-[70%]"}>
          <h1 className="text-2xl sm:text-4xl pt-3 font-bold">
            {showTitle ? title : ""}
          </h1>
          <p
            className={`${descriptionClassName} text-sm sm:text-[14px] text-gray-800 py-3 sm:py-5`}
          >
            {description}
          </p>
        </div>
        {showBtn && whatsapp ? (
          <>
            {whatsapp ? (
              <Link
                href={`https://api.whatsapp.com/send?phone=${encodeURIComponent(
                  whatsappNumber
                )}`}
              >
                <Button
                  className={` self-end hidden sm:block mb-5 w-max ${
                    whatsapp
                      ? "bg-[#162B6F] !block my-4 !w-full lg:!w-auto"
                      : "bg-black"
                  }`}
                  title={titleBtn}
                />
              </Link>
            ) : (
              <Button
                className={` self-end hidden sm:block mb-5 w-max ${
                  whatsapp
                    ? "bg-[#162B6F] !block my-4 !w-full lg:!w-auto"
                    : "bg-black"
                }`}
                title={titleBtn}
              />
            )}
          </>
        ) : null}
      </div>
    </div>
  );
};
