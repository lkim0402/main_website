import Image from "next/image";
import { NavLinks } from "./NavLinks";

export function SideProfile() {
  return (
    <div className="border-2 border-indigo-300/5 bg-blue-50/5">
      <div className="flex justify-center">
        <Image src="/sky.gif" alt="test" width={200} height={500} priority />
      </div>

      <div className="mx-4 my-6 flex flex-col md:w-44">
        <NavLinks />
      </div>
    </div>
  );
}
