export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: "Facebook", href: "#0", icon: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" },
    { name: "Twitter", href: "#0", icon: "M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" },
    { name: "LinkedIn", href: "#0", icon: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z M2 9h4v12H2z M4 2a2 2 0 1 1-2 2 2 2 0 0 1 2-2z" },
  ];

  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          {/* Social Links */}
          <div className="flex gap-6">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                className="hover:text-white transition-colors duration-300"
                aria-label={social.name}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={social.icon} />
                </svg>
              </a>
            ))}
          </div>

          {/* Copyright & Credits */}
          <div className="text-center md:text-right text-sm tracking-wide">
            <p>© {currentYear} Ceevee. All rights reserved.</p>
            <p className="mt-1">
              Crafted with ❤️ by{" "}
              <a 
                href="https://www.styleshout.com/" 
                className="text-white hover:text-blue-400 transition-colors font-medium"
              >
                StyleShout
              </a>
            </p>
          </div>
        </div>

        {/* Go to Top Button */}
        <div className="mt-12 flex justify-center">
          <a
            href="#top"
            className="group flex flex-col items-center gap-2 text-[10px] uppercase font-bold tracking-[0.3em] hover:text-white transition-all"
          >
            <span className="p-3 rounded-full border border-slate-800 group-hover:border-blue-500 group-hover:bg-blue-500/10 transition-all">
              <svg 
                className="w-4 h-4 fill-current transition-transform group-hover:-translate-y-1" 
                viewBox="0 0 24 24"
              >
                <path d="M6 4h12v2H6zm5 10v6h2v-6h5l-6-6-6 6z" />
              </svg>
            </span>
            Back to Top
          </a>
        </div>
      </div>
    </footer>
  );
}