import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          <div className="md:col-span-6">
            <p className="mono text-xs uppercase tracking-widest text-muted mb-3">
              // Let's build
            </p>
            <h3 className="text-3xl md:text-4xl font-black tracking-tight mb-4">
              Got an idea?{" "}
              <span className="text-accent-strong">Tell me about it.</span>
            </h3>
            <a
              href="mailto:sansiven@gmail.com"
              className="mono text-sm md:text-base underline underline-offset-4 decoration-accent-strong decoration-2 hover:text-accent-strong transition"
            >
              sansiven@gmail.com
            </a>
          </div>

          <div className="md:col-span-3">
            <p className="mono text-xs uppercase tracking-widest text-muted mb-4">
              Elsewhere
            </p>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://github.com/sansiven"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-accent-strong transition"
                >
                  GitHub ↗
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/savin-bhandari"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-accent-strong transition"
                >
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a
                  href="tel:+9779841002500"
                  className="hover:text-accent-strong transition"
                >
                  +977 9841002500
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="mono text-xs uppercase tracking-widest text-muted mb-4">
              Sitemap
            </p>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="hover:text-accent-strong transition"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="hover:text-accent-strong transition"
                >
                  Work
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="hover:text-accent-strong transition"
                >
                  Writing
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <p className="mono text-xs uppercase tracking-widest text-muted">
            © {new Date().getFullYear()} Savin Bhandari · Kathmandu, NP
          </p>
          <p className="mono text-xs uppercase tracking-widest text-muted">
            Built with Next.js · Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
}
