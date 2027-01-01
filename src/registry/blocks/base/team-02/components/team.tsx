import Image from "next/image";

const teamMembers = [
  {
    name: "Amara Okafor",
    title: "Founder & CEO",
    bio: "Former co-founder of Opendoor. Early staff at Spotify and Clearbit.",
    imageUrl: "https://calmui.dev/images/avatars/amara.webp",
  },
  {
    name: "Lucas Berg",
    title: "Engineering Manager",
    bio: "Lead engineering teams at Figma, Pitch, and Protocol Labs.",
    imageUrl: "https://calmui.dev/images/avatars/lucas.webp",
  },
  {
    name: "Lin Chen",
    title: "Product Manager",
    bio: "Former PM for Linear, Lambda School, and On Deck.",
    imageUrl: "https://calmui.dev/images/avatars/lin.webp",
  },
  {
    name: "Noah Rossi",
    title: "Frontend Developer",
    bio: "Former frontend dev for Linear, Coinbase, and Postscript.",
    imageUrl: "https://calmui.dev/images/avatars/noah.webp",
  },
  {
    name: "Leila Haddad",
    title: "Backend Developer",
    bio: "Lead backend dev at Clearbit. Former Clearbit and Loom.",
    imageUrl: "https://calmui.dev/images/avatars/leila.webp",
  },
  {
    name: "Kenji Tanaka",
    title: "Product Designer",
    bio: "Founding design team at Figma. Former Pleo, Stripe, and Tile.",
    imageUrl: "https://calmui.dev/images/avatars/kenji.webp",
  },
  {
    name: "Mia Larsen",
    title: "UX Researcher",
    bio: "Lead user research for Slack. Contractor for Netflix and Udacity.",
    imageUrl: "https://calmui.dev/images/avatars/mia.webp",
  },
  {
    name: "Theo Bennett",
    title: "Customer Success",
    bio: "Lead CX at Wealthsimple. Former PagerDuty and Sqreen.",
    imageUrl: "https://calmui.dev/images/avatars/theo.webp",
  },
];

const Team = () => {
  return (
    <div className="mx-auto flex max-w-(--breakpoint-xl) flex-col justify-center px-6 py-8 sm:py-20 lg:px-8">
      <b className="font-medium text-muted-foreground text-sm uppercase tracking-wider">
        Our team
      </b>
      <h2 className="mt-4 text-balance font-medium text-3xl tracking-tight md:text-4xl">
        Meet the people behind the product
      </h2>
      <p className="mt-3 text-pretty text-lg text-muted-foreground -tracking-[0.01em] sm:text-xl">
        We&apos;re a 100% remote team spread all across the world. Join us!
      </p>

      <div className="mt-14 grid w-full grid-cols-1 gap-x-8 gap-y-12 sm:mt-20 sm:grid-cols-2 md:grid-cols-4">
        {teamMembers.map((member) => (
          <div key={member.name}>
            <Image
              alt={member.name}
              className="h-20 w-20 rounded-full bg-secondary object-cover"
              height={120}
              src={member.imageUrl}
              width={120}
            />
            <h3 className="mt-4 font-medium text-lg">{member.name}</h3>
            <p className="text-muted-foreground text-sm">{member.title}</p>
            <p className="mt-3 text-foreground/90">{member.bio}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;
