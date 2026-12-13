import Link from "next/link";

export default function Banner() {
  return (
    <div className="flex min-h-10 flex-wrap items-center justify-center gap-x-1 bg-foreground px-3 py-2 text-center text-background text-sm">
      <span>Your free trial ends in 3 days.</span>
      <div>
        <Link className="underline underline-offset-2" href="#">
          Upgrade
        </Link>{" "}
        <span>to continue using the full features.</span>
      </div>
    </div>
  );
}
