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
              includedLanguages: string;
              defaultLanguage: string;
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

  useEffect(() => {
    switch (current) {
      case "/":
        setPathName("Home");
        break;
      case "/about":
        setPathName("/about");
        break;
      case "/properties":
        setPathName("/properties");
        break;
      case "/prime-home-builders":
        setPathName("/prime-home-builders");
        break;
      case "/services":
        setPathName("/services");
        break;
      case "/contact":
        setPathName("/contact");
        break;
      default:
        setPathName("");
    }
  }, [current]);

  useEffect(() => {
    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        {
          includedLanguages: "en,fr,ar,nl",
          defaultLanguage: "en",
          pageLanguage: "en",
          layout:
            window.google.translate.TranslateElement.InlineLayout.DROP_DOWN,
        },
        "google_translate_element"
      );

      // Use MutationObserver to detect when the widget is updated
      const observer = new MutationObserver(() => {
        const selectElement: any = document.querySelector(
          "#goog-gt-widget select"
        );
        if (selectElement) {
          // Allowed languages
          const allowedLanguages = ["en", "fr", "ar", "dut"];

          // Set the dropdown to English and disable interaction
          selectElement.value = "en"; // Default to English

          // Hide all other options
          const options = selectElement.querySelectorAll("option");
          options.forEach((option: any) => {
            if (!allowedLanguages.includes(option.value)) {
              option.style.display = "none";
            } else {
              // Ensure the allowed options are visible
              option.style.display = "block";
            }
          });

          // Prevent user from changing the language
          selectElement.disabled = true;

          // Stop observing once the desired state is achieved
          observer.disconnect();
        }
      });

      // Observe changes to the #goog-gt-widget element
      observer.observe(document.body, {
        childList: true,
        subtree: true,
      });

      // Delay to ensure the widget is fully loaded
      setTimeout(() => {
        const selectElement: any = document.querySelector(
          "#goog-gt-widget select"
        );
        if (selectElement) {
          // Ensure English is selected by default
          selectElement.value = "en";
          selectElement.disabled = true;
        }
      }, 1000);
    };

    // Load Google Translate script
    const script = document.createElement("script");
    script.src =
      "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    script.async = true;
    document.body.appendChild(script);

    // Cleanup function to remove script when component unmounts
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.pageYOffset > 50); // Example threshold, adjust as needed
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className={` ${isScrolled ? "bg-transparent" : ""}`}>
      <div
        id="google_translate_element"
        className={`md:h-7 h-7 border overflow-hidden bg-gray-100 shadow-md rounded-sm focus:!border-0 focus:outline-none border-gray-200   fixed top-10 right-5 md:right-10 lg:right-10 z-[100] min-w-[7rem] md:min-w-[9rem] md:w-[9rem] w-[9.4rem] flex justify-center mx-2 lg:mx-4`}
      ></div>
      {isOpen && (
        <div
          className={`${
            isScrolled ? "-translate-y-full" : "translate-y-0"
          } flex bg-white border-b transition-transform duration-300 text-[14px] border-gray-200 justify-center relative items-center h-16 md:h-14 px-4 sm:px-0 h-20 pr-10  w-full`}
        >
          <p className="text-xs sm:text-sm md:text-base">
            ✨Discover Your Dream Property and Construction with Prime Homes
            &nbsp;
            <Link href={"/about"} className="underline">
              Learn More
            </Link>
          </p>
          <Image
            width={22}
            height={22}
            alt={"close"}
            onClick={() => setIsOpen(false)}
            className="self-center absolute md:right-6 lg:right-20 right-4 cursor-pointer"
            src="/assets/images/close.png"
          />
        </div>
      )}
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
        <nav>
          <ul className="hidden xl:flex gap-4 text-white self-start px-2">
            <li>
              <Link
                onClick={() => setPathName("/")}
                className={`${
                  current === "/"
                    ? "border-white border text-sm py-2.5 px-4 rounded-md"
                    : current == "/about"
                    ? "text-black text-sm py-2.5 px-4 rounded-md"
                    : "text-sm py-2.5 px-4 rounded-md"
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
                    ? "border-black text-black border text-sm py-2.5 px-4 rounded-md"
                    : "text-sm py-2.5 px-4 rounded-md"
                }`}
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                onClick={() => setPathName("/properties")}
                href={"/properties"}
                className={`${
                  current === "/properties"
                    ? "border-white border text-sm py-2.5 px-4 rounded-md"
                    : current == "/about"
                    ? "text-black text-sm py-2.5 px-4 rounded-md"
                    : "text-sm py-2.5 px-4 rounded-md"
                }`}
              >
                Properties
              </Link>
            </li>
            <li>
              <Link
                onClick={() => setPathName("/prime-home-builders")}
                href={"/prime-home-builders"}
                className={`${
                  current === "/prime-home-builders"
                    ? "border-white border text-sm py-2.5 px-4 rounded-md"
                    : current == "/about"
                    ? "text-black text-sm py-2.5 px-4 rounded-md"
                    : "text-sm py-2.5 px-4 rounded-md capitalize"
                }`}
              >
                Prime Home Builders
              </Link>
            </li>
            <li>
              <Link
                onClick={() => setPathName("/services")}
                href={"/services"}
                className={`${
                  current === "/services"
                    ? "border-white border text-sm py-2.5 px-4 rounded-md"
                    : current == "/about"
                    ? "text-black text-sm py-2.5 px-4 rounded-md"
                    : "text-sm py-2.5 px-4 rounded-md"
                }`}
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
      {navOpen && (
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
                onClick={() => setPathName("/")}
                className={`${
                  current === "/"
                    ? "text-sm py-2.5 text-blue-500 px-4 rounded-md"
                    : "text-sm py-2.5 px-4 rounded-md"
                }`}
                href={"/"}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                onClick={() => setPathName("/about")}
                className={`${
                  current === "/about"
                    ? "text-sm py-2.5 text-blue-500 px-4 rounded-md"
                    : "text-sm py-2.5 px-4 rounded-md"
                }`}
                href={"/about"}
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                onClick={() => setPathName("/properties")}
                className={`${
                  current === "/properties"
                    ? "text-sm py-2.5 text-blue-500 px-4 rounded-md"
                    : "text-sm py-2.5 px-4 rounded-md"
                }`}
                href={"/properties"}
              >
                Properties
              </Link>
            </li>
            <li>
              <Link
                onClick={() => setPathName("/prime-home-builders")}
                className={`${
                  current === "/prime-home-builders"
                    ? "text-sm py-2.5 text-blue-500 px-4 rounded-md"
                    : "text-sm py-2.5 px-4 rounded-md"
                }`}
                href={"/prime-home-builders"}
              >
                Prime Home Builders
              </Link>
            </li>
            <li>
              <Link
                onClick={() => setPathName("/services")}
                className={`${
                  current === "/services"
                    ? "text-sm py-2.5 text-blue-500 px-4 rounded-md"
                    : "text-sm py-2.5 px-4 rounded-md"
                }`}
                href={"/services"}
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                onClick={() => setPathName("/contact")}
                className={`${
                  current === "/contact"
                    ? "text-sm py-2.5 text-blue-500 px-4 rounded-md"
                    : "text-sm py-2.5 px-4 rounded-md"
                }`}
                href={"/contact"}
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
};
