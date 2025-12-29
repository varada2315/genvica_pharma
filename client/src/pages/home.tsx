import { Layout } from "@/components/layout";
import { brands } from "@/lib/data";
import { Link } from "wouter";
import { ArrowRight, Microscope, ShieldCheck, Globe, Zap, Pill, Droplet, Heart, Brain } from "lucide-react";
import { motion } from "framer-motion";
import dnaBg from "@assets/generated_images/molecular_dna_helix_with_pharmaceutical_pills_and_capsules_in_blue_and_purple.png";
import labBg from "@assets/generated_images/medicine_bottles,_syringes,_and_healthcare_laboratory_equipment_in_blue_tones.png";
import pillsBg from "@assets/generated_images/3d_pills_and_capsules_in_vibrant_pharma_colors_with_molecular_network_background.png";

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
      {/* Hero Section - Pharmaceutical Focus */}
      <section className="relative w-full min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-900 via-primary to-slate-900">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={dnaBg} 
            alt="Molecular DNA and Pills" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-slate-900/80" />
        </div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden z-0">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-secondary/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/20 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-secondary/30 border border-secondary/60 text-secondary text-xs font-bold uppercase tracking-widest backdrop-blur-sm">
                <Pill className="w-4 h-4" />
                Advancing Medicine
              </div>
              
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-heading font-black text-white leading-[1.15] space-y-2">
                <div>Healing Through</div>
                <div className="gradient-genvica-text">Innovation</div>
              </h1>
              
              <p className="text-lg md:text-xl text-white/80 max-w-2xl leading-relaxed font-light">
                Pioneering pharmaceutical solutions that save lives. From molecular research to patient care, Genvica brings cutting-edge science and compassion together.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a 
                  href="#brands" 
                  className="px-8 py-4 rounded-full bg-gradient-to-r from-secondary to-accent text-white font-bold text-lg hover:shadow-2xl hover:shadow-secondary/50 transition-all hover:scale-105 flex items-center justify-center gap-2 group"
                >
                  Discover Our Brands <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <a 
                  href="/about" 
                  className="px-8 py-4 rounded-full bg-white/10 border border-white/30 text-white font-bold text-lg hover:bg-white/20 transition-all backdrop-blur-sm flex items-center justify-center"
                >
                  Our Mission
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Medical Expertise Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -z-0" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-slate-200">
                <img 
                  src={labBg} 
                  alt="Laboratory Research" 
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl md:text-4xl font-heading font-black mb-4">
                  <span className="gradient-genvica-text">Research-Driven Excellence</span>
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  At the intersection of science and care, our labs work tirelessly to transform molecules into life-changing medicines.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  { icon: Microscope, label: "Advanced R&D", desc: "State-of-the-art laboratories pushing pharmaceutical boundaries" },
                  { icon: Brain, label: "Clinical Trials", desc: "Rigorous testing ensuring safety and efficacy for patients" },
                  { icon: Heart, label: "Patient Focus", desc: "Every molecule designed with human health as priority" }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 group">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary text-white flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-lg">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-foreground mb-1">{item.label}</h3>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Therapeutic Areas */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-heading font-black mb-4">
              <span className="gradient-genvica-text">Therapeutic Expertise</span>
            </h2>
            <p className="text-muted-foreground text-lg">Specialized pharmaceutical solutions across every medical discipline.</p>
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
                      <h3 className="font-heading font-bold text-xl text-foreground group-hover:text-primary transition-all">
                        {brand.name}
                      </h3>
                    </div>
                    
                    <p className="text-muted-foreground mb-8 flex-1 text-sm leading-relaxed">
                      {brand.description}
                    </p>
                    
                    <div className="flex items-center text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary group-hover:underline">
                      View Medicines <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Trust Genvica */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-heading font-black mb-4">Why Trust Genvica?</h2>
            <p className="text-muted-foreground text-lg">Trusted by healthcare professionals and patients worldwide.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="rounded-2xl overflow-hidden shadow-xl border border-slate-200 h-96"
            >
              <img 
                src={pillsBg} 
                alt="Pharmaceutical Pills" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </motion.div>

            <div className="grid grid-cols-1 gap-6">
              {[
                { icon: ShieldCheck, title: "FDA Certified", desc: "All products meet or exceed global regulatory standards" },
                { icon: Droplet, title: "Purity Tested", desc: "100% quality control in every batch of medication" },
                { icon: Globe, title: "150+ Countries", desc: "Serving millions of patients across continents" },
                { icon: Zap, title: "Latest Innovation", desc: "Constantly advancing with cutting-edge research" }
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-6 border border-slate-200 hover:border-primary/50 hover:shadow-lg transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary text-white flex items-center justify-center flex-shrink-0 shadow-lg">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-foreground mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Science in Action */}
      <section className="py-24 bg-gradient-to-br from-primary via-accent to-secondary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-black text-white mb-6">
            Science Meets Compassion
          </h2>
          <p className="text-white/90 text-lg mb-12 max-w-2xl mx-auto">
            Every medicine we create, every research study we conduct, is driven by one singular mission: improving human health and saving lives.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              { stat: "50+", label: "Years of Excellence" },
              { stat: "500M+", label: "Lives Improved" },
              { stat: "150+", label: "Countries Served" }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.15 }}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-8 hover:bg-white/15 transition-all"
              >
                <div className="text-4xl font-black text-white mb-2">{item.stat}</div>
                <div className="text-white/80 font-semibold">{item.label}</div>
              </motion.div>
            ))}
          </div>

          <a 
            href="/contact"
            className="inline-block px-8 py-4 rounded-full bg-white text-primary font-bold text-lg hover:shadow-2xl hover:shadow-white/40 transition-all hover:scale-105"
          >
            Partner With Us
          </a>
        </div>
      </section>
    </Layout>
  );
}
