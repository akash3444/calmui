import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/registry/bases/base/ui/button";

const photo = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600`;

const lead = {
  title: "The pumpkin soup we make every week",
  description:
    "Six things you already have, one pot, and half an hour. It tastes even better the next day.",
  time: "30 min",
  serves: "Serves 4",
  image: photo(539_451),
};

const recipes = [
  {
    title: "Pancakes that stay tall",
    time: "20 min",
    serves: "Serves 2",
    image: photo(376_464),
  },
  {
    title: "Weeknight pasta with basil and tomatoes",
    time: "25 min",
    serves: "Serves 4",
    image: photo(1_279_330),
  },
  {
    title: "Crisp sweet potato fries, no fryer needed",
    time: "40 min",
    serves: "Serves 3",
    image: photo(1_893_556),
  },
  {
    title: "Garlic chicken with green beans",
    time: "35 min",
    serves: "Serves 4",
    image: photo(2_116_094),
  },
];

const imageEdge =
  "outline-1 outline-black/10 -outline-offset-1 dark:outline-white/10";
const zoom =
  "object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-[cubic-bezier(0.23,1,0.32,1)] motion-safe:group-hover:scale-[1.02]";
const hoverCard =
  "group relative isolate before:absolute before:-z-10 before:bg-accent before:opacity-0 before:transition-opacity before:duration-150 hover:before:opacity-100";
const hoverText =
  "text-muted-foreground transition-colors duration-150 group-hover:text-accent-foreground";
const stretchedLink =
  "outline-none after:absolute focus-visible:after:outline-2 focus-visible:after:outline-ring";

const Details = ({ time, serves }: { time: string; serves: string }) => (
  <p className={`flex items-baseline gap-2.5 tabular-nums ${hoverText}`}>
    <span>{time}</span>
    <span
      aria-hidden="true"
      className="size-1 -translate-y-[3px] rounded-full bg-current opacity-60"
    />
    <span>{serves}</span>
  </p>
);

const Blog = () => (
  <section className="px-6 py-20">
    <div className="mx-auto max-w-(--breakpoint-xl)">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <h2 className="max-w-xl text-balance font-medium text-4xl tracking-[-0.03em] md:text-5xl/[1.1]">
          What we’re cooking this week
        </h2>
        <Link
          className={buttonVariants({
            variant: "secondary",
            size: "lg",
            className: "h-11 pointer-fine:h-10",
          })}
          href="#"
        >
          All recipes <ArrowRight aria-hidden="true" />
        </Link>
      </div>
      <div className="mt-10 grid gap-x-12 gap-y-12 md:mt-14 lg:grid-cols-[1.35fr_1fr] xl:gap-x-16">
        <article
          className={`${hoverCard} before:-inset-x-3 before:-top-3 before:-bottom-6 before:rounded-[calc(var(--radius-3xl)+--spacing(3))]`}
        >
          <div
            className={`relative aspect-4/3 overflow-hidden rounded-3xl bg-muted ${imageEdge}`}
          >
            <Image
              alt=""
              className={zoom}
              fill
              loading="eager"
              sizes="(max-width: 1023px) 100vw, 720px"
              src={lead.image}
            />
          </div>
          <div className="mt-6 px-3">
            <h3 className="text-balance font-medium text-[1.75rem]/[1.2] tracking-[-0.02em] md:text-[2rem]/[1.2]">
              <Link
                className={`${stretchedLink} after:-inset-x-3 after:-top-3 after:-bottom-6 after:rounded-[calc(var(--radius-3xl)+--spacing(3))]`}
                href="#"
              >
                {lead.title}
              </Link>
            </h3>
            <p className={`mt-3 max-w-xl text-pretty text-lg ${hoverText}`}>
              {lead.description}
            </p>
            <div className="mt-4">
              <Details serves={lead.serves} time={lead.time} />
            </div>
          </div>
        </article>
        <ul className="grid gap-6 md:grid-cols-2 md:gap-x-8 lg:flex lg:flex-col lg:justify-between lg:gap-4">
          {recipes.map(({ title, time, serves, image }) => (
            <li
              className={`${hoverCard} flex items-center gap-5 before:-inset-2 before:rounded-[calc(var(--radius-2xl)+--spacing(2))] sm:gap-6`}
              key={title}
            >
              <div
                className={`relative size-28 shrink-0 overflow-hidden rounded-2xl bg-muted sm:size-36 ${imageEdge}`}
              >
                <Image
                  alt=""
                  className={zoom}
                  fill
                  sizes="(max-width: 639px) 112px, 144px"
                  src={image}
                />
              </div>
              <div>
                <h3 className="text-balance font-medium text-lg/snug tracking-[-0.015em] sm:text-xl/snug">
                  <Link
                    className={`${stretchedLink} after:-inset-2 after:rounded-[calc(var(--radius-2xl)+--spacing(2))]`}
                    href="#"
                  >
                    {title}
                  </Link>
                </h3>
                <div className="mt-2 text-[15px]/6">
                  <Details serves={serves} time={time} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Blog;
