import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function StatCard({ title, value, icon: Icon, caption }) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className="card p-5"
    >
      <div className="mb-5 flex items-center justify-between">
        <div className="rounded-xl bg-violet-500/10 p-3 text-violet-500">
          <Icon size={22} />
        </div>
        <ArrowUpRight className="muted" size={19} />
      </div>

      <p className="muted text-sm">{title}</p>
      <h2 className="mt-1 text-3xl font-black">{value}</h2>
      <p className="muted mt-2 text-xs">{caption}</p>
    </motion.div>
  );
}