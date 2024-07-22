import {
  Button,
  Cards,
  EstateJourney,
  ExploreComp,
  FeaturedPropertiesHeading,
  FrequentlyAskedQuestions,
  TestimonialsComp,
} from "@/components";
import Image from "next/image";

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
      "The Prime Residence Apartment at the Airport Residence is proposed to be sold for $64,999. Spacious luxurious Unfurnished 2 bedroom apartment,, 2 bathrooms, kitchen, dining and living room. Units are surrounded will balconies. ",
    option1: "2 bedroom",
    option2: "2 bathrooms",
    option3: "kitchen",
    image: "/assets/images/h3.png",
  },
];

const question = [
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

const HomeScreen = () => {
  return (
    <div className="relative">
      <div className="relative h-[120.5vh] sm:h-[120vh] md:h-[60vh] mb-[6.5rem] md:mb-0 xl:h-[110vh] w-full">
        <Image
          fill
          alt={"close"}
          objectFit="cover"
          className="absolute"
          src="/assets/images/home-banner.png"
        />
        <div className="w-full h-full bg-black/50 absolute" />
      </div>
      <div className="absolute top-44 xl:top-40 sm:top-10 md:top-40 xl:left-20 px-4 md:0 lg:right-60 xl:w-1/2">
        <h1 className="text-white font-bold text-2xl sm:text-4xl sm:leading-[52px] font-sans">
          Discover Your Dream Property, Construction and Agriculture with Prime
          Homes
        </h1>
        <p className="text-white py-4 font-medium text-xs sm:text-sm md:text-base">
          Your journey to finding the perfect property begins here. Explore our
          listings to find the home that matches your dreams.
        </p>
        <div className="sm:flex  items-center gap-5 sm:gap-10 lg:w-[88%]">
          <div className="flex-1 sm:flex-none">
            <Button
              title="Learn More"
              hrefLink="/about"
              className="h-[3.4rem] hover:!scale-x-105 !transition-all !ease-linear hover:!bg-gray-100 hover:!border hover:!text-black !duration-300  w-full mb-4 sm:mb-0 sm:w-auto bg-transparent border-white border"
            />
          </div>

          <div className="flex-1 ">
            <Button
              hrefLink="/properties"
              title="Browse Properties, Construction and Agriculture"
              className="h-[3.4rem] w-full"
            />
          </div>
        </div>
        <div className="sm:mt-14 mt-8 grid-cols-2 grid sm:flex items-center gap-5">
          {listItems.map(({ id, title, description }) => (
            <div
              key={id}
              className="text-black shadow flex-1 last:col-span-3  bg-white border h-[5.7rem] gap-100 flex flex-col justify-center items-start border-black rounded-md pl-2 sm:pl-5 py-10"
            >
              <h1 className="text-2xl font-bold text-black py-1">{title}</h1>
              <p className="text-gray-500">{description}</p>
            </div>
          ))}
        </div>
      </div>
      <ExploreComp />
      <FeaturedPropertiesHeading />
      <Cards data={data} />
      <FeaturedPropertiesHeading
        title="What Our Clients Say"
        description="Read the success stories and heartfelt testimonials from our valued clients. Discover why they chose Prime Homes for their real estate needs."
        titleBtn="View All Testimonials"
      />
      <TestimonialsComp />
      <FrequentlyAskedQuestions data={question} />
      <EstateJourney />
    </div>
  );
};

export default HomeScreen;
