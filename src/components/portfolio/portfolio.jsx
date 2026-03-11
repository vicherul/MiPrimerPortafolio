import { useState } from 'react';

const projects = [
  { id: '01', title: 'Droplet', cat: ['Branding', 'Product Design'], img: 'images/portfolio/droplet.jpg', desc: 'Odio soluta enim quos sit asperiores rerum rerum repudiandae cum.' },
  { id: '02', title: 'The Lamp', cat: ['Branding'], img: 'images/portfolio/lamp.jpg', desc: 'Proin gravida nibh vel velit auctor aliquet.' },
  { id: '03', title: 'Minimalismo', cat: ['Product Design'], img: 'images/portfolio/minimalismo.jpg', desc: 'Exercitationem reprehenderit quod.' },
  { id: '04', title: 'Shutterbug', cat: ['E-Commerce'], img: 'images/portfolio/shutterbug.jpg', desc: 'Dolores velit qui quos nobis.' },
  { id: '05', title: 'Fuji', cat: ['Product Design'], img: 'images/portfolio/fuji.jpg', desc: 'Aenean sollicitudin lorem quis.' },
  { id: '06', title: 'Skaterboy', cat: ['Branding'], img: 'images/portfolio/skaterboy.jpg', desc: 'Quisquam vel libero consequuntur.' },
  { id: '07', title: 'Rucksack', cat: ['Product Design'], img: 'images/portfolio/rucksack.jpg', desc: 'Vel voluptatem alias qui assumenda.' },
  { id: '08', title: 'Sand Dunes', cat: ['Web Design'], img: 'images/portfolio/sanddunes.jpg', desc: 'Nec sagittis sem nibh id elit.' },
];

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<null | typeof projects[0]>(null);

  return (
    <section id="portfolio" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <header className="mb-16 text-center md:text-left">
          <h3 className="text-3xl font-black tracking-tight text-gray-900 uppercase">
            A Few Of My Latest Creations
          </h3>
          <div className="h-1 w-20 bg-black mt-4 mx-auto md:mx-0"></div>
        </header>

        {/* Grid de Portfolio */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="group relative overflow-hidden cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <img 
                src={project.img} 
                alt={project.title}
                className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Overlay al hacer hover */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-white p-4">
                <h5 className="text-xl font-bold">{project.title}</h5>
                <p className="text-xs uppercase tracking-widest mt-2">{project.cat.join(' / ')}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal dinámico */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 animate-fadeIn">
          <div className="bg-white max-w-2xl w-full relative rounded-lg overflow-hidden">
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 text-2xl font-bold hover:text-gray-500"
            >
              &times;
            </button>
            <img src={selectedProject.img} className="w-full h-64 object-cover" alt="" />
            <div className="p-8">
              <h5 className="text-2xl font-black mb-2">{selectedProject.title}</h5>
              <p className="text-gray-600 mb-6">{selectedProject.desc}</p>
              <ul className="flex gap-2 mb-8">
                {selectedProject.cat.map(c => (
                  <li key={c} className="text-xs bg-gray-100 px-3 py-1 rounded-full text-gray-500 uppercase font-medium">
                    {c}
                  </li>
                ))}
              </ul>
              <a 
                href="https://www.behance.net/" 
                target="_blank"
                className="inline-block bg-black text-white px-6 py-3 text-sm font-bold uppercase tracking-widest hover:bg-gray-800 transition-colors"
              >
                Project Link
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}