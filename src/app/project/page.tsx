import Profile from "../components/profile";

interface IProject {
  imageUrl: string;
  title: string;
  description: string;
}

export default function Project() {
  const projects: Array<IProject> = [
    {
      imageUrl: "https://dummyimage.com/200x200/000/fff",
      title: "Project Title 1",
      description: "Project Description about what its do",
    },
    {
      imageUrl: "https://dummyimage.com/200x200/000/fff",
      title: "Project Title 2",
      description: "Project Description about what its do",
    },
    {
      imageUrl: "https://dummyimage.com/200x200/000/fff",
      title: "Project Title 3",
      description: "Project Description about what its do",
    },
  ];
  return (
    <div className="h-full  grid md:grid-cols-[2fr_3fr] items-center justify-center gap-6">
      <Profile />
      <div className="-order-1 md:order-2">
        <h1 className="font-bold mb-8 text-[clamp(2rem,4vw,4rem)] text-center text-accent text-shadow-lg">
          Recent Projects
        </h1>
        <div className="grid grid-cols-2 gap-2 md:gap-8 md:px-4 justify-center">
          {projects.map((project, idx) => (
            <div
              key={`project-${idx}`}
              className="hover:scale-105 duration-300 "
            >
              <img className="w-full rounded-t-2xl" src={project.imageUrl} />
              <div className="p-2 z-10 bg-amber-200 w-full rounded-b-2xl">
                <h3 className="text-[clamp(1rem,3vw,1.5rem)] font-semibold">
                  {project.title}
                </h3>
                <p className="text-[clamp(0.8rem,2vw,1rem)]">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
