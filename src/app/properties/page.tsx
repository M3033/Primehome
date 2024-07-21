import {
  Button,
  Cards,
  EstateJourney,
  FeaturedPropertiesHeading,
  NavbarComp,
} from "@/components";
import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Properties - Prime Homes",
  description:
    "Prime Home Builders is a Gambian-based construction company specializing in all kinds of buildings, residential and commercial. With over 5 years of experience, we have a proven track record of delivering high-quality construction projects on time and within budget.At Prime Home Builders, we pride ourselves on our commitment to customer satisfaction and our ability to exceed our clients' expectations. Our team of skilled professionals, including architects, engineers, project managers, and tradespeople, work together seamlessly to ensure that each project is completed to the highest standards.We offer a wide range of construction services, including planning, building, and are equipped to handle projects of all sizes and complexities. Our attention to detail, dedication to safety, and commitment to excellence have earned us a reputation as one of the top construction companies in the area.",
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
      "A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood... ",
    option1: "4-Bedroom",
    option2: "3-Bedroom",
    option3: "Villa",
    image: "/assets/images/p1.png",
  },
  {
    id: 2,
    title: "Metropolitan Haven",
    description:
      "A chic and fully-furnished 2-bedroom apartment with panoramic city views... ",
    option1: "2-Bedroom",
    option2: "2-Bedroom",
    option3: "Villa",
    image: "/assets/images/h2.png",
  },
  {
    id: 3,
    title: "Rustic Retreat Cottage",
    description:
      "An elegant 3-bedroom, 2.5-bathroom townhouse in a gated community... ",
    option1: "3-Bedroom",
    option2: "3-Bedroom",
    option3: "Villa",
    image: "/assets/images/h3.png",
  },
];

const listOfProperties = [
  {
    id: 1,
    title: "Seaside Serenity Villa",
    description:
      "A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood... ",
    option1: "4-Bedroom",
    option2: "3-Bedroom",
    option3: "Villa",
    image: "/assets/images/h4.png",
  },
  {
    id: 2,
    title: "Metropolitan Haven",
    description:
      "A chic and fully-furnished 2-bedroom apartment with panoramic city views... ",
    option1: "2-Bedroom",
    option2: "2-Bedroom",
    option3: "Villa",
    image: "/assets/images/h5.png",
  },
  {
    id: 3,
    title: "Rustic Retreat Cottage",
    description:
      "An elegant 3-bedroom, 2.5-bathroom townhouse in a gated community... ",
    option1: "3-Bedroom",
    option2: "3-Bedroom",
    option3: "Villa",
    image: "/assets/images/h6.png",
  },
  {
    id: 4,
    title: "Seaside Serenity Villa",
    description:
      "A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood... ",
    option1: "4-Bedroom",
    option2: "3-Bedroom",
    option3: "Villa",
    image: "/assets/images/h7.png",
  },
  {
    id: 5,
    title: "Metropolitan Haven",
    description:
      "A chic and fully-furnished 2-bedroom apartment with panoramic city views... ",
    option1: "2-Bedroom",
    option2: "2-Bedroom",
    option3: "Villa",
    image: "/assets/images/h8.png",
  },
  {
    id: 6,
    title: "Rustic Retreat Cottage",
    description:
      "An elegant 3-bedroom, 2.5-bathroom townhouse in a gated community... ",
    option1: "3-Bedroom",
    option2: "3-Bedroom",
    option3: "Villa",
    image: "/assets/images/h9.png",
  },
  {
    id: 7,
    title: "Seaside Serenity Villa",
    description:
      "A stunning 4-bedroom, 3-bathroom villa in a peaceful suburban neighborhood... ",
    option1: "4-Bedroom",
    option2: "3-Bedroom",
    option3: "Villa",
    image: "/assets/images/h10.png",
  },
  {
    id: 8,
    title: "Metropolitan Haven",
    description:
      "A chic and fully-furnished 2-bedroom apartment with panoramic city views... ",
    option1: "2-Bedroom",
    option2: "2-Bedroom",
    option3: "Villa",
    image: "/assets/images/h11.png",
  },
  {
    id: 9,
    title: "Rustic Retreat Cottage",
    description:
      "An elegant 3-bedroom, 2.5-bathroom townhouse in a gated community... ",
    option1: "3-Bedroom",
    option2: "3-Bedroom",
    option3: "Villa",
    image: "/assets/images/h12.png",
  },
];

