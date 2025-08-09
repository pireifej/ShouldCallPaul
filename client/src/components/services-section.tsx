import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Mic, Users, Bot, Code, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import type { Service } from "@shared/schema";

const iconMap = {
  Mic,
  Users,
  Bot,
  Code,
};

const colorMap = {
  blue: "from-blue-50 to-blue-100 border-blue-200",
  purple: "from-purple-50 to-purple-100 border-purple-200",
  green: "from-green-50 to-green-100 border-green-200",
  orange: "from-orange-50 to-orange-100 border-orange-200",
};

const iconColorMap = {
  blue: "bg-blue-500",
  purple: "bg-purple-500",
  green: "bg-green-500",
  orange: "bg-orange-500",
};

const checkColorMap = {
  blue: "text-blue-500",
  purple: "text-purple-500",
  green: "text-green-500",
  orange: "text-orange-500",
};

export default function ServicesSection() {
  const { data: services = [] } = useQuery<Service[]>({
    queryKey: ["/api/services"],
  });

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            What I Do
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Empowering organizations and individuals through strategic consulting,
            engaging presentations, and cutting-edge technology solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon as keyof typeof iconMap] || Code;
            const gradientClass = colorMap[service.color as keyof typeof colorMap] || colorMap.blue;
            const iconBgClass = iconColorMap[service.color as keyof typeof iconColorMap] || iconColorMap.blue;
            const checkColorClass = checkColorMap[service.color as keyof typeof checkColorMap] || checkColorMap.blue;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className={`card-hover bg-gradient-to-br ${gradientClass} p-8 border h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-2`}>
                  <CardContent className="p-0">
                    <div className={`w-16 h-16 ${iconBgClass} rounded-2xl flex items-center justify-center mb-6 mx-auto`}>
                      <IconComponent className="text-white h-8 w-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-4 text-center">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 text-center mb-6">
                      {service.description}
                    </p>
                    <ul className="text-sm text-slate-500 space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center">
                          <CheckCircle className={`${checkColorClass} mr-2 h-4 w-4`} />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
