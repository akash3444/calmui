import { cn } from "@/lib/utils";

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
  {
    name: "Your Name",
    role: "Your Dream Role",
    isPlaceholder: true,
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

      <div className="mt-12 grid grid-cols-1 border border-e-0 border-b-0 max-sm:justify-center sm:mt-18 sm:grid-cols-2 lg:grid-cols-3">
        {teamMembers.map((member) => (
          <div
            className={cn("flex items-center gap-6 border-e border-b p-4", {
              "bg-[repeating-linear-gradient(315deg,color-mix(in_srgb,var(--muted),transparent_50%)_0,color-mix(in_srgb,var(--muted),transparent_50%)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] bg-fixed":
                member.isPlaceholder,
            })}
            key={member.name}
          >
            <div className="aspect-square w-20 shrink-0 overflow-hidden rounded bg-foreground/10 dark:bg-muted/75">
              {member.isPlaceholder ? null : (
                <img
                  alt={member.name}
                  height={80}
                  loading="lazy"
                  src={member.image}
                  width={80}
                />
              )}
            </div>
            <div>
              <p className="font-medium text-lg">{member.name}</p>
              <p className="mt-0.5 text-muted-foreground">{member.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;
