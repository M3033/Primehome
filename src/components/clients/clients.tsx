import React from "react";
import Image from "next/image";
import { Button } from "../button/button";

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
];

export const Clients = () => {
  return (
    <div className="mx-4 xl:mx-20">
      <div className="grid lg:grid-cols-2  border-black border-b pb-10 rounded-md  gap-5 mb-5">
        {data.map(({ id, title }) => (
          <div
            key={id}
            className="border border-black lg:last:block last:hidden bg-black text-white rounded-2xl"
          >
            <div className="border rounded-2xl m-2 px-2 border-gray-800">
              <div className="lg:flex items-center justify-between lg:p-10 p-2">
                <div>
                  <p className="text-gray-600">Since 2019</p>
                  <h2>Prime Home</h2>
                </div>
                <Button
                  hrefLink="/properties"
                  className="!bg-transparent !transition-all !duration-300 hover:!bg-[#162B6F] border border-md w-full lg:w-auto my-4 hover:!text-white lg:my-0"
                  title="Visit Website"
                />
              </div>
              <div className="flex items-center justify-between w-full lg:px-10 p-2">
                <div className="">
                  <p className="flex items-center gap-2">
                    {" "}
                    <div className="relative h-5 w-5">
                      <Image
                        alt={`grid`}
                        className="absolute inset-0 w-full h-full object-cover"
                        src="/assets/images/grid.png"
                        layout="fill"
                        objectFit="contain"
                      />
                    </div>
                    Category
                  </p>
                  <h2>Farming</h2>
                </div>
                <div className="flex items-center justify-between w-1/2">
                  <div className="">
                    <p className="flex items-center gap-2">
                      {" "}
                      <div className="relative h-5 w-5">
                        <Image
                          alt={`grid`}
                          className="absolute inset-0 w-full h-full object-cover"
                          src="/assets/images/power.png"
                          layout="fill"
                          objectFit="contain"
                        />
                      </div>
                      Category
                    </p>
                    <h2>Real Estate Development</h2>
                  </div>
                </div>
              </div>
              <div className="flex gap-4 items-center">
                <div className="border rounded-md px-4 m-2 lg:mx-10 lg:my-10 my-5 border-gray-800 py-6">
                  <p className="text-sm text-gray-500">What They Said 🤗</p>
                  <p className="py-2 text-sm">
                    Prime Homes&apos;s expertise in finding the perfect office
                    space for our expanding operations was invaluable. They
                    truly understand our business needs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="md:flex hidden  justify-between">
        <div className="flex items-center py-4">
          <p>01</p>&nbsp;of&nbsp;<p>60</p>
        </div>
        <div className="flex items-center gap-4 py-4">
          <div className="relative h-8 mb-5 w-8">
            <Image
              alt={`prev`}
              className="absolute inset-0 w-full h-full object-cover"
              src="/assets/images/prev.png"
              layout="fill"
            />
          </div>
          <div className="relative h-8 mb-5 w-8">
            <Image
              alt={`next`}
              className="absolute inset- w-full h-full object-cover"
              src="/assets/images/next.png"
              layout="fill"
            />
          </div>
        </div>
      </div>
      <div className="md:hidden gap-2 justify-end w-full  flex items-center  py-4">
        <div className="md:hidden gap-2 justify-end   flex items-center  py-4">
          <Image
            alt={`prev`}
            height={31}
            width={31}
            src="/assets/images/prev.png"
          />
          <div className="flex items-center">
            <p>01</p>&nbsp;of&nbsp;<p>60</p>
          </div>
          <Image
            alt={`next`}
            height={31}
            width={31}
            src="/assets/images/next.png"
          />
        </div>
      </div>
    </div>
  );
};
