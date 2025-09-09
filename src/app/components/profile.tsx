import Image from "next/image";

export default function Profile() {
  return (
    <div className="flex h-fit flex-col gap-4 text-accent items-center rounded-2xl py-8 px-4">
      <div>
        <Image
          width={200}
          height={200}
          className="rounded-2xl"
          src="https://dummyimage.com/200x200/000/fff"
          alt="profile"
        />
      </div>
      <div className="grid text-center tracking-tighter text-shadow-lg hover:text-white transition-colors duration-300">
        <h1 className="font-bold text-2xl ">Rudianto Sihombing</h1>
        <p className="leading-5 ">
          Software Developer
          <br />
          Indonesia
        </p>
      </div>
      <a
        href="https://wa.me/6282360146468?text=Hi rudi, i want to ask about your service."
        target="_blank"
        className="bg-primary font-bold shadow-2xltext-white rounded-md px-2 py-1 hover:bg-accent hover:text-secondary focus:bg-accent focus:text-secondary transition-all duration-300"
      >
        Lets Talk
      </a>
    </div>
  );
}
