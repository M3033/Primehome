import React from "react";
import { Metadata } from "next";
import { NavbarComp } from "@/components";
import HomeScreen from "./home/page";

export const metadata: Metadata = {
  title: "Home - Prime Homes",
  description:
    "Prime Home Builders is a Gambian-based construction company specializing in all kinds of buildings, residential and commercial. With over 5 years of experience, we have a proven track record of delivering high-quality construction projects on time and within budget.At Prime Home Builders, we pride ourselves on our commitment to customer satisfaction and our ability to exceed our clients' expectations. Our team of skilled professionals, including architects, engineers, project managers, and tradespeople, work together seamlessly to ensure that each project is completed to the highest standards.We offer a wide range of construction services, including planning, building, and are equipped to handle projects of all sizes and complexities. Our attention to detail, dedication to safety, and commitment to excellence have earned us a reputation as one of the top construction companies in the area.",
};

const App = () => {
  return (
    <>
      <div className="sticky top-0 z-50">
        <NavbarComp />
      </div>
      <HomeScreen />
    </>
  );
};

export default App;
