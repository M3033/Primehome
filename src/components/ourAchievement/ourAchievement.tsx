import React from "react";

const listItems = [
  {
    id: 1,
    title: "3+ Years of Excellence",
    description:
      "With over 3 years in the industry, we've amassed a wealth of knowledge and experience, becoming a go-to resource for all things real estate.",
  },
  {
    id: 2,
    title: "Happy Clients",
    description:
      "Our greatest achievement is the satisfaction of our clients. Their success stories fuel our passion for what we do.",
  },
  {
    id: 3,
    title: "Industry Recognition",
    description:
      "We've earned the respect of our peers and industry leaders, with accolades and awards that reflect our commitment to excellence.",
  },
];

export const OurAchievements = () => {
  return (
    <div className="grid  md:grid-cols-2 lg:flex items-center gap-4 mx-4 xl:mx-20">
      {listItems.map(({ id, title, description }) => (
        <div
          key={id}
          className="border-8 hover:scale-105 cursor-pointer duration-500 rounded-lg p-4"
        >
          <div className="flex items-center border-black">
            <div className="">
              <div>
                <h2 className="text-xl font-bold pt-4">{title}</h2>
              </div>
              <p className="text-[14px]  py-5 text-gray-600">{description}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
