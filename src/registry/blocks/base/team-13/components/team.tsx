const teamMembers = [
  {
    name: "Amara Okafor",
    image: "https://calmui.dev/images/avatars/large/amara.webp",
    role: "Chief Technology Officer",
  },
  {
    name: "Lucas Berg",
    image: "https://calmui.dev/images/avatars/large/lucas.webp",
    role: "Chief Executive Officer",
  },
  {
    name: "Lin Chen",
    image: "https://calmui.dev/images/avatars/large/lin.webp",
    role: "Head of Design",
  },
  {
    name: "Noah Rossi",
    image: "https://calmui.dev/images/avatars/large/noah.webp",
    role: "Product Manager",
  },
  {
    name: "Leila Haddad",
    image: "https://calmui.dev/images/avatars/large/leila.webp",
    role: "Software Engineer",
  },
  {
    name: "Kenji Tanaka",
    image: "https://calmui.dev/images/avatars/large/kenji.webp",
    role: "DevOps Engineer",
  },
  {
    name: "Mia Larsen",
    image: "https://calmui.dev/images/avatars/large/mia.webp",
    role: "Marketing Lead",
  },
  {
    name: "Theo Bennett",
    image: "https://calmui.dev/images/avatars/large/theo.webp",
    role: "Customer Success Manager",
  },
];

const Team = () => {
  return (
    <div className="mx-auto max-w-7xl px-6 py-20">
      <h2 className="text-balance text-center font-medium text-3xl tracking-tight sm:text-4xl md:text-[2.75rem]">
        Built by makers
      </h2>
      <p className="mt-3 text-balance text-center text-lg text-muted-foreground tracking-[-0.01em] md:text-2xl">
        A team that values simplicity and speed
      </p>

      <div className="mt-12 grid grid-cols-1 gap-8 max-sm:justify-center sm:mt-18 sm:grid-cols-2 sm:gap-10 md:grid-cols-3 lg:grid-cols-4">
        {teamMembers.map((member) => (
          <div
            className="relative flex items-center gap-x-6 gap-y-10"
            key={member.name}
          >
            <div className="aspect-square overflow-hidden rounded-lg sm:aspect-4/5">
              <img
                alt={member.name}
                className="size-full object-cover object-top"
                height={560}
                loading="lazy"
                src={member.image}
                width={560}
              />
            </div>
            <div className="absolute right-0 bottom-0 left-0 isolate overflow-hidden rounded-b-lg bg-linear-to-t from-neutral-950/90 via-neutral-950/80 p-4 pt-16">
              <p className="font-medium text-lg text-white">{member.name}</p>
              <p className="mt-0.5 font-medium text-sm text-white/75">
                {member.role}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;
