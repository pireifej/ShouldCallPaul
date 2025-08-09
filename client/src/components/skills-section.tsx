import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import type { Skill, Technology } from "@shared/schema";

const colorMap = {
  blue: "from-blue-500 to-blue-600",
  green: "from-green-500 to-green-600",
  purple: "from-purple-500 to-purple-600",
  orange: "from-orange-500 to-orange-600",
  red: "from-red-500 to-red-600",
  teal: "from-teal-500 to-teal-600",
  indigo: "from-indigo-500 to-indigo-600",
  pink: "from-pink-500 to-pink-600",
};

export default function SkillsSection() {
  const { data: skills = [] } = useQuery<Skill[]>({
    queryKey: ["/api/skills"],
  });

  const { data: technologies = [] } = useQuery<Technology[]>({
    queryKey: ["/api/technologies"],
  });

  const technicalSkills = skills.filter(skill => skill.category === "technical");
  const softSkills = skills.filter(skill => skill.category === "soft");

  const SkillBar = ({ skill, index }: { skill: Skill; index: number }) => {
    const gradientClass = colorMap[skill.color as keyof typeof colorMap] || colorMap.blue;

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
      >
        <div className="flex justify-between items-center mb-3">
          <span className="text-lg font-semibold text-slate-700">
            {skill.name}
          </span>
          <span className="text-slate-500">{skill.level}%</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-3">
          <motion.div
            className={`skill-bar bg-gradient-to-r ${gradientClass} h-3 rounded-full`}
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 2, delay: index * 0.1, ease: "easeOut" }}
          />
        </div>
      </motion.div>
    );
  };

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Skills & Expertise
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            A comprehensive toolkit built through years of hands-on experience
            and continuous learning.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <motion.h3
              className="text-2xl font-bold text-slate-900 mb-8"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Technical Skills
            </motion.h3>
            <div className="space-y-6">
              {technicalSkills.map((skill, index) => (
                <SkillBar key={skill.id} skill={skill} index={index} />
              ))}
            </div>
          </div>

          <div>
            <motion.h3
              className="text-2xl font-bold text-slate-900 mb-8"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Leadership & Communication
            </motion.h3>
            <div className="space-y-6">
              {softSkills.map((skill, index) => (
                <SkillBar key={skill.id} skill={skill} index={index} />
              ))}
            </div>
          </div>
        </div>

        {/* Technology Stack Icons */}
        <motion.div
          className="mt-16 pt-16 border-t border-slate-200"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">
            Technology Stack
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8">
            {technologies.map((tech, index) => (
              <motion.div
                key={tech.id}
                className="flex flex-col items-center space-y-2 p-4 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.1 }}
              >
                <div className="text-4xl mb-2">
                  {tech.name === "React" && "⚛️"}
                  {tech.name === "Node.js" && "🟢"}
                  {tech.name === "Python" && "🐍"}
                  {tech.name === "AWS" && "☁️"}
                  {tech.name === "Docker" && "🐳"}
                </div>
                <span className="text-sm text-slate-600">{tech.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
