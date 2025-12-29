import { Layout } from "@/components/layout";
import { brands } from "@/lib/data";
import { Link } from "wouter";
import { ArrowRight, Microscope, ShieldCheck, Globe, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <Layout>
      {/* Hero Section - Bold & Modern */}
      <section className="relative w-full min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-900 via-primary to-slate-900">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-secondary/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/20 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-secondary/20 border border-secondary/50 text-secondary text-xs font-bold uppercase tracking-widest backdrop-blur-sm">
                <Zap className="w-4 h-4" />
                Next-Gen Pharmaceuticals
              </div>
              
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-heading font-black text-white leading-[1.15] space-y-2">
                <div>Transforming</div>
                <div className="gradient-genvica-text">Global Health</div>
              </h1>
              
              <p className="text-lg md:text-xl text-white/80 max-w-2xl leading-relaxed font-light">
                Where innovation meets compassion. Genvica delivers breakthrough pharmaceutical solutions that empower lives and reshape the future of medicine.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a 
                  href="#brands" 
                  className="px-8 py-4 rounded-full bg-gradient-to-r from-secondary to-accent text-white font-bold text-lg hover:shadow-2xl hover:shadow-secondary/50 transition-all hover:scale-105 flex items-center justify-center gap-2 group"
                >
                  Explore Brands <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <a 
                  href="/about" 
                  className="px-8 py-4 rounded-full bg-white/10 border border-white/30 text-white font-bold text-lg hover:bg-white/20 transition-all backdrop-blur-sm flex items-center justify-center"
                >
                  Our Story
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-black gradient-genvica-text mb-4">
              Why Genvica Leads
            </h2>
            <p className="text-muted-foreground text-lg">The pillars of excellence that drive our mission forward.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { icon: Microscope, title: "Research First", desc: "Cutting-edge labs pushing boundaries" },
              { icon: ShieldCheck, title: "Quality Assured", desc: "Global standards, no compromise" },
              { icon: Globe, title: "Global Impact", desc: "In 150+ countries, healing millions" },
              { icon: Zap, title: "Innovation", desc: "Tomorrow's solutions, today" }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="group relative"
              >
                <div className="p-8 rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200 hover:border-primary/50 transition-all hover:shadow-xl hover:shadow-primary/10">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-secondary text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                    <feature.icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands Section - The Star */}
      <section id="brands" className="py-32 bg-gradient-to-b from-slate-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-heading font-black mb-4">
              <span className="gradient-genvica-text">Therapeutic Divisions</span>
            </h2>
            <p className="text-muted-foreground text-lg">Specialized excellence across every therapeutic area.</p>
          </div>

          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {brands.map((brand, idx) => (
              <motion.div variants={item} key={brand.id}>
                <Link href={`/brands/${brand.id}`} className="block group h-full">
                  <div className="relative rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 h-full flex flex-col p-8 card-hover">
                    {/* Gradient Accent */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-secondary/20 to-accent/20 rounded-full blur-3xl -z-10 group-hover:scale-150 transition-transform duration-500" />
                    
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${brand.logoColor} text-white font-bold text-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform`}>
                        {brand.name[0]}
                      </div>
                      <h3 className="font-heading font-bold text-xl text-foreground group-hover:gradient-genvica-text transition-all">
                        {brand.name}
                      </h3>
                    </div>
                    
                    <p className="text-muted-foreground mb-8 flex-1 text-sm leading-relaxed">
                      {brand.description}
                    </p>
                    
                    <div className="flex items-center text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary group-hover:underline">
                      Explore Products <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary via-accent to-secondary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-black text-white mb-6">
            Ready to Experience Excellence?
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-xl mx-auto">
            Join millions who trust Genvica for their pharmaceutical needs.
          </p>
          <a 
            href="/contact"
            className="inline-block px-8 py-4 rounded-full bg-white text-primary font-bold text-lg hover:shadow-2xl hover:shadow-white/40 transition-all hover:scale-105"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </Layout>
  );
}
