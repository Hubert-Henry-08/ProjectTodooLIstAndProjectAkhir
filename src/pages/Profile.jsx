import FotoProfile from "../assets/FotoProfile.jpeg";

export default function Profile() {
  return (
    <div className="page-inner profile-grid">
      <div className="profile-photo">
        <img src={FotoProfile} alt="Foto profile" />
      </div>

      <div className="profile-card profile-copy">
        <h1 className="page-title">Profile</h1>
        <p className="profile-summary">
          Halo! Saya Hubert Henry Putra Wijanarko, siswa SMK Negeri 2 Surakarta jurusan Pengembangan Perangkat Lunak dan Gim (PPLG). Saya memiliki ketertarikan di bidang pengembangan web, aplikasi, dan teknologi modern. Saya senang mempelajari hal-hal baru serta mengembangkan keterampilan melalui berbagai proyek dan pengalaman belajar.
        </p>
        <p className="profile-summary">
          Saat ini saya bisa dasar-dasar HTML, CSS, JavaScript, React, Firebase, Supabase, dan PHP, serta vibe coding. Saya terus berusaha meningkatkan kemampuan untuk menjadi seorang developer yang mampu menciptakan aplikasi yang fungsional, responsif, dan memberikan pengalaman pengguna yang baik.
        </p>
      </div>
    </div>
  );
}
