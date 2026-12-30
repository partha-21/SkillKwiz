"use client";

import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";

const rows = [
  {
    left: ["skills_2"],
    right: ["skills_1"],
    text: "SkillKwiz seeks to benchmark people’s skills in their chosen profession. We conduct skill testing in secure centers with candidate authentication. The skill reports will be available to you, so you no longer have to conduct technical interviews",
  },
  {
    left: ["skills_2", "skills_3"],
    right: ["skills_1", "skills_4"],
    text: "SkillKwiz ensures professionals are evaluated accurately in their chosen fields. Our secure testing centers provide authenticated skill assessments, giving you instant access to verified reports—eliminating the need for lengthy technical interviews.",
  },
];

function Cards({ names }: { names: string[] }) {
  const [back, front] = names;
  return (
    <div className="relative mx-auto w-full max-w-[260px] aspect-[350/580]">
      <Image src={`/images/homepage/${back}.png`} alt="" width={350} height={521} className={`absolute inset-x-0 w-full h-auto ${front ? "bottom-0" : "top-0"}`} />
      {front && (
        <motion.div
          className="absolute inset-x-0 top-0"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Image src={`/images/homepage/${front}.png`} alt="" width={350} height={521} className="w-[90%] mx-auto h-auto" />
        </motion.div>
      )}
    </div>
  );
}

export default function AuthenticateSkillsSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-6 space-y-12">
          {rows.map((row, i) => (
            <div key={i} className="grid grid-cols-2 md:grid-cols-3 items-center gap-6 md:gap-8">
              <div className="col-span-2 md:col-span-1 md:order-2 text-center">
                <h2 className="text-2xl md:text-3xl font-bold text-[#00128a] mb-4">
                  Authenticate Skills,
                  <br />
                  Simplify Hiring
                </h2>
                <p className="text-gray-800">{row.text}</p>
              </div>
              <div className="md:order-1"><Cards names={row.left} /></div>
              <div className="md:order-3"><Cards names={row.right} /></div>
            </div>
          ))}
        </div>
      </section>
    </MotionConfig>
  );
}
