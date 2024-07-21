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

export const Enquiry = () => {
  return (
    <div>
      <label htmlFor="label">Enquiry Type</label>
      <div className="flex border px-4 flex-1 w-full my-4 border-black  justify-between items-center gap-4 rounded-md">
        <select
          required
          name="How Did You Hear About Us?"
          className="border-none text-black bg-white py-4 outline-none flex-1"
        >
          <option value="Construction and Construction Management">
            Construction Management
          </option>
          <option value="Real Estate Development">
            Real Estate Development
          </option>
          <option value="Property Management">Property Management</option>
          <option value="Farming project">Farming project</option>
        </select>
      </div>
    </div>
  );
};

export const HowDidYouHearAboutUs = () => {
  return (
    <div>
      <label htmlFor="label">How Did You Hear About Us?</label>
      <div className="flex border px-4 flex-1 w-full my-4 border-black  justify-between items-center gap-4 rounded-md">
        <select
          required
          name="How Did You Hear About Us?"
          className="border-none text-black bg-white py-4 outline-none flex-1"
        >
          <option value="Facebook">Facebook</option>
          <option value="Whatsapp">Whatsapp</option>
          <option value="Instagram">Instagram</option>
          <option value="Friends">Friends</option>
          <option value="Twitter">Twitter</option>
          <option value="Google">Google</option>
          <option value="Youtube">Youtube</option>
          <option value="Other">Others</option>
        </select>
      </div>
    </div>
  );
};

export const PropertyType= () => {
  return (
    <div>
      <label htmlFor="label">How Did You Hear About Us?</label>
      <div className="flex border px-4 flex-1 w-full my-4 border-black  justify-between items-center gap-4 rounded-md">
        <select
          required
          name="How Did You Hear About Us?"
          className="border-none text-black bg-white py-4 outline-none flex-1"
        >
          <option value="Facebook">Facebook</option>
          <option value="Whatsapp">Whatsapp</option>
          <option value="Instagram">Instagram</option>
          <option value="Friends">Friends</option>
          <option value="Twitter">Twitter</option>
          <option value="Google">Google</option>
          <option value="Youtube">Youtube</option>
          <option value="Other">Others</option>
        </select>
      </div>
    </div>
  );
};
