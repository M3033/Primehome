"use client";
import React, { useState } from "react";
import { Button } from "../button/button";
import Image from "next/image";
import Link from "next/link";
import { Slide } from "react-slideshow-image";
import "react-slideshow-image/dist/styles.css";

const spanStyle = {
  padding: "20px",
  background: "#efefef",
  color: "#000000",
};

const divStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundSize: "cover",
  height: "240px",
};

const kololiSandImage = [
  {
    url: "/assets/images/sand.png",
  },
  {
    url: "/assets/images/sand-1.png",
  },
  {
    url: "/assets/images/sand-2.png",
  },
  {
    url: "/assets/images/sand-3.png",
  },
  {
    url: "/assets/images/sand-4.png",
  },
  {
    url: "/assets/images/sand-5.png",
  },
  {
    url: "/assets/images/sand-6.png",
  },
];

const RelaxWaterFrontImage = [
  {
    url: "/assets/images/water-front.png",
  },
  {
    url: "/assets/images/r1.png",
  },
  {
    url: "/assets/images/r2.png",
  },
  {
    url: "/assets/images/r3.png",
  },
  {
    url: "/assets/images/r4.png",
  },
  {
    url: "/assets/images/r5.png",
  },
  {
    url: "/assets/images/r6.png",
  },
  {
    url: "/assets/images/r7.png",
  },
  {
    url: "/assets/images/r8.png",
  },
  {
    url: "/assets/images/r9.png",
  },
];

const TanjiImage = [
  {
    url: "/assets/images/t1.png",
  },
  {
    url: "/assets/images/t2.png",
  },
  {
    url: "/assets/images/t3.png",
  },
  {
    url: "/assets/images/t4.png",
  },
  {
    url: "/assets/images/t5.png",
  },
  {
    url: "/assets/images/t6.png",
  },
  {
    url: "/assets/images/t7.png",
  },
  {
    url: "/assets/images/t8.png",
  },
  {
    url: "/assets/images/t9.png",
  },
  {
    url: "/assets/images/t10.png",
  },
];

const OurWork1 = [
  {
    url: "/assets/images/c13.jpg",
  },
  {
    url: "/assets/images/c14.jpg",
  },
  {
    url: "/assets/images/c16.jpg",
  },
];
const OurWork2 = [
  {
    url: "/assets/images/c18.jpg",
  },
  {
    url: "/assets/images/c19.jpg",
  },
  {
    url: "/assets/images/c21.jpg",
  },
];

const slideImages = [
  {
    url: "/assets/images/h9.png",
  },
  {
    url: "/assets/images/h11.png",
  },
  {
    url: "/assets/images/h12.png",
  },
  {
    url: "/assets/images/h10.png",
  },
  {
    url: "/assets/images/h8.png",
  },
  {
    url: "/assets/images/h7.png",
  },
];

const primeHomeBuilders = [
  {
    url: "/assets/images/c2.jpg",
  },
  {
    url: "/assets/images/c3.jpg",
  },
  {
    url: "/assets/images/c5.jpg",
  },
  {
    url: "/assets/images/c9.jpg",
  },
  {
    url: "/assets/images/c11.jpg",
  },
];

const primeHomeBuilders2 = [
  {
    url: "/assets/images/c7.jpg",
  },
  {
    url: "/assets/images/c8.jpg",
  },

  {
    url: "/assets/images/c12.jpg",
  },
];

const Dalaba = [
  {
    url: "/assets/images/r3.jpeg",
  },
  {
    url: "/assets/images/d1.jpeg",
  },

  {
    url: "/assets/images/d2.jpeg",
  },
  {
    url: "/assets/images/d3.jpeg",
  },
  {
    url: "/assets/images/d4.jpeg",
  },
  {
    url: "/assets/images/d5.jpeg",
  },
  {
    url: "/assets/images/d6.jpeg",
  },
  {
    url: "/assets/images/d7.jpeg",
  },
  {
    url: "/assets/images/d8.jpeg",
  },
  {
    url: "/assets/images/d9.jpeg",
  },
  {
    url: "/assets/images/d10.jpeg",
  },
];

interface IData {
  data: {
    id: number;
    title: string;
    description: string;
    option1?: string;
    option2?: string;
    option3?: string;
    option4?: string;
    headquarter?: string;
    image?: string;
    price?: string;
  }[];
  btnTitle?: string;
  btnClassName?: string;
  address?: boolean;
  slide?: boolean;
  kololiSand?: boolean;
  noSlideButton?: boolean;
  relaxWater?: boolean;
  tanji?: boolean;
  about?: boolean;
  ourWork2?: boolean;
  primeHomes?: boolean;
  primeHomes2?: boolean;
  propertiesGrid?: boolean;
  dalaba?: boolean;
}

