"use client";
import React, { useEffect, useState } from "react";
import { InputComp, SelectComp, TextAreaComp } from "../inputComp/inputComp";
import { Button } from "../button/button";

export const ContactForm = () => {
  const [loading, setLoading] = useState<boolean>(false);

  const handleClick = () => {
    setLoading(true);
  };
  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 5000);
  }, [loading]);
  return (
    <form
      action="https://formspree.io/f/meqnnplk"
      method="POST"
      className="border border-black rounded-md mx-4 xl:mx-20"
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-5 lg:justify-between items-center p-4">
        <InputComp
          placeholder="Enter First Name"
          label="First Name"
          name="First Name"
        />
        <InputComp
          placeholder="Enter Last Name"
          label="Last Name"
          name="Last Name"
        />
        <InputComp placeholder="Enter your Email" label="Email" name="Email" />
        <InputComp
          placeholder="Phone"
          label="Enter Phone Number"
          name="phone"
        />
        <SelectComp
          optionValues={[{ name: "Services" }]}
          label="Inquiry Type"
        />
        <SelectComp
          optionValues={[
            { name: "Services" },
            { name: "Website" },
            { name: "Facebook" },
            { name: " Instagram" },
            { name: "Twitter" },
            { name: "Youtube" },
            { name: "Friend" },
          ]}
          label="How Did You Hear About Us?"
        />
      </div>
      <TextAreaComp placeholder="Enter your Message here.." name="message" />
      <div className="mx-4 lg:flex items-center justify-between mb-20 mt-10">
        <div className="flex items-center gap-2">
          <div>
            <input type="checkbox" name="Terms of Use and Privacy" />
          </div>
          <p>I agree with Terms of Use and Privacy Policy</p>
        </div>
        <Button
          onClick={handleClick}
          className="my-4 w-full lg:my-0 lg:w-auto"
          title={loading ? "Loading..." : "Send Your Message"}
        />
      </div>
    </form>
  );
};
