"use client";
import React, { useEffect } from "react";
import { NavbarComp } from "@/components";
import HomeScreen from "./home/page";

// Declare the google namespace to avoid TypeScript errors
declare global {
  interface Window {
    google: {
      translate: {
        TranslateElement: {
          new (
            options: {
              pageLanguage: string;
              layout: google.translate.TranslateElement.InlineLayout;
            },
            id: string
          ): void;
        };
        TranslateElement: {
          InlineLayout: typeof google.translate.TranslateElement.InlineLayout;
        };
      };
    };
  }
}

const App = () => {
  useEffect(() => {
    // Load Tawk.to script dynamically
    const loadTawkTo = () => {
      const s0 = document.getElementsByTagName("script")[0];
      const s1 = document.createElement("script");
      s1.async = true;
      s1.src = "https://embed.tawk.to/669e978ebecc2fed69290669/1i3do01qg";
      s1.charset = "UTF-8";
      s1.setAttribute("crossorigin", "*");
      s0.parentNode?.insertBefore(s1, s0);

      // Cleanup function
      return () => {
        s1.parentNode?.removeChild(s1);
      };
    };

    loadTawkTo();
  }, []);

 

  return (
    <>
     
      <div className="sticky top-0 z-50">
        <NavbarComp />
      </div>
      <HomeScreen />
      <div className="mx-4 xl:mx-20 flex justify-end items-center">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3881.2446457889077!2d-16.708841126155143!3d13.397172486958702!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xec299e4268b095d%3A0xca378e66f1067aef!2sPrime%20Homes%20Company%20Limited!5e0!3m2!1sen!2sng!4v1721301434212!5m2!1sen!2sng"
          width="800"
          height="600"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </>
  );
};

export default App;
