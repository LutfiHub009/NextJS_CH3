import Jenjang from "@/components/jenjang";
import Image from "next/image";

export default function JenjangPage() {
  return (
    <section className="min-h-screen bg-red-600 flex items-center justify-center p-6">
      <div className="w-full p-10 gap-10 flex flex-warp justify-center bg-white">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-2">
          Jenjang Pendidikan di Indonesia
        </h1>
        <Jenjang imageSource="/images/sd.png" name="TK">
          Taman Kanak2 (TK) adalah jenjang pendidikan dasar yang biasanya
          ditempuh oleh anak-anak usia 4 hingga 6 tahun. Di Indonesia, TK
          merupakan tahap awal untuk membina dan mengembangkan pertumbuhan anak
          secara menyeluruh, mempersiapkan mereka untuk jenjang pendidikan
          selanjutnya.
        </Jenjang>
        <Jenjang imageSource="/images/sd.png" name="SD">
          Sekolah Dasar (SD) adalah jenjang pendidikan dasar yang biasanya
          ditempuh oleh anak-anak usia 6 hingga 12 tahun. Di Indonesia, SD
          merupakan tahap awal dari sistem pendidikan formal yang bertujuan
          memberikan dasar pengetahuan dan keterampilan kepada siswa.
        </Jenjang>
        <Jenjang imageSource="/images/smp.png" name="SMP">
          Sekolah Menengah Pertama (SMP) adalah jenjang pendidikan menengah
          pertama yang biasanya ditempuh oleh siswa berusia 12 hingga 15 tahun.
          Di Indonesia, SMP merupakan tahap lanjutan setelah Sekolah Dasar (SD)
          dan sebelum melanjutkan ke jenjang pendidikan menengah atas (SMA/SMK).
        </Jenjang>
        <Jenjang imageSource="/images/sma.png" name="SMA">
          Sekolah Menengah Atas (SMA) adalah jenjang pendidikan menengah atas
          yang biasanya ditempuh oleh siswa berusia 15 hingga 18 tahun. Di
          Indonesia, SMA merupakan tahap lanjutan setelah Sekolah Menengah
          Pertama (SMP) dan sebelum melanjutkan ke jenjang pendidikan tinggi
          (universitas atau perguruan tinggi).
        </Jenjang>
      </div>
    </section>
  );
}