export const Cards: React.FC<IData> = ({
  data,
  btnTitle = "View All Properties",
  btnClassName = "bg-white !text-black border border-black ",
  address,
  slide = false,
  kololiSand = false,
  noSlideButton = true,
  relaxWater = false,
  tanji = false,
  about = false,
  ourWork2 = false,
  primeHomes = false,
  primeHomes2 = false,
  propertiesGrid = false,
  dalaba = false,
}) => {
  const [descriptionLength, setDescriptionLength] = useState<number>(100);
  const [name, setName] = useState(
    slide ? slideImages : kololiSand ? kololiSandImage : []
  );
  const whatsappNumber = "+2202252662";

  return (
    <div className={`mx-4 relative  ${propertiesGrid ? "mx-2" : "xl:mx-20"}`}>
      <div
        className={`grid md:grid-cols-1 min-w-full flex-1  lg:grid-cols-2 ${
          address
            ? "xl:grid-cols-2"
            : propertiesGrid
            ? "lg:grid-cols-1 xl:grid-cols-1"
            : "xl:grid-cols-3"
        }   pb-10   gap-5 mb-5 ${noSlideButton ? "" : "border-b border-black"}`}
      >
        {data?.map(
          ({
            id,
            title,
            description,
            option1,
            option2,
            option3,
            option4,
            headquarter,
            image,
            price,
          }) => (
            <div
              key={id}
              className={`border block overflow-hidden hover:scale-105 ${
                slide ||
                kololiSand ||
                relaxWater ||
                tanji ||
                about ||
                ourWork2 ||
                primeHomes ||
                primeHomes2 ||
                dalaba
                  ? "max-w-[23rem] sm:max-w-[40rem] md:max-w-full"
                  : ""
              }  cursor-pointer duration-500 ease-out hover:shadow-lg hover:border-gray-200 border-black rounded-md p-5`}
            >
              <div className="text-sm mt-5 mb-3">{headquarter}</div>
              <div>
                {!address &&
                !slide &&
                !kololiSand &&
                !relaxWater &&
                !tanji &&
                !ourWork2 &&
                !primeHomes &&
                !primeHomes2 &&
                !dalaba &&
                !about ? (
                  <div>
                    <div className="relative h-60 mb-5 w-full">
                      <Image
                        alt={title}
                        fill
                        className="absolute"
                        src={image || ""}
                      />
                    </div>
                  </div>
                ) : null}
                {slide ? (
                  <Slide>
                    {slideImages.map((slideImage, index) => (
                      <div className="max-h-60" key={index}>
                        <div
                          style={{
                            ...divStyle,
                            backgroundImage: `url(${slideImage.url})`,
                          }}
                        ></div>
                      </div>
                    ))}
                  </Slide>
                ) : null}
                {kololiSand && !relaxWater && !about && !ourWork2 ? (
                  <Slide>
                    {kololiSandImage.map((slideImage, index) => (
                      <div className="" key={index}>
                        <div
                          style={{
                            ...divStyle,
                            backgroundImage: `url(${slideImage.url})`,
                          }}
                        ></div>
                      </div>
                    ))}
                  </Slide>
                ) : null}
                {about && !ourWork2 ? (
                  <Slide>
                    {OurWork1.map((slideImage, index) => (
                      <div className="h-60" key={index}>
                        <div
                          className="h-60"
                          style={{
                            ...divStyle,
                            backgroundImage: `url(${slideImage.url})`,
                          }}
                        ></div>
                      </div>
                    ))}
                  </Slide>
                ) : null}
                {!about && !ourWork2 && primeHomes ? (
                  <Slide>
                    {primeHomeBuilders.map((slideImage, index) => (
                      <div className="h-60" key={index}>
                        <div
                          className="h-60"
                          style={{
                            ...divStyle,
                            backgroundImage: `url(${slideImage.url})`,
                          }}
                        ></div>
                      </div>
                    ))}
                  </Slide>
                ) : null}
                {!about && !ourWork2 && primeHomes2 && !primeHomes ? (
                  <Slide>
                    {primeHomeBuilders2.map((slideImage, index) => (
                      <div className="h-60" key={index}>
                        <div
                          className="h-60"
                          style={{
                            ...divStyle,
                            backgroundImage: `url(${slideImage.url})`,
                          }}
                        ></div>
                      </div>
                    ))}
                  </Slide>
                ) : null}
                <div className="">
                  {ourWork2 && !about ? (
                    <Slide>
                      {OurWork2.map((slideImage, index) => (
                        <div className="h-60" key={index}>
                          <div
                            style={{
                              ...divStyle,
                              backgroundImage: `url(${slideImage.url})`,
                            }}
                          ></div>
                        </div>
                      ))}
                    </Slide>
                  ) : null}
                </div>
                <div>
                  {relaxWater && !kololiSand ? (
                    <Slide>
                      {RelaxWaterFrontImage.map((slideImage, index) => (
                        <div className="" key={index}>
                          <div
                            style={{
                              ...divStyle,
                              backgroundImage: `url(${slideImage.url})`,
                            }}
                          ></div>
                        </div>
                      ))}
                    </Slide>
                  ) : null}
                </div>
                <div>
                  {!relaxWater && !kololiSand && tanji ? (
                    <Slide>
                      {TanjiImage.map((slideImage, index) => (
                        <div className="" key={index}>
                          <div
                            style={{
                              ...divStyle,
                              backgroundImage: `url(${slideImage.url})`,
                            }}
                          ></div>
                        </div>
                      ))}
                    </Slide>
                  ) : null}
                </div>
                <div>
                  {!relaxWater && !kololiSand && !tanji && Dalaba ? (
                    <Slide>
                      {Dalaba.map((slideImage, index) => (
                        <div className="" key={index}>
                          <div
                            style={{
                              ...divStyle,
                              backgroundImage: `url(${slideImage.url})`,
                            }}
                          ></div>
                        </div>
                      ))}
                    </Slide>
                  ) : null}
                </div>
                <h5 className="font-medium">{title}</h5>
                <p className="py-2 text-[13px] font-medium text-gray-500">
                  {description.substring(0, descriptionLength)}

                  {!title.includes("5 Bedroom") ? (
                    <>
                      {descriptionLength === 100 ? (
                        <button
                          onClick={() => setDescriptionLength(1000)}
                          className="text-black text-sm border-b border-black"
                        >
                          Read More
                        </button>
                      ) : (
                        <button
                          onClick={() => setDescriptionLength(100)}
                          className="text-black text-sm border-b border-black"
                        >
                          Close
                        </button>
                      )}
                    </>
                  ) : null}
                </p>

                <div
                  className={`${
                    address
                      ? "gap-6 mt-4 !grid-cols-1 sm:!grid-cols-2"
                      : " md:flex flex-wrap"
                  } grid grid-cols-2 items-center justify-between gap-1`}
                >
                  <p className="border px-2 min-w-max  flex-1 text-center flex items-center justify-center gap-1 border-black rounded-full text-sm py-1">
                    <div className="relative h-3.5 w-3.5">
                      <Image
                        alt={title}
                        objectFit="cover"
                        fill
                        className="absolute"
                        src={`/assets/images/${
                          address ? "mail.png" : "pi1.png"
                        }`}
                      />
                    </div>
                    {option1}
                  </p>
                  <p className="border min-w-max px-2 flex-1 text-center justify-center flex items-center gap-1 border-black rounded-full text-sm py-1">
                    <div className="relative h-3.5 w-3.5">
                      <Image
                        alt={title}
                        objectFit="cover"
                        fill
                        className="absolute"
                        src={`/assets/images/${
                          address ? "phone.png" : "pi2.png"
                        }`}
                      />
                    </div>
                    {option2}
                  </p>
                  <p className="border min-w-max  px-2 flex-1 justify-center text-center flex items-center gap-1 border-black rounded-full text-sm py-1">
                    <div className="relative h-3.5 w-3.5">
                      <Image
                        alt={title}
                        objectFit="cover"
                        fill
                        className="absolute"
                        src={`/assets/images/${
                          address ? "location.png" : "pi3.png"
                        }`}
                      />
                    </div>
                    {option3}
                  </p>
                  {option4 ? (
                    <p className="border min-w-max  px-2 flex-1 justify-center text-center flex items-center gap-1 border-black rounded-full text-sm py-1">
                      <div className="relative h-3.5 w-3.5">
                        <Image
                          alt={title}
                          objectFit="cover"
                          fill
                          className="absolute"
                          src={`/assets/images/${
                            address ? "location.png" : "pi3.png"
                          }`}
                        />
                      </div>
                      {option4}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="flex justify-between items-end flex-wrap gap-4">
                {!address ? (
                  <div>
                    <p className="pt-6 pb-1 text-sm">Price</p>
                    <h5 className="font-medium">{price ?? "TBD"}</h5>
                  </div>
                ) : null}
                <Link
                  href={`https://api.whatsapp.com/send?phone=${encodeURIComponent(
                    whatsappNumber
                  )}`}
                >
                  <Button
                    className={`${
                      address ? "!w-full mt-6" : "w-auto"
                    } self-end hover:!scale-x-105 transition-all ease-linear hover:bg-gray-100 hover:border hover:!text-black duration-300 `}
                    title={address ? "Get Direction" : "Book Property"}
                  />
                </Link>
              </div>
            </div>
          )
        )}
      </div>
      {!address && !noSlideButton ? (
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
      ) : null}
      <div
        className={`md:hidden gap-2  justify-between w-full  flex items-center  ${
          address ? "sm:py-4" : "pb-3"
        }`}
      >
        <Button
          hrefLink={"/properties"}
          title={btnTitle}
          className={btnClassName}
        />
        {!address ? (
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
        ) : null}
      </div>
    </div>
  );
};
