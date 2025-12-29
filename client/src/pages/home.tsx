import { Layout } from "@/components/layout";
import { brands } from "@/lib/data";
import { Link } from "wouter";
import { ArrowRight, Microscope, ShieldCheck, Globe } from "lucide-react";
import { motion } from "framer-motion";
import heroBg from "@assets/generated_images/abstract_medical_background_with_soft_blue_gradients_and_subtle_molecular_structures.png";
import { cn } from "@/lib/utils";

export default function Home() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative w-full h-[85vh] min-h-[600px] flex items-center overflow-hidden bg-slate-50">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Medical Abstract Background" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-50 via-slate-50/80 to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/50 border border-blue-200 text-primary text-xs font-bold uppercase tracking-wider mb-6">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"/>
                Global Leader in Medicine
              </div>
              <h1 className="font-heading font-bold text-5xl md:text-7xl text-primary leading-[1.1] mb-6">
                Delivering <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Trusted</span> Pharmaceutical Solutions
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-xl">
                Advancing global health through innovation, quality, and a relentless commitment to care.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="#brands" 
                  className="px-8 py-4 rounded-full bg-primary text-white font-semibold text-lg hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-2"
                >
                  Explore Our Brands <ArrowRight className="w-5 h-5" />
                </a>
                <a 
                  href="/about" 
                  className="px-8 py-4 rounded-full bg-white border border-border text-foreground font-semibold text-lg hover:bg-slate-50 transition-all flex items-center justify-center"
                >
                  About Us
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Microscope, title: "Advanced Research", desc: "Pioneering new treatments through rigorous scientific discovery." },
              { icon: ShieldCheck, title: "Quality Assurance", desc: "Adhering to the highest global standards of safety and efficacy." },
              { icon: Globe, title: "Global Reach", desc: "Making essential medicines accessible to communities worldwide." }
            ].map((feature, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:border-primary/20 hover:shadow-lg transition-all group">
                <div className="w-12 h-12 rounded-xl bg-blue-100 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-xl mb-3 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section id="brands" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4">Our Therapeutic Divisions</h2>
            <p className="text-muted-foreground text-lg">Specialized care across a wide spectrum of medical needs.</p>
          </div>

          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {brands.map((brand) => (
              <motion.div variants={item} key={brand.id}>
                <Link href={`/brands/${brand.id}`} className="block group h-full">
                  <div className="bg-white rounded-2xl p-8 border border-border shadow-sm hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">
                    <div className="flex items-center gap-4 mb-6">
                      <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg", brand.logoColor)}>
                        {brand.name[0]}
                      </div>
                      <h3 className="font-heading font-bold text-xl text-foreground group-hover:text-primary transition-colors">
                        {brand.name}
                      </h3>
                    </div>
                    <p className="text-muted-foreground mb-8 flex-1">
                      {brand.description}
                    </p>
                    <div className="flex items-center text-sm font-semibold text-primary group-hover:underline">
                      View Products <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
