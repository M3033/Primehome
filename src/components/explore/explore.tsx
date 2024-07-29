"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const listItems = [
  {
    id: 1,
    title: "Property Management",
    imagePath: "/assets/images/e1.png",
  },
  {
    id: 4,
    title: "Real Estate Development",
    imagePath: "/assets/images/e4.png",
  },
  {
    id: 5,
    title: "Construction",
    imagePath: "/assets/images/e2.png",
    link: "/prime-home-builders",
  },
  {
    id: 6,
    title: "Construction Management",
    imagePath: "/assets/images/e3.png",
  },
];

export const ExploreComp = () => {
  const current = usePathname();
  return (
    <div className="border-gray-100  border-y-[10px]">
      <div
        className={`grid grid-cols-2 border md:border-none  ${
          current === "/" ? "lg:grid-cols-4" : "lg:grid-cols-4 "
        }  border-black rounded-md p-2 md:grid-cols-3  items-center justify-between mx-4 xl:mx-20 my-6 gap-5`}
      >
        {listItems.map(({ id, title, imagePath, link }) => (
          <Link
            href={link ? link : "/"}
            key={id}
            className={`border hover:scale-105 duration-500 ease-linear cursor-pointer flex-1 border-black py-3 h-[9rem] flex flex-col items-center justify-center relative rounded-md  ${
              current === "/properties" ? "last:hidden" : ""
            } `}
          >
            <Image
              width={14}
              height={14}
              alt={"arrow-up"}
              className="self-center absolute right-4 top-4 cursor-pointer"
              src="/assets/images/arrow-up.png"
            />
            <div className="relative w-16 min-h-16 mt-4">
              <Image
                fill
                className="absolute"
                alt={"Explore"}
                src={imagePath}
              />
            </div>
            <h2 className="text-center py-3 px-2 sm:px-0 font-medium text-sm text-gray-800">
              {title}
            </h2>
          </Link>
        ))}
      </div>
    </div>
  );
};
