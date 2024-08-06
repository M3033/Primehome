import Link from "next/link";
import React from "react";

export const Button = ({
  title,
  className,
  hrefLink,
  onClick,
}: {
  title: string;
  className?: string;
  hrefLink?: string;
  onClick?: () => void;
}) => {
  return (
    <>
      {hrefLink ? (
        <Link href={hrefLink}>
          <button
            type="submit"
            onClick={onClick}
            className={`${className} bg-[#162B6F]  hover:!scale-x-105 transition-all ease-linear hover:bg-gray-100 hover:border hover:!text-black duration-300 px-6 py-2.5 font-medium text-center flex items-center justify-center text-white rounded-md text-sm`}
          >
            {title}
          </button>
        </Link>
      ) : (
        <button
          type="submit"
          onClick={onClick}
          className={`${className} bg-[#162B6F] px-6 py-2.5 font-medium text-center flex items-center justify-center text-white rounded-md text-sm`}
        >
          {title}
        </button>
      )}
    </>
  );
};
