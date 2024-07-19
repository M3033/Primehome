import {
  EstateJourney,
  ExploreComp,
  FeaturedPropertiesHeading,
  FrequentlyAskedQuestions,
  NavbarComp,
  PropertyValuesComp,
} from "@/components";
import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Services - Prime Homes",
  description:
    "Prime Home Builders is a Gambian-based construction company specializing in all kinds of buildings, residential and commercial. With over 5 years of experience, we have a proven track record of delivering high-quality construction projects on time and within budget.At Prime Home Builders, we pride ourselves on our commitment to customer satisfaction and our ability to exceed our clients' expectations. Our team of skilled professionals, including architects, engineers, project managers, and tradespeople, work together seamlessly to ensure that each project is completed to the highest standards. We offer a wide range of construction services, including planning, building, and are equipped to handle projects of all sizes and complexities. Our attention to detail, dedication to safety, and commitment to excellence have earned us a reputation as one of the top construction companies in the area.",
};

const listItems = [
  {
    id: 1,
    title: "200+",
    description: "Happy Customers",
  },
  {
    id: 1,
    title: "10+",
    description: "Properties For Clients",
  },
  {
    id: 1,
    title: "16+",
    description: "Years of Experience",
  },
];

const data = [
  {
    id: 1,
    title: "Seaside Serenity Villa",
    description:
      "A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood... Read More",
  },
  {
    id: 2,
    title: "Seaside Serenity Villa",
    description:
      "A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood... Read More",
  },
  {
    id: 3,
    title: "Seaside Serenity Villa",
    description:
      "A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood... Read More",
  },
];

const propertyValue = [
  {
    id: 1,
    title: "Valuation Mastery",
    description:
      "Discover the true worth of your property with our expert valuation services.",
    image: "/assets/images/unlock-1.png",
  },
  {
    id: 2,
    title: "Strategic Marketing",
    description:
      "Selling a property requires more than just a listing; it demands a strategic marketing approach.",
    image: "/assets/images/unlock-2.png",
  },
  {
    id: 3,
    title: "Negotiation Wizardry",
    description:
      "Negotiating the best deal is an art, and our negotiation experts are masters of it.",
    image: "/assets/images/unlock-3.png",
  },
  {
    id: 4,
    title: "Closing Success",
    description:
      "A successful sale is not complete until the closing. We guide you through the intricate closing process.",
    image: "/assets/images/unlock-4.png",
  },
];

const constructionManagement = [
  {
    id: 1,
    description:
      "Our Tenant Management services ensure that your tenants have a smooth and reducing vacancies.",
    image: "/assets/images/const-1.png",
  },
  {
    id: 2,
    description:
      "Say goodbye to property maintenance headaches. We handle all aspects of property upkeep.",
    image: "/assets/images/const-2.png",
  },
  {
    id: 3,
    description:
      "Managing property finances can be complex. Our financial experts take care of rent collection",
    image: "/assets/images/const-3.png",
  },
  {
    id: 4,
    description:
      "Stay compliant with property laws and regulations effortlessly.",
    image: "/assets/images/const-4.png",
  },
];

const investment = [
  {
    id: 1,
    title: "Market Insight",
    description:
      "Stay ahead of market trends with our expert Market Analysis. We provide in-depth insights into real estate market conditions",
    image: "/assets/images/i1.png",
  },
  {
    id: 2,
    title: "ROI Assessment",
    description:
      "Make investment decisions with confidence. Our ROI Assessment services evaluate the potential returns on your investments",
    image: "/assets/images/i2.png",
  },
  {
    id: 3,
    title: "Customized Strategies",
    description:
      "Every investor is unique, and so are their goals. We develop Customized Investment Strategies tailored to your specific needs",
    image: "/assets/images/i3.png",
  },
  {
    id: 4,
    title: "Diversification Mastery",
    description:
      "Diversify your real estate portfolio effectively. Our experts guide you in spreading your investments across various property types and locations",
    image: "/assets/images/i4.png",
  },
];

