export default function Testimonials() {
  const testimonials = [
    {
      name: "Tim Cook",
      role: "CEO, Apple",
      avatar: "images/avatars/user-02.jpg",
      text: "Molestiae incidunt consequatur quis ipsa autem nam sit enim magni. Voluptas tempore rem. Explicabo a quaerat sint autem dolore ducimus ut consequatur neque."
    },
    {
      name: "Sundar Pichai",
      role: "CEO, Google",
      avatar: "images/avatars/user-03.jpg",
      text: "Excepturi nam cupiditate culpa doloremque deleniti repellat. Veniam quos repellat voluptas animi adipisci. Nisi eaque consequatur. Voluptatem dignissimos."
    },
    {
      name: "Satya Nadella",
      role: "CEO, Microsoft",
      avatar: "images/avatars/user-04.jpg",
      text: "Repellat dignissimos libero. Qui sed at corrupti expedita voluptas odit. Nihil ea quia nesciunt. Ducimus aut sed ipsam. Autem eaque officia cum."
    },
    {
      name: "Jeff Bezos",
      role: "CEO, Amazon",
      avatar: "images/avatars/user-05.jpg",
      text: "Nunc interdum lacus sit amet orci. Vestibulum dapibus nunc ac augue. Fusce vel dui. In ac felis quis tortor malesuada pretium. Curabitur vestibulum."
    }
  ];

  return (
    <section id="testimonials" className="relative py-24 bg-gray-900 overflow-hidden">
      {/* Decoración de fondo moderna */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 z-10">
        <header className="mb-16 text-center">
          <h3 className="text-xs font-black tracking-[0.3em] uppercase text-blue-400 mb-4">
            Testimonials
          </h3>
          <h2 className="text-4xl md:text-5xl font-serif text-white font-bold">
            Hear What My Clients Say
          </h2>
        </header>

        {/* Grid de testimonios (puedes convertirlo en carrusel luego) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((item, i) => (
            <div 
              key={i} 
              className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-blue-500/50 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Icono de comillas moderno */}
                <span className="text-5xl text-blue-500 font-serif leading-none block mb-4 opacity-50 group-hover:opacity-100 transition-opacity">“</span>
                <p className="text-gray-300 leading-relaxed italic mb-8">
                  {item.text}
                </p>
              </div>

              <div className="flex items-center gap-4 border-t border-white/10 pt-6">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <cite className="not-italic">
                  <strong className="block text-white text-sm font-bold uppercase tracking-wide">
                    {item.name}
                  </strong>
                  <span className="text-xs text-gray-500 font-medium">
                    {item.role}
                  </span>
                </cite>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}