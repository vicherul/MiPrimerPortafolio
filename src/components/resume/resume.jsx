export default function Resume() {
  const career = [
    { company: "Dropbox", role: "Product Designer", date: "2019 — Present", desc: "Liderando el rediseño de flujos críticos de usuario y manteniendo sistemas de diseño a escala global." },
    { company: "Facebook", role: "UI/UX Designer", date: "2016 — 2019", desc: "Optimización de interfaces para herramientas internas, mejorando la productividad de los ingenieros en un 20%." }
  ];

  const education = [
    { school: "University of Life", degree: "Master in Graphic Design", date: "2015" },
    { school: "School of Cool Designers", degree: "B.A. Degree in Graphic Design", date: "2012" }
  ];

  const skills = [
    { name: "HTML", level: "85%" }, { name: "CSS", level: "85%" },
    { name: "Javascript", level: "65%" }, { name: "Figma", level: "90%" },
    { name: "Illustrator", level: "75%" }, { name: "Photoshop", level: "60%" }
  ];

  return (
    <section id="resume" className="py-24 bg-[#FCFCFD] text-slate-900">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* Cabecera de Sección */}
        <div className="mb-20">
          <h2 className="text-4xl font-black tracking-tighter sm:text-5xl">Resume.</h2>
          <p className="mt-4 text-slate-500 text-lg">Un resumen de mi trayectoria profesional y habilidades técnicas.</p>
        </div>

        <div className="space-y-24">
          
          {/* Career & Education - Layout de dos columnas */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Columna Izquierda: Experiencia */}
            <div className="lg:col-span-7">
              <h3 className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-10 flex items-center gap-2">
                <span className="w-8 h-[1px] bg-blue-600"></span> Career
              </h3>
              
              <div className="space-y-12 border-l border-slate-200 ml-1">
                {career.map((job, i) => (
                  <div key={i} className="relative pl-8 group">
                    {/* El "dot" de la línea de tiempo */}
                    <div className="absolute w-3 h-3 bg-white border-2 border-slate-300 rounded-full -left-[6.5px] top-2 group-hover:border-blue-600 group-hover:bg-blue-600 transition-all duration-300"></div>
                    
                    <span className="text-sm font-medium text-slate-400 mb-1 block">{job.date}</span>
                    <h4 className="text-xl font-bold tracking-tight">{job.company}</h4>
                    <span className="text-blue-600 font-medium text-sm block mb-3">{job.role}</span>
                    <p className="text-slate-600 leading-relaxed text-sm md:text-base">{job.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Columna Derecha: Educación */}
            <div className="lg:col-span-5">
              <h3 className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-10 flex items-center gap-2">
                <span className="w-8 h-[1px] bg-blue-600"></span> Education
              </h3>
              
              <div className="space-y-10">
                {education.map((edu, i) => (
                  <div key={i} className="group">
                    <span className="text-sm font-medium text-slate-400 mb-1 block">{edu.date}</span>
                    <h4 className="text-lg font-bold leading-tight group-hover:text-blue-600 transition-colors">{edu.school}</h4>
                    <p className="text-slate-600 text-sm mt-1">{edu.degree}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sección de Habilidades - Estilo Bento Grid */}
          <div className="pt-16 border-t border-slate-100">
            <h3 className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-10">Skills & Mastery</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {skills.map((skill, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                  <div className="flex flex-col gap-4">
                    <span className="font-bold tracking-tight text-slate-800">{skill.name}</span>
                    <div className="relative pt-1">
                      <div className="flex mb-2 items-center justify-between">
                        <div>
                          <span className="text-[10px] font-semibold inline-block py-1 px-2 uppercase rounded-full text-blue-600 bg-blue-50">
                            {skill.level}
                          </span>
                        </div>
                      </div>
                      <div className="overflow-hidden h-1 text-xs flex rounded bg-slate-100">
                        <div style={{ width: skill.level }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-blue-600 transition-all duration-1000"></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}