const Properties = () => {
  return (
    <>
      <div className="sticky top-0 z-50">
        <NavbarComp />
      </div>
      <div className="relative">
        <div className="relative h-[32vh] sm:h-[80vh] mb-[6.5rem] md:mb-0 md:h-screen w-full">
          <Image
            fill
            alt={"close"}
            objectFit="cover"
            className="absolute"
            src="/assets/images/properties-banner.png"
          />
          <div className="w-full h-full bg-black/50 absolute" />
        </div>
        <div className="absolute top-16 sm:top-16 md:top-20 left-4 right-4 xl:left-20 xl:right-20 xl:w-1/2">
          <h1 className="text-white font-bold text-xl sm:text-3xl md:text-4xl md:leading-[52px] font-sans">
            Find Your Dream Property
          </h1>
          <p className="text-white py-4 font-medium text-xs sm:text-sm md:text-base">
            Welcome to Prime Homes, where your dream property awaits in every
            corner of our beautiful world. Explore our curated selection of
            properties, each offering a unique story and a chance to redefine
            your life. With categories to suit every dreamer, your journey
          </p>
          <div className="md:flex hidden justify-center flex-col items-center min-w-[80vw]">
            <div className="sm:mt-14 min-w-[70vw] md:mt-8 grid-cols-2 grid sm:flex border-[10px] rounded-t-xl border-black items-center justify-center gap-5">
              <div className="text-black shadow flex-1  bg-white border h-[5.7rem] gap-100 flex  justify-between items-center border-black rounded-md pl-2 sm:pl-5 py-10">
                <input
                  type="text"
                  placeholder="Search For A Property"
                  className="outline-none flex-1 text-black placeholder:text-black"
                ></input>
                <div className="px-4">
                  <Button title="Find Property" className="h-[3.4rem]" />
                </div>
              </div>
            </div>
            <div className="grid-cols-2 min-w-full  grid sm:flex items-center justify-center gap-5">
              <div className="text-black shadow flex-1  bg-white border h-[5.7rem]  flex  justify-between items-center border-black rounded-xl px-4 py-10">
                <div className="flex items-center">
                  <div className="relative h-7 w-7 ">
                    <Image
                      fill
                      alt={"close"}
                      objectFit="contain"
                      className="absolute"
                      src="/assets/images/pb-1.png"
                    />
                  </div>
                  <h6>&nbsp;Location</h6>
                </div>
                <div className="flex items-center">
                  <div className="relative h-7 w-7 ">
                    <Image
                      fill
                      alt={"close"}
                      objectFit="contain"
                      className="absolute"
                      src="/assets/images/pb-2.png"
                    />
                  </div>
                  <h6>
                    &nbsp;Property Type{" "}
                    <select name="" id="" className="border border-black rounded">
                      <option value="">Rental</option>
                      <option value="">Sale</option>
                      <option value="">Land</option>
                    </select>
                  </h6>
                </div>
                <div className="flex items-center">
                  <div className="relative h-7 w-7 ">
                    <Image
                      fill
                      alt={"close"}
                      objectFit="contain"
                      className="absolute"
                      src="/assets/images/pb-3.png"
                    />
                  </div>
                  <h6>&nbsp;Pricing Range</h6>
                </div>
                <div className="flex items-center">
                  <div className="relative h-7 w-7 ">
                    <Image
                      fill
                      alt={"close"}
                      objectFit="contain"
                      className="absolute"
                      src="/assets/images/pb-4.png"
                    />
                  </div>
                  <h6>&nbsp;Property Size</h6>
                </div>
                <div className="flex items-center">
                  <div className="relative h-7 w-7 ">
                    <Image
                      fill
                      alt={"close"}
                      objectFit="contain"
                      className="absolute"
                      src="/assets/images/pb-5.png"
                    />
                  </div>
                  <h6>&nbsp;Build Year</h6>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="-mt-24 md:-mt-0">
        <FeaturedPropertiesHeading
          title="Discover a World of Possibilities"
          description="Our portfolio of properties is as diverse as your dreams. Explore the following categories to find the perfect property that resonates with your vision of home"
          showBtn={false}
        />
      </div>
      <Cards data={data} />
      <Cards data={listOfProperties} />

      <EstateJourney />
    </>
  );
};

export default Properties;
