const teamMembers = [
  {
    name: "Amara Okafor",
    image: "https://calmui.dev/images/avatars/amara.webp",
    role: "Chief Technology Officer",
  },
  {
    name: "Lucas Berg",
    image: "https://calmui.dev/images/avatars/lucas.webp",
    role: "Chief Executive Officer",
  },
  {
    name: "Lin Chen",
    image: "https://calmui.dev/images/avatars/lin.webp",
    role: "Head of Design",
  },
  {
    name: "Noah Rossi",
    image: "https://calmui.dev/images/avatars/noah.webp",
    role: "Product Manager",
  },
  {
    name: "Leila Haddad",
    image: "https://calmui.dev/images/avatars/leila.webp",
    role: "Software Engineer",
  },
  {
    name: "Kenji Tanaka",
    image: "https://calmui.dev/images/avatars/kenji.webp",
    role: "DevOps Engineer",
  },
  {
    name: "Mia Larsen",
    image: "https://calmui.dev/images/avatars/mia.webp",
    role: "Marketing Lead",
  },
  {
    name: "Theo Bennett",
    image: "https://calmui.dev/images/avatars/theo.webp",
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

      <div className="mt-12 grid grid-cols-1 gap-10 max-sm:justify-center sm:mt-18 sm:grid-cols-2 lg:grid-cols-3">
        {teamMembers.map((member) => (
          <div className="flex items-center gap-x-6 gap-y-10" key={member.name}>
            <div className="aspect-square w-20 shrink-0 overflow-hidden rounded-lg">
              <img
                alt={member.name}
                height={80}
                loading="lazy"
                src={member.image}
                width={80}
              />
            </div>
            <div>
              <p className="font-medium text-lg">{member.name}</p>
              <p className="text-muted-foreground">{member.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;
