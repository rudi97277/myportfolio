import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Profile from "./components/profile";

export default function Home() {
  return (
    <div className="h-full grid md:grid-cols-[2fr_3fr] items-center justify-center gap-6">
      <Profile />
      <div className="h-full flex flex-col text-accent px-8 py-6 gap-4 justify-center">
        <h1 className="text-[clamp(2.5rem,4vw,4rem)] leading-12 lg:leading-16 font-bold wrap-normal text-shadow-lg tracking-tight">
          Transforming Your Ideas into Reality
        </h1>
        <p className="text-primary text-lg">
          Passionate about creating intuitive and engaging user experiences.
          Specialize in transforming ideas into beautifully crafted products.
        </p>
        <Link
          href={"/project"}
          className="flex gap-2  hover:bg-accent hover:text-secondary w-fit rounded-md hover:px-2 transition-all duration-300 "
        >
          My Work <ArrowRight />
        </Link>
      </div>
    </div>
  );
}
