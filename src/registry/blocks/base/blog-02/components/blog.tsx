import Image from "next/image";
import Link from "next/link";

const FIRST_ROW_COUNT = 3;

const photo = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200&h=900&fit=crop`;

const posts = [
  {
    title: "How long should your dog’s daily walk really be in autumn?",
    topic: "Walks",
    time: "4 min read",
    image: photo(14_116_837),
  },
  {
    title: "Bath time without a wet, soapy chase around the whole house",
    topic: "Care",
    time: "5 min read",
    image: photo(6_131_158),
  },
  {
    title: "What to pack before your dog’s first long summer road trip",
    topic: "Travel",
    time: "6 min read",
    image: photo(27_176_278),
  },
  {
    title: "Should your dog be allowed to sleep on the living room sofa?",
    topic: "At home",
    time: "3 min read",
    image: photo(19_823_543),
  },
  {
    title: "Teach your dog to shake hands politely in a single weekend",
    topic: "Training",
    time: "7 min read",
    image: photo(8_473_725),
  },
  {
    title: "Six easy beach games for playful dogs who never get tired",
    topic: "Play",
    time: "5 min read",
    image: photo(5_122_757),
  },
];

const Blog = () => (
  <section className="px-6 py-20">
    <div className="mx-auto max-w-(--breakpoint-xl)">
      <h2 className="max-w-2xl text-balance font-medium text-4xl tracking-[-0.03em] md:text-5xl/[1.1]">
        Life with a dog
      </h2>
      <p className="mt-4 max-w-2xl text-pretty text-lg text-muted-foreground md:mt-5 md:text-xl">
        Simple advice for good walks, clean paws, and quiet nights.
      </p>
      <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 md:mt-14 lg:grid-cols-3 lg:gap-y-14">
        {posts.map(({ title, topic, time, image }, index) => (
          <li
            className="group relative isolate before:absolute before:-inset-x-3 before:-top-3 before:-bottom-5 before:-z-10 before:rounded-[calc(var(--radius-xl)+--spacing(3))] before:bg-accent before:opacity-0 before:transition-opacity before:duration-150 hover:before:opacity-100"
            key={title}
          >
            <div className="relative aspect-4/3 overflow-hidden rounded-xl bg-muted outline-1 outline-black/10 -outline-offset-1 dark:outline-white/10">
              <Image
                alt=""
                className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:group-hover:scale-[1.02]"
                fill
                loading={index < FIRST_ROW_COUNT ? "eager" : "lazy"}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 410px"
                src={image}
              />
            </div>
            <p className="mt-5 flex gap-4 text-muted-foreground transition-colors duration-150 group-hover:text-accent-foreground">
              <span className="text-foreground">{topic}</span>
              <span>{time}</span>
            </p>
            <h3 className="mt-1.5 max-w-sm text-pretty font-medium text-xl/snug tracking-[-0.015em]">
              <Link
                className="outline-none after:absolute after:-inset-x-3 after:-top-3 after:-bottom-5 after:rounded-[calc(var(--radius-xl)+--spacing(3))] focus-visible:after:outline-2 focus-visible:after:outline-ring"
                href="#"
              >
                {title}
              </Link>
            </h3>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Blog;
