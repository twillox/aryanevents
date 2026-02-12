import { useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { useCreateInquiry } from "@/hooks/use-inquiries";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertInquirySchema } from "@shared/schema";
import { Loader2 } from "lucide-react";

// --- Sections Components ---

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="h-screen w-full relative flex items-center justify-center overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute inset-0 z-0">
         {/* unsplash: abstract minimal architectural shadows on wall */}
        <img 
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=3270&auto=format&fit=crop" 
          alt="Architectural Detail" 
          className="w-full h-full object-cover opacity-20 filter grayscale contrast-125"
        />
        <div className="absolute inset-0 bg-background/50 mix-blend-overlay"></div>
      </div>

      <motion.div 
        style={{ y, opacity }}
        className="z-10 text-center px-4"
      >
        <motion.h1 
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[12vw] md:text-[10vw] leading-none text-primary tracking-tighter"
        >
          AARYAN
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
          className="font-body font-light text-sm md:text-lg tracking-[0.5em] mt-8 uppercase text-foreground/80"
        >
          Experiences Designed Like Art
        </motion.p>
      </motion.div>
    </section>
  );
}

function Statement() {
  return (
    <section className="min-h-[80vh] flex items-center py-24 px-6 md:px-12 bg-background relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 1.2 }}
        >
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl leading-[1.1] text-primary">
            We do not merely plan events.<br />
            <span className="italic text-secondary">We sculpt time.</span><br />
            Designing emotion through space,<br />
            silence, and light.
          </h2>
        </motion.div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-12 font-light text-foreground/70">
          <p className="md:col-start-2">
            Every gathering is an opportunity for art. We reject the generic in favor of the curated. Our approach is architectural, stripping away the unnecessary to reveal the profound.
          </p>
          <p>
            From intimate dinners in Tuscan villas to large-scale corporate installations in Manhattan lofts, our signature is an uncompromising attention to atmosphere.
          </p>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    { title: "Architectural Weddings", num: "01" },
    { title: "Immersive Corporate", num: "02" },
    { title: "Art Installations", num: "03" },
    { title: "Destination Curation", num: "04" },
  ];

  return (
    <section id="studio" className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-24 flex items-end justify-between border-b border-black/10 pb-8">
          <h3 className="font-body text-xs tracking-[0.2em] uppercase text-foreground/50">Our Expertise</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <span className="font-display italic text-2xl text-secondary mb-4 block">{service.num}</span>
              <h4 className="font-display text-4xl md:text-5xl text-primary group-hover:translate-x-4 transition-transform duration-500 ease-out">
                {service.title}
              </h4>
              <div className="h-px w-full bg-black/10 mt-8 group-hover:w-full transition-all duration-700 origin-left" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Portfolio() {
  const works = [
    {
      title: "The Silent Gala",
      cat: "Corporate / NYC",
      // unsplash: modern museum interior with people
      img: "https://images.unsplash.com/photo-1549637642-90187f64f420?q=80&w=2974&auto=format&fit=crop"
    },
    {
      title: "Villa Sola Cabiati",
      cat: "Wedding / Lake Como",
      // unsplash: luxury italian villa wedding table setting
      img: "https://images.unsplash.com/photo-1519225421980-715cb0202128?q=80&w=2970&auto=format&fit=crop"
    },
    {
      title: "Neon Structure",
      cat: "Installation / Tokyo",
      // unsplash: abstract neon light installation art
      img: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2970&auto=format&fit=crop"
    }
  ];

  return (
    <section id="works" className="py-0">
      <div className="px-6 py-24 md:py-32 max-w-7xl mx-auto">
        <h3 className="font-display text-6xl md:text-8xl mb-32 text-center">Moments. Framed.</h3>
        
        <div className="space-y-32">
          {works.map((work, i) => (
            <div key={i} className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}>
              <motion.div 
                className="w-full md:w-3/5 overflow-hidden"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              >
                <img 
                  src={work.img} 
                  alt={work.title} 
                  className="w-full h-[60vh] object-cover hover:scale-105 transition-transform duration-[2s]"
                />
              </motion.div>
              <div className="w-full md:w-2/5 md:px-12">
                <p className="font-body text-xs tracking-[0.2em] uppercase text-secondary mb-4">{work.cat}</p>
                <h4 className="font-display text-4xl mb-6">{work.title}</h4>
                <button className="text-sm font-medium tracking-wide border-b border-foreground/30 pb-1 hover:border-foreground transition-colors">
                  View Project
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Philosophy() {
  const pillars = ["Concept", "Curation", "Construction", "Execution"];

  return (
    <section id="philosophy" className="py-32 bg-primary text-background px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
           <p className="font-body text-xs tracking-[0.2em] uppercase text-background/50 mb-12">Our Philosophy</p>
           <h3 className="font-display text-5xl leading-tight text-secondary">
             Perfection is not an accident. It is the result of high intention and intelligent execution.
           </h3>
        </div>
        <div className="space-y-12">
          {pillars.map((pillar, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="border-b border-white/10 pb-8"
            >
              <h4 className="font-display text-3xl mb-2">{pillar}</h4>
              <p className="text-white/40 font-light text-sm max-w-md">
                We approach {pillar.toLowerCase()} with the rigor of an architect and the soul of an artist.
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const createInquiry = useCreateInquiry();
  
  const form = useForm<z.infer<typeof insertInquirySchema>>({
    resolver: zodResolver(insertInquirySchema),
    defaultValues: {
      name: "",
      email: "",
      message: ""
    }
  });

  const onSubmit = (data: z.infer<typeof insertInquirySchema>) => {
    createInquiry.mutate(data, {
      onSuccess: () => form.reset()
    });
  };

  return (
    <section id="contact" className="py-32 px-6 bg-background">
      <div className="max-w-4xl mx-auto text-center">
        <h3 className="font-display text-5xl md:text-7xl mb-6">Begin Something<br/>Extraordinary.</h3>
        <p className="text-foreground/60 font-light mb-16">
          Tell us about your vision. We will handle the rest.
        </p>

        <form onSubmit={form.handleSubmit(onSubmit)} className="max-w-md mx-auto space-y-12 text-left">
          <div className="relative group">
            <input
              {...form.register("name")}
              placeholder="Name"
              className="w-full bg-transparent border-b border-border py-4 focus:outline-none focus:border-secondary transition-colors text-lg font-light placeholder:text-foreground/30"
            />
            {form.formState.errors.name && <span className="text-destructive text-xs mt-1 absolute">{form.formState.errors.name.message}</span>}
          </div>

          <div className="relative group">
            <input
              {...form.register("email")}
              placeholder="Email"
              type="email"
              className="w-full bg-transparent border-b border-border py-4 focus:outline-none focus:border-secondary transition-colors text-lg font-light placeholder:text-foreground/30"
            />
            {form.formState.errors.email && <span className="text-destructive text-xs mt-1 absolute">{form.formState.errors.email.message}</span>}
          </div>

          <div className="relative group">
            <textarea
              {...form.register("message")}
              placeholder="Tell us about your event..."
              rows={3}
              className="w-full bg-transparent border-b border-border py-4 focus:outline-none focus:border-secondary transition-colors text-lg font-light placeholder:text-foreground/30 resize-none"
            />
             {form.formState.errors.message && <span className="text-destructive text-xs mt-1 absolute">{form.formState.errors.message.message}</span>}
          </div>

          <div className="text-center pt-8">
            <button 
              type="submit" 
              disabled={createInquiry.isPending}
              className="font-display text-xl italic hover:text-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mx-auto"
            >
              {createInquiry.isPending && <Loader2 className="animate-spin w-4 h-4" />}
              {createInquiry.isPending ? "Sending..." : "Send Inquiry"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="bg-background min-h-screen">
      <Navigation />
      <Hero />
      <Statement />
      <Services />
      <Portfolio />
      <Philosophy />
      <Contact />
      <Footer />
    </div>
  );
}
