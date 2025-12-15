import Link from "next/link";

export default function Navigation() {
  return (
    <nav className="
        border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950
    ">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link 
              href="/" 
              className="text-xl font-bold text-zinc-900 dark:text-zinc-100"
            >
              MyApp
            </Link>
            <div className="flex gap-4">
              <Link
                href="/"
                className="
                    rounded-md px-3 py-2 text-sm font-medium text-zinc-700
                    transition-colors hover:bg-zinc-100 hover:text-zinc-900
                    dark:text-zinc-300 dark:hover:bg-zinc-800
                    dark:hover:text-zinc-100
                "
              >
                Home
              </Link>
              <Link
                href="/discover"
                className="
                    rounded-md px-3 py-2 text-sm font-medium text-zinc-700
                    transition-colors hover:bg-zinc-100 hover:text-zinc-900
                    dark:text-zinc-300 dark:hover:bg-zinc-800
                    dark:hover:text-zinc-100
                "
              >
                Discover
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
