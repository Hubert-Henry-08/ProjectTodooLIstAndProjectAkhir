import { useState } from "react";
import ReactDay1 from "../assets/ReactDay1.png";
import GithubDay1 from "../assets/GithubDay1.png";
import AntSupabDay2 from "../assets/AntSupab day2.png";
import SupabaseDay2 from "../assets/SupabaseDay2.png";
import VercelDay2 from "../assets/VercelDay2.png";
import TinkercadImg from "../assets/Tinkercad.png";
import PortofolioImg from "../assets/Portofolio.png";
import WokwiIot from "../assets/WokWi IOT.png";

export default function About() {
  return (
    <div className="page-inner">
      <header>
        <h1 className="page-title">About</h1>
        <p className="page-subtitle">Ringkasan kegiatan pra PKL selama empat hari.</p>
      </header>

      <section className="section-card about-section">
        <h2 className="about-title">Project Pra PKL</h2>

        <ul className="timeline-list">
          {[
            {
              id: 1,
              title: "Hari 1",
              text:
                "Mempelajari React js mulai dari dasar dasar yaitu install kemudian cara menjalankanya dan juga tentang structur project mulai dari .jsx,.js hingga codingannya. Dan juga Pengenalan GitHub mulai dari cara pakainya hingga bagaimana cara mengupload project ke GitHub.",
              images: [ReactDay1, GithubDay1],
              chips: ["React", "GitHub"],
              link: "https://project-todoo-l-ist-and-project-akh.vercel.app/",
            },
            {
              id: 2,
              title: "Hari 2",
              text:
                "Membuat website dengan mengkolaborasikan antara Antigravity dan Supabase. Fitur Supabase yang digunakan yaitu Auth untuk sistem login dan daftar, Database untuk menyimpan dan mengelola sebuah data, dan Storage yaitu tempat menyimpan gambar dalam format foto atau PDF yang diinputkan dalam aplikasi. Serta penggunaan Vercel sebagai tempat hosting website tersebut.",
              images: [AntSupabDay2, SupabaseDay2, VercelDay2],
              chips: ["Antigravity", "Supabase", "Vercel"],
              link: "https://supabase-react-ten.vercel.app/",
            },
            {
              id: 3,
              title: "Hari 3",
              text:
                "mengkolaborasikan berbagai ai agent untuk membuat website portofolio menggunakan native mulai dari brainstorming sampai ke penulisan kodenya. Kemudian ada Tinkercad sebagai sebuah web untuk membuat sebuah desain 3D yang nantinya bisa di print menggunakan printer 3d",
              images: [TinkercadImg, PortofolioImg],
              chips: ["Antigravity", "Berbagai AI agent", "Tinkercad"],
              link: "https://web-portofolio-enuma.vercel.app/",
            },
            {
              id: 4,
              title: "Hari 4",
              text:
                "memanfaatkan sebuah website simulasi iot yang bernama wokwi untuk mensimulasikan penggunaan dht11 serta menghubungkannya ke lcd",
              images: [WokwiIot],
              chips: ["Wokwi", "Simulasi IoT"],
            },
          ].map((day) => (
            <DayItem
              key={day.id}
              id={day.id}
              title={day.title}
              text={day.text}
              images={day.images}
              chips={day.chips}
              link={day.link}
            />
          ))}
        </ul>
      </section>
    </div>
  );
}

function DayItem({ id, title, text, images = [], chips = [], link }) {
  const [open, setOpen] = useState(!!link);
  return (
    <li className={`with-photos day-${id} ${open ? "open" : "collapsed"}`}>
      <div className="day-header" onClick={() => setOpen((s) => !s)}>
        <div className="day-title"><strong>{title}:</strong></div>
        <div className="day-toggle">{open ? "▾" : "▸"}</div>
      </div>
      <div className="day-content">
        <div className="text">{text}
          <div className="day-categories">
            {chips.map((c, i) => (
              <span className="chip" key={i}>{c}</span>
            ))}
          </div>
        </div>
          {link && (
            <div className="day-link">
              <a href={link} target="_blank" rel="noopener noreferrer">Lihat project saya</a>
            </div>
          )}
        {images && images.length > 0 && (
          <div className="about-photos">
            {images.map((src, i) => (
              <img key={i} src={src} alt={`foto-${i}`} />
            ))}
          </div>
        )}
        
      </div>
    </li>
  );
}
