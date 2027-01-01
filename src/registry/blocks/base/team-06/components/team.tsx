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
        Our core team
      </h2>
      <p className="mt-3 text-balance text-center text-lg text-muted-foreground tracking-[-0.01em] md:text-2xl">
        Passionate people building great products
      </p>

      <div className="mt-12 grid grid-cols-1 gap-10 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
        {teamMembers.map((member) => (
          <div key={member.name}>
            <div className="aspect-square overflow-hidden rounded-lg">
              <img
                alt={member.name}
                height={560}
                loading="lazy"
                src={member.image}
                width={560}
              />
            </div>
            <p className="mt-4 font-medium text-lg">{member.name}</p>
            <p className="text-muted-foreground">{member.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;
