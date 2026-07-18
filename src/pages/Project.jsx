import PortofolioImg from "../assets/Portofolio.png";
import RentGoImg from "../assets/RentGo.png";
import KopbarImg from "../assets/KOPBAR.png";

export default function Project() {
  const projects = [
    {
      title: "Website Portofolio",
      description: "Portofolio profesional dengan landing page yang elegan, transisi halus, dan blok konten yang mudah dinavigasi.",
      tech: "HTML, CSS, JavaScript",
      image: PortofolioImg,
    },
    {
      title: "RentGo",
      description: "Platform sewa barang dengan dashboard ringkas, filter pencarian, dan alur peminjaman yang mudah.",
      tech: "HTML, CSS, JavaScript",
      image: RentGoImg,
    },
    {
      title: "Kopbar",
      description: "Website Kopbar dengan tampilan modern, konten produk, dan navigasi yang bersih.",
      tech: "Laravel",
      image: KopbarImg,
    },
    {
      title: "Smart Motion (Project SIC)",
      description: "Tidak ada foto project karena lupa menyimpannya dimana.",
      tech: null,
      image: null,
    },
  ];

  return (
    <div className="page-inner">
      <header>
        <h1 className="page-title">Project</h1>
        <p className="page-subtitle">4 project utama yang mencerminkan gaya desain elegan, fungsionalitas bersih, dan pendekatan modern.</p>
      </header>

      <div className="section-grid">
        {projects.map((project) => (
          <div key={project.title} className="project-card">
            <div
              className={`project-image ${project.image ? "" : "no-photo"}`}
              style={project.image ? { backgroundImage: `url(${project.image})` } : undefined}
            />
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            {project.tech && (
              <p className="section-text"><strong>Teknologi:</strong> {project.tech}</p>
            )}
          </div>
        ))}
      </div>

      <section className="section-card">
        <h2 className="section-title">Samsung Innovation Campus Batch 3</h2>
        <p className="section-text">Saya mengikuti program Samsung Innovation Campus hingga Batch 3, mengasah kemampuan teknis dan kolaborasi tim dalam pengembangan produk digital yang modern dan terstruktur.</p>
      </section>
    </div>
  );
}