const smartInvestment = [
  {
    id: 1,
    title: "Unlock Your Investment Potential",
    description:
      "Explore our Property Management Service categories and let us handle the complexities while you enjoy the benefits of property ownership.",
  },
];

const content = [
  {
    id: 1,
    title: "Others Services",
    description:
      "Prime Homes: Your one-stop real estate solution for valuation, research, portfolio management, and more expert services.",
    image: "/assets/images/i1.png",
  },
  {
    id: 2,
    title: "Farming",
    description:
      "Maximize farming investments with data-driven decisions. Our ROI Assessment evaluates potential returns on farm, land and investments.",
    image: "/assets/images/i2.png",
  },
];

const contentManagement = [
  {
    id: 1,
    title: "Unlock Your Content management",
    description:
      "Explore our Content Management Service categories and let us handle the complexities while you enjoy the benefits of engaging content and streamlined operations.",
  },
];

const Services = () => {
  return (
    <>
      <div className="sticky top-0 z-50">
        <NavbarComp />
      </div>
      <div className="relative">
        <div className="relative h-[33vh] xl:h-[65vh] w-full">
          <Image
            fill
            alt={"close"}
            objectFit="cover"
            className="absolute"
            src="/assets/images/services-banner.png"
          />
          <div className="w-full h-full bg-black/50 absolute" />
        </div>
        <div className="absolute top-10 xl:top-20 sm:top-10 md:top-18 xl:left-20 px-4 md:0 lg:right-60 xl:w-1/2">
          <h1 className="text-white font-bold text-2xl sm:text-4xl sm:leading-[52px] font-sans">
            Elevate Your Real Prime Homes Experience
          </h1>
          <p className="text-white py-4 font-medium text-xs sm:text-sm md:text-base">
            Welcome to Prime Homes, where your real estate aspirations meet
            expert guidance. Explore our comprehensive range of services, each
            designed to cater to your unique needs and dreams.
          </p>
        </div>
      </div>
      <ExploreComp />
      <FeaturedPropertiesHeading
        title="Unlock Property Value"
        description="Selling your property should be a rewarding experience, and at Prime Homes, we make sure it is. Our Property Selling Service is designed to maximize the value of your property, ensuring you get the best deal possible. Explore the categories below to see how we can help you at every step of your selling journey"
        showBtn={false}
      />
      <PropertyValuesComp data={propertyValue} />
      <div className="xl:max-w-[80vw]">
        <FeaturedPropertiesHeading
          title="Construction Management"
          description="Owning a property should be a pleasure, not a hassle. Prime Homes Property Management Service takes the stress out of property ownership, offering comprehensive solutions tailored to your needs. Explore the categories below to see how we can make property management effortless for you"
          showBtn={false}
        />
      </div>
      <PropertyValuesComp
        construction
        data={constructionManagement}
        titleProp={false}
      />
      <div className="grid xl:grid-cols-2 items-center justify-between">
        <div>
          <FeaturedPropertiesHeading
            title="Smart Investments, Informed Decisions"
            description="Building a real estate portfolio requires a strategic approach. Prime Homes Investment Advisory Service empowers you to make smart investments and informed decisions."
            showBtn={false}
          />
          <div className="pl-0 xl:pl-0">
            <FrequentlyAskedQuestions btnClassName="!text-black" col1 data={smartInvestment} />
          </div>
        </div>
        <div className="pl-4 xl:pl-0">
          <PropertyValuesComp construction cols2 data={investment} />
        </div>
      </div>
      <div className="grid xl:grid-cols-2 items-center justify-between">
        <div className="pl-0 xl:pl-0">
          <FeaturedPropertiesHeading
            title="Content Management"
            description="Building a real estate portfolio requires a strategic approach. Prime Homes Investment Advisory Service empowers you to make smart investments and informed decisions."
            showBtn={false}
          />
          <div className="pl-0 xl:pl-0">
            <FrequentlyAskedQuestions col1 data={contentManagement} />
          </div>
        </div>
        <div className="pl-4 xl:pl-0">
          <PropertyValuesComp construction cols2 data={content} />
        </div>
      </div>
      <EstateJourney />
    </>
  );
};

export default Services;
