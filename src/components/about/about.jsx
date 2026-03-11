export default function About() {
  // Datos centralizados para un código más limpio
  const contactInfo = {
    name: "Jonathan Doe",
    address: "1600 Amphitheatre Parkway, Mountain View, CA 94043 US",
    phone: "+197 543 2345",
    email: "sayhello@ceevee.com",
    avatar: "images/avatars/user-06.jpg"
  };

  return (
    <section id="about" className="bg-white py-20 px-6 md:px-12">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 text-left">
        
        {/* Lado Izquierdo: Imagen */}
        <div className="md:w-1/4 flex justify-center md:justify-start">
          <img 
            className="rounded-full w-40 h-40 object-cover shadow-xl" 
            src={contactInfo.avatar} 
            alt="Profile" 
          />
        </div>

        {/* Lado Derecho: Contenido */}
        <div className="md:w-3/4">
          <h3 className="text-3xl font-bold font-serif mb-6 text-gray-900">
            About Me
          </h3>
          <p className="text-gray-600 leading-relaxed text-lg mb-8">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae
            ab illo inventore veritatis et quasi architecto beatae vitae dicta
            sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit
            aspernatur aut odit aut fugit.
          </p>

          <hr className="border-gray-200 mb-8" />

          {/* Sección de Contacto y Botón */}
          <div className="flex flex-col lg:flex-row justify-between gap-8">
            
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-gray-900">Contact Details</h3>
              <address className="not-italic text-gray-600 space-y-1 block text-sm">
                <span className="block font-medium text-gray-800">{contactInfo.name}</span>
                <span className="block">{contactInfo.address}</span>
                <a href={`tel:${contactInfo.phone}`} className="block hover:text-blue-600 transition-colors">
                  {contactInfo.phone}
                </a>
                <a href={`mailto:${contactInfo.email}`} className="block hover:text-blue-600 transition-colors">
                  {contactInfo.email}
                </a>
              </address>
            </div>

            <div className="flex items-start">
              <a 
                href="#0" 
                className="inline-flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded hover:bg-gray-700 transition-all shadow-md font-medium"
              >
                <svg
                  className="fill-current"
                  width={20}
                  height={20}
                  viewBox="0 0 24 24"
                >
                  <path d="M12 16L16 11 13 11 13 4 11 4 11 11 8 11z" />
                  <path d="M20,18H4v-7H2v7c0,1.103,0.897,2,2,2h16c1.103,0,2-0.897,2-2v-7h-2V18z" />
                </svg>
                Download CV
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}