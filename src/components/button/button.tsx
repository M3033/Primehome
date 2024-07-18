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
    <button
      type="submit"
      onClick={onClick}
      className={`${className} bg-[#703BF7] px-6 py-2.5 font-medium text-center flex items-center justify-center text-white rounded-md text-sm`}
    >
      {hrefLink ? <Link href={hrefLink ?? "/"}>{title}</Link> : title}
    </button>
  );
};
