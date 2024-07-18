import React from "react";

export const InputComp = ({
  label,
  placeholder,
  onChange,
  name,
}: {
  label?: string;
  placeholder?: string;
  onChange?: any;
  name?: string;
}) => {
  return (
    <div className="">
      <label htmlFor="label">{label}</label>
      <div className="flex border px-4 flex-1 w-full my-4 border-black justify-between items-center gap-4 rounded-md">
        <input
          type="text"
          required
          onChange={onChange}
          className="border-none py-4 outline-none flex-1"
          placeholder={placeholder}
          name={name}
        />
      </div>
    </div>
  );
};

export const TextAreaComp = ({
  label,
  placeholder,
  name,
}: {
  label?: string;
  placeholder?: string;
  name?: string;
}) => {
  return (
    <div className="mx-4">
      <label htmlFor="label">{label}</label>
      <div className="flex border px-4 flex-1 h-40 w-full my-4 border-black justify-between items-center gap-4 rounded-md">
        <textarea
          minLength={20}
          required
          className="border-none py-4 h-full outline-none flex-1"
          placeholder={placeholder}
          name={name}
        />
      </div>
    </div>
  );
};

export const SelectComp = ({
  label,
  optionValues = [],
}: {
  label?: string;
  optionValues: any;
}) => {
  return (
    <div>
      <label htmlFor="label">{label}</label>
      <div className="flex border px-4 flex-1 w-full my-4 border-black  justify-between items-center gap-4 rounded-md">
        <select className="border-none text-black bg-white py-4 outline-none flex-1">
          {optionValues.map(({ name }: { name: string }) => {
            <option className="text-black" key={name} value={name}>
              {name}
            </option>;
          })}
        </select>
      </div>
    </div>
  );
};
