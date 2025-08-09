import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Award, Users, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import type { Accomplishment } from "@shared/schema";

const iconMap = {
  Trophy,
  Award,
  Users,
};

const colorMap = {
  blue: "bg-blue-500",
  green: "bg-green-500",
  purple: "bg-purple-500",
  orange: "bg-orange-500",
};

export default function AccomplishmentsSection() {
  const { data: accomplishments = [] } = useQuery<Accomplishment[]>({
    queryKey: ["/api/accomplishments"],
  });

  return (
    <section id="accomplishments" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Accomplishments
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Milestones that reflect my commitment to excellence and impact in
            technology and leadership.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            {accomplishments.map((accomplishment, index) => {
              const IconComponent = iconMap[accomplishment.icon as keyof typeof iconMap] || Trophy;
              const iconBgClass = colorMap[accomplishment.color as keyof typeof colorMap] || colorMap.blue;

              return (
                <motion.div
                  key={accomplishment.id}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="card-hover bg-white shadow-lg border border-slate-200 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className={`flex-shrink-0 w-12 h-12 ${iconBgClass} rounded-lg flex items-center justify-center`}>
                          <IconComponent className="text-white h-6 w-6" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-slate-900 mb-2">
                            {accomplishment.title}
                          </h3>
                          <p className="text-slate-600 mb-3">
                            {accomplishment.description}
                          </p>
                          <div className="flex items-center text-sm text-slate-500">
                            <Calendar className="mr-2 h-4 w-4" />
                            <span>{accomplishment.date}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            className="lg:pl-12"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1560472355-536de3962603?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="Professional speaking engagement with engaged audience"
                className="rounded-2xl shadow-2xl w-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent rounded-2xl"></div>
            </div>

            {/* Stats overlay */}
            <div className="mt-8 grid grid-cols-2 gap-6">
              <motion.div
                className="text-center p-6 bg-white rounded-xl shadow-lg border border-slate-200"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="text-3xl font-bold text-blue-500 mb-2">50+</div>
                <div className="text-slate-600">Presentations</div>
              </motion.div>
              <motion.div
                className="text-center p-6 bg-white rounded-xl shadow-lg border border-slate-200"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="text-3xl font-bold text-green-500 mb-2">2,000+</div>
                <div className="text-slate-600">Participants Trained</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
