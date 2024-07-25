"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "../button/button";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    googleTranslateElementInit: () => void;
    google: {
      translate: {
        TranslateElement: {
          new (
            options: {
              pageLanguage: string;
              layout: any;
            },
            id: string
          ): void;
          InlineLayout: any;
        };
      };
    };
  }
}

export const NavbarComp = () => {
  const [isOpen, setIsOpen] = useState<boolean>(true);
  const [navOpen, setNavOpen] = useState<boolean>(false);
  const [pathName, setPathName] = useState<string>("");
  const [isScrolled, setIsScrolled] = useState(false);
  const current = usePathname();

  const handleClose = () => {
    setTimeout(() => {
      setIsOpen((prev) => !prev);
    }, 1000);
  };

  useEffect(() => {
    if (current == "/") {
      setPathName("Home");
    }
    if (current == "/about") {
      setPathName("/about");
    }
    if (current == "/properties") {
      setPathName("/properties");
    }
    if (current == "/prime-home-builders") {
      setPathName("/prime-home-builders");
    }
    if (current == "/services") {
      setPathName("/services");
    }
    if (current == "/contact") {
      setPathName("/contact");
    }
  }, [pathName, current]);

  useEffect(() => {
    // Load Google Translate script dynamically
    const loadGoogleTranslate = () => {
      const script = document.createElement("script");
      script.src =
        "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);

      // Cleanup function
      return () => {
        document.body.removeChild(script);
      };
    };

    loadGoogleTranslate();
  }, []);

  // Google Translate initialization function
  useEffect(() => {
    // Load Google Translate script dynamically
    const loadGoogleTranslate = () => {
      const script = document.createElement("script");
      script.src =
        "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);

      // Cleanup function
      return () => {
        document.body.removeChild(script);
      };
    };

    loadGoogleTranslate();
    // Google Translate initialization function
    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
        },
        "google_translate_element"
      );
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;

      // Set the state based on scroll position
      setIsScrolled(scrollTop > 50); // Example threshold, adjust as needed
    };

    window.addEventListener("scroll", handleScroll);

    // Clean up the event listener
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className={` ${isScrolled ? "bg-transparent" : ""}`}>
      {/* <div
        id="google_translate_element"
        className={`md:h-14 h-10 border bg-[#162B6F] border-[#162B6F] shadow-md  overflow-hidden fixed top-10 right-0 md:right-10 lg:right-10 z-[100] min-w-32 md:min-w-40 md:w-40 w-32  flex justify-center mx-2 lg:mx-4`}
      ></div> */}
      {isOpen ? (
        <div
          className={`${
            isScrolled ? "-translate-y-full" : "translate-y-0"
          } flex bg-white border-b transition-transform duration-300 text-[14px] border-gray-200 justify-center relative items-center h-16 md:h-14 px-4 sm:px-0 h-20 pr-10  w-full`}
        >
          <p className="text-xs sm:text-sm md:text-base">
            ✨Discover Your Dream Property, Construction and Agriculture with
            Prime Homes &nbsp;
            <Link href={"/about"} className="underline">
              Learn More
            </Link>
          </p>
          <Image
            width={22}
            height={22}
            alt={"close"}
            onClick={handleClose}
            className="self-center absolute md:right-6 lg:right-20 right-4 cursor-pointer"
            src="/assets/images/close.png"
          />
        </div>
      ) : null}
      <div
        className={` ${
          isScrolled ? "-translate-y-[200%]" : "translate-y-0"
        } flex justify-between -mb-40 items-center transition-transform duration-300 pb-5 px-2  xl:px-20 -ml-4"`}
      >
        <Link
          href="/"
          className="relative xl:bg-cover bg-contain h-20  md:h-24 w-[30rem] sm:w-[34rem] md:w-[24rem] ml-2 md:ml-1  xl:w-[28rem] xl:h-[8rem]"
        >
          <Image
            fill
            alt={"logo"}
            objectFit="cover"
            className="absolute"
            src="/assets/images/logo.jpeg"
          />
        </Link>
        <nav className="">
          <ul className="hidden xl:flex gap-4 text-white self-start px-2">
            <li>
              <Link
                onClick={() => setPathName("/")}
                className={`${
                  current === "/"
                    ? "border-white border text-sm py-2.5  px-4 rounded-md"
                    : current === "/about"
                    ? "!text-black"
                    : "text-sm py-2.5  px-4 rounded-md"
                }`}
                href={"/"}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                onClick={() => setPathName("/about")}
                href={"/about"}
                className={`${
                  current === "/about"
                    ? "border-black !text-black border text-sm py-2.5  px-4 rounded-md"
                    : "text-sm py-2.5  px-4 rounded-md"
                }`}
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                className={`${
                  current === "/properties"
                    ? "border-white border text-sm py-2.5  px-4 rounded-md"
                    : current === "/about"
                    ? "!text-black"
                    : "text-sm py-2.5  px-4 rounded-md"
                }`}
                href={"/properties"}
                onClick={() => setPathName("/properties")}
              >
                Properties
              </Link>
            </li>
            <li>
              <Link
                className={`${
                  current === "/prime-home-builders"
                    ? "border-white border text-sm py-2.5  px-4 rounded-md"
                    : current === "/about"
                    ? "!text-black"
                    : "text-sm py-2.5  px-4 rounded-md capitalize"
                }`}
                href={"/prime-home-builders"}
                onClick={() => setPathName("/prime-home-builders")}
              >
                Prime Home Builders
              </Link>
            </li>
            <li>
              <Link
                className={`${
                  current === "/services"
                    ? "border-white border text-sm py-2.5  px-4 rounded-md"
                    : current === "/about"
                    ? "!text-black"
                    : "text-sm py-2.5  px-4 rounded-md"
                }`}
                href={"/services"}
                onClick={() => setPathName("/services")}
              >
                Services
              </Link>
            </li>
          </ul>
        </nav>
        <div className="flex items-center gap-4">
          <button onClick={() => setPathName("/contact")}>
            <Button
              hrefLink={"/contact"}
              className="md:block hidden"
              title="Contact Us"
            />
          </button>
          <button
            onClick={() => setNavOpen((prev) => !prev)}
            className="relative xl:bg-cover xl:hidden bg-contain h-8 w-8"
          >
            <Image
              fill
              alt={"bar"}
              className="absolute"
              src="/assets/images/hamburger.png"
            />
          </button>
        </div>
      </div>
      {navOpen ? (
        <nav
          className={`${
            !navOpen
              ? "-translate-x-3.5"
              : "translate-x-0 min-h-screen top-0 left-0 fixed transition-all transform ease-linear duration-500 bg-white sm:px-20 sm:w-1/2 w-[80%] h-screen"
          }`}
        >
          <ul className="xl:hidden flex flex-col pt-20 gap-10 h-full">
            <li>
              <Link
                className={`${
                  current === "/"
                    ? "text-sm py-2.5 text-blue-500  px-4 rounded-md"
                    : "text-sm py-2.5  px-4 rounded-md"
                }`}
                href={"/"}
                onClick={() => setPathName("/")}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                className={`${
                  current === "/about"
                    ? "text-sm py-2.5 text-blue-500  px-4 rounded-md"
                    : "text-sm py-2.5  px-4 rounded-md"
                }`}
                href={"/about"}
                onClick={() => setPathName("/about")}
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                className={`${
                  current === "/properties"
                    ? "text-sm py-2.5 text-blue-500  px-4 rounded-md"
                    : "text-sm py-2.5  px-4 rounded-md"
                }`}
                href={"/properties"}
                onClick={() => setPathName("/properties")}
              >
                Properties
              </Link>
            </li>
            <li>
              <Link
                className={`${
                  current === "/prime-home-builders"
                    ? "text-sm py-2.5 text-blue-500  px-4 rounded-md"
                    : "text-sm py-2.5  px-4 rounded-md"
                }`}
                href={"/prime-home-builders"}
                onClick={() => setPathName("/prime-home-builders")}
              >
                Prime Home Builders
              </Link>
            </li>
            <li>
              <Link
                className={`${
                  current === "/services"
                    ? "text-sm py-2.5 text-blue-500  px-4 rounded-md"
                    : "text-sm py-2.5  px-4 rounded-md"
                }`}
                href={"/services"}
                onClick={() => setPathName("/services")}
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                className={`${
                  current === "/contact"
                    ? "text-sm py-2.5 text-blue-500  px-4 rounded-md"
                    : "text-sm py-2.5  px-4 rounded-md"
                }`}
                href={"/contact"}
                onClick={() => setPathName("/services")}
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </nav>
      ) : null}
    </div>
  );
};
