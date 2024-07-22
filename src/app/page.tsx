"use client";
import React, { useEffect } from "react";
import { Metadata } from "next";
import { NavbarComp } from "@/components";
import HomeScreen from "./home/page";

// export const metadata: Metadata = {
//   title: "Home - Prime Homes",
//   description:
//     "Prime Home Builders is a Gambian-based construction company specializing in all kinds of buildings, residential and commercial. With over 5 years of experience, we have a proven track record of delivering high-quality construction projects on time and within budget.At Prime Home Builders, we pride ourselves on our commitment to customer satisfaction and our ability to exceed our clients' expectations. Our team of skilled professionals, including architects, engineers, project managers, and tradespeople, work together seamlessly to ensure that each project is completed to the highest standards.We offer a wide range of construction services, including planning, building, and are equipped to handle projects of all sizes and complexities. Our attention to detail, dedication to safety, and commitment to excellence have earned us a reputation as one of the top construction companies in the area.",
// };

const App = () => {
  useEffect(() => {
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
