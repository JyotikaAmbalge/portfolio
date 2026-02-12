import { SiHostinger } from "react-icons/si";
import { FaJava } from "react-icons/fa";

import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiFirebase,
  SiSupabase,
  SiGit,
  SiPostman,
} from "react-icons/si";

const techs = [
  { name: "HTML", icon: SiHtml5, color: "text-orange-500" },
  { name: "CSS", icon: SiCss3, color: "text-blue-500" },
  { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
  { name: "React + Native", icon: SiReact, color: "text-cyan-400" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-sky-400" },
  { name: "Node.js", icon: SiNodedotjs, color: "text-green-500" },
  { name: "Express", icon: SiExpress, color: "text-gray-300" },
  { name: "Java", icon: FaJava, color: "text-red-500" },
  { name: "MongoDB", icon: SiMongodb, color: "text-green-600" },
  { name: "MySQL", icon: SiMysql, color: "text-blue-600" },
  { name: "Firebase", icon: SiFirebase, color: "text-yellow-500" },
  { name: "Supabase", icon: SiSupabase, color: "text-emerald-400" },
  { name: "Git", icon: SiGit, color: "text-orange-600" },
  { name: "Postman", icon: SiPostman, color: "text-orange-500" },
  { name: "Hostinger", icon: SiHostinger, color: "text-purple-600" },
];

export default function TechStack() {
  return (
    <div className="grid grid-cols-3 md:grid-cols-5 gap-6">
      {techs.map(({ name, icon: Icon, color }) => (
        <div
          key={name}
          className="
            p-4 rounded-xl text-center text-m font-medium
            bg-white/10 border border-white/10 backdrop-blur-sm
            transition-transform duration-300
            hover:scale-[1.05]
            active:scale-[0.97]
            flex flex-col items-center gap-2
          "
        >
          <Icon className={`text-4xl ${color}`} />

          <span className="text-white/90">{name}</span>
        </div>
      ))}
    </div>
  );
}
