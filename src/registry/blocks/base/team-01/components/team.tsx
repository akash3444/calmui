import Image from "next/image";

const teamMembers = [
  {
    name: "Amara Okafor",
    title: "Founder & CEO",
    imageUrl: "https://calmui.dev/images/avatars/amara.webp",
  },
  {
    name: "Lucas Berg",
    title: "Engineering Manager",
    imageUrl: "https://calmui.dev/images/avatars/lucas.webp",
  },
  {
    name: "Lin Chen",
    title: "Product Manager",
    imageUrl: "https://calmui.dev/images/avatars/lin.webp",
  },
  {
    name: "Noah Rossi",
    title: "Frontend Developer",
    imageUrl: "https://calmui.dev/images/avatars/noah.webp",
  },
  {
    name: "Leila Haddad",
    title: "Backend Developer",
    imageUrl: "https://calmui.dev/images/avatars/leila.webp",
  },
  {
    name: "Kenji Tanaka",
    title: "Product Designer",
    imageUrl: "https://calmui.dev/images/avatars/kenji.webp",
  },
  {
    name: "Mia Larsen",
    title: "UX Researcher",
    imageUrl: "https://calmui.dev/images/avatars/mia.webp",
  },
  {
    name: "Theo Bennett",
    title: "Customer Success",
    imageUrl: "https://calmui.dev/images/avatars/theo.webp",
  },
];

const Team = () => {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-xl text-center">
        <b className="text-center font-medium text-muted-foreground text-sm uppercase tracking-wider">
          We&apos;re hiring!
        </b>
        <h2 className="mt-4 text-balance font-medium text-4xl tracking-tight sm:text-[2.75rem]">
          Meet Our Team
        </h2>
        <p className="mt-4 text-pretty text-base text-muted-foreground -tracking-[0.01em] sm:text-xl">
          Our philosophy is simple — hire a team of passionate people and foster
          a culture that empowers you to do your best work.
        </p>
      </div>

      <div className="mx-auto mt-20 grid w-full max-w-(--breakpoint-lg) grid-cols-2 gap-12 sm:grid-cols-3 md:grid-cols-4">
        {teamMembers.map((member) => (
          <div className="text-center" key={member.name}>
            <Image
              alt={member.name}
              className="mx-auto h-20 w-20 rounded-full bg-secondary object-cover"
              height={120}
              src={member.imageUrl}
              width={120}
            />
            <h3 className="mt-5 font-medium text-lg">{member.name}</h3>
            <p className="text-muted-foreground">{member.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;
