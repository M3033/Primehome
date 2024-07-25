import Image from "next/image";
import Link from "next/link";
import React from "react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <div>
      <div className="px-4 xl:px-20 pt-10 xl:pt-20 pb-10 xl:flex items-center justify-between">
        <div className="">
          <div className="flex -ml-6 xl:-ml-24 justify-between xl:justify-start items-center pt-4 md:pt-8 pb-5 px-2  xl:px-20">
            <div className="relative xl:bg-cover bg-contain h-16 md:h-24 w-[14rem] sm:w-44 md:w-[22rem] ml-2 md:ml-1  xl:w-[18rem] xl:h-[5rem]">
              <Image
                fill
                alt={"logo"}
                objectFit="cover"
                className="absolute"
                src="/assets/images/logo.jpeg"
              />
            </div>
          </div>
          <div className="flex border px-4 max-w-fit my-4 justify-between items-center gap-4 rounded-md">
            <div className="relative hidden lg:block  h-5 w-5">
              <Image
                alt={`email`}
                className="absolute inset-0 w-full h-full object-cover"
                src="/assets/images/email.png"
                layout="mail"
                fill
              />
            </div>
            <input
              type="email"
              required
              className="border-none py-4 outline-none"
              placeholder="Enter Your Email"
            />
            <div className="relative text-black h-5 w-5">
              <Image
                alt={`send`}
                className="absolute w-full h-full  object-cover"
                src="/assets/images/send.png"
                layout="mail"
                fill
              />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10   md:gap-5 xl:gap-0 2xl:gap-5 xl:w-[65%] pt-5 xl:pt-0  md:self-end">
          <div className="flex-col flex gap-4">
            <Link href={"/"}>
              <h6 className="text-gray-500">Home</h6>
            </Link>
            <Link href={"/properties"}>
              <p>Properties</p>
            </Link>
            <Link href={"/"}>
              <p>Testimonials</p>
            </Link>
            <Link href={"/"}>
              <p>FAQ’s</p>
            </Link>
          </div>
          <div className="flex-col flex gap-4">
            <Link href={"/about"}>
              <h6 className="text-gray-500">About Us</h6>
            </Link>
            <Link href={"/about"}>
              {" "}
              <p>Our Works</p>
            </Link>
            <Link href={"/about"}>
              <p>Our Team</p>
            </Link>
            <Link href={"/"}>
              <p>Our Clients</p>
            </Link>
          </div>
          <div className="flex-col flex gap-4">
            <Link href={"/contact"}>
              <h6 className="text-gray-500">Contact Us</h6>
            </Link>
            <Link href={"/contact"}>Contact Form</Link>
            <Link href={"/"}>
              <p>Our Offices</p>
            </Link>
          </div>
          <div className="flex-col flex gap-4 min-w-max">
            <Link href={"/services"}>
              <h6 className="text-gray-500">Services</h6>
            </Link>
            <p>Property Management</p>
          </div>
        </div>
      </div>
      <div className="mx-4 xl:mx-20 pt-10 pb-5 xl:py-10 flex-col xl:flex items-center md:items-start   text-center xl:text-left justify-between">
        <div className="md:flex items-center text-sm md:text-base leading-relaxed md:leading-normal">
          <h6>
            Copyright {currentYear} &copy; Prime Homes. Designed by{" "}
            <a target="_black" href="https://haawi-tech.com/">
              Haawi Technologies.
            </a>
          </h6>{" "}
          &nbsp; &nbsp;
          <h6>Terms & Conditions</h6>
        </div>
        <div className="flex items-center justify-center md:justify-start mt-5 md:mt-0 md:gap-4">
          <Link
            href={"https://www.facebook.com/primehomesgm"}
            className="relative h-16 w-20 md:h-20 md:w-14  hover:scale-110 duration-500 ease-linear"
          >
            <Image
              fill
              alt={"close"}
              objectFit="cover"
              className="absolute  md:p-0 p-2 rounded-full"
              src="/assets/images/facebook.png"
            />
          </Link>
          <Link
            href={"https://www.instagram.com/primehomeltdgm/"}
            className="relative h-14 w-14 md:h-10 md:w-10  hover:scale-110 duration-500 ease-linear"
          >
            <Image
              fill
              alt={"close"}
              objectFit="contain"
              className="absolute md:p-0 p-2 rounded-full"
              src="/assets/images/instagram.png"
            />
          </Link>
          <Link
            href={"https://x.com/primehomesltdgm"}
            className="relative h-16 w-20 md:h-20 md:w-14 hover:scale-110 duration-500 ease-linear"
          >
            <Image
              fill
              alt={"close"}
              objectFit="cover"
              className="absolute  md:p-0 p-2 rounded-full"
              src="/assets/images/twitter.png"
            />
          </Link>
          <Link
            href={"https://youtu.be/z4H_X8jZBBQ?si=BPxFeyThiwAYoFRI"}
            className="relative h-16 w-20 md:h-20 md:w-14  hover:scale-110 duration-500 ease-linear"
          >
            <Image
              fill
              alt={"close"}
              objectFit="cover"
              className="absolute md:p-0 p-2 rounded-full"
              src="/assets/images/youtube.png"
            />
          </Link>
        </div>
      </div>
    </div>
  );
};
