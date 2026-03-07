document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      navToggle.classList.toggle("open", isOpen);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 780) {
        mainNav.classList.remove("open");
        navToggle.classList.remove("open");
      }
    });
  }

  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  document.querySelectorAll("[data-animate]").forEach(el => observer.observe(el));

  const header = document.querySelector(".site-header");
  if (header) {
    const updateHeaderState = () => {
      if (window.scrollY > 12) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    };
    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState);
  }

  const translations = {
    en: {
      "nav.tagline": "International Education Consultancy",
      "nav.home": "Home",
      "nav.about": "About",
      "nav.destinations": "Study Destinations",
      "nav.services": "Services",
      "nav.apply": "Apply",
      "nav.contact": "Contact",

      "home.hero.eyebrow": "For ambitious African students",
      "home.hero.title": "Study Abroad with Confidence",
      "home.hero.subtitle":
        "From Africa to the world’s top universities – Geiren Consultoria guides you from first conversation to arrival on campus.",
      "home.hero.applyCta": "Start My Application",
      "home.hero.bookCta": "Book My Free Consultation",
      "home.hero.metaCountriesLabel": "Countries",
      "home.hero.metaCountriesValue": "6+ Destinations",
      "home.hero.metaServicesLabel": "Services",
      "home.hero.metaServicesValue": "End-to-End Guidance",
      "home.hero.cardLabel": "Premium Guidance",
      "home.hero.cardTitle": "From first dream to first day on campus.",
      "home.hero.cardStat": "98%",
      "home.hero.cardCaption": "of students receive multiple offers.",

      "home.countries.title": "Study Destinations",
      "home.countries.subtitle":
        "Carefully selected countries that offer quality education, safety, and global career opportunities.",
      "home.countries.india.desc":
        "World-class technical and medical universities with affordable tuition and vibrant student life.",
      "home.countries.india.courses":
        "Popular courses: Engineering, Medicine (MBBS), IT, Business.",
      "home.countries.portugal.desc":
        "European degrees in a safe, welcoming environment with pathways into the EU job market.",
      "home.countries.portugal.courses":
        "Popular courses: Business, Hospitality, Architecture, Data Science.",
      "home.countries.canada.desc":
        "High-ranking universities, co-op programs, and clear post-study work opportunities.",
      "home.countries.canada.courses":
        "Popular courses: Computer Science, Nursing, Business, Engineering.",
      "home.countries.georgia.desc":
        "Emerging hub for medical and technical education with English-taught programs.",
      "home.countries.georgia.courses":
        "Popular courses: Medicine, Dentistry, Pharmacy.",
      "home.countries.brazil.desc":
        "Strong academic tradition, cultural proximity for Lusophone students, and diverse programs.",
      "home.countries.brazil.courses":
        "Popular courses: Medicine, Law, Engineering, Social Sciences.",
      "home.countries.usa.desc":
        "Globally recognized universities, cutting-edge research, and unparalleled networking.",
      "home.countries.usa.courses":
        "Popular courses: Business, STEM, Liberal Arts, Finance.",

      "home.steps.title": "How It Works",
      "home.steps.subtitle":
        "A clear, step-by-step journey from your first conversation with us to arriving at your dream university.",
      "home.steps.1.title": "Personal Consultation",
      "home.steps.1.desc":
        "We learn about your background, academic goals, budget, and preferred destinations to curate your options.",
      "home.steps.2.title": "Application Strategy",
      "home.steps.2.desc":
        "We help you shortlist universities, prepare documents, and submit strong, well-organised applications.",
      "home.steps.3.title": "Visa & Logistics",
      "home.steps.3.desc":
        "Our team guides you through visa applications, accommodation arrangements, and financial documentation.",
      "home.steps.4.title": "Pre‑Departure Support",
      "home.steps.4.desc":
        "We prepare you for life abroad with cultural tips, packing guides, and ongoing support after you arrive.",

      "home.testimonials.title": "Student Stories",
      "home.testimonials.subtitle":
        "Real experiences from students who trusted Geiren Consultoria with their study abroad journey.",
      "home.testimonials.1.quote":
        "From my first call to my arrival in Bangalore, Geiren handled every detail. I received offers from three universities in India.",
      "home.testimonials.1.name": "Jacqueline",
      "home.testimonials.1.meta": "Law student · From Malawi",
      "home.testimonials.2.quote":
        "The visa process felt overwhelming, but their team made it simple and clear. I’m now studying Nursing in Canada.",
      "home.testimonials.2.name": "Kimberley",
      "home.testimonials.2.meta": "Nursing student · From Zimbabwe",
      "home.testimonials.3.quote":
        "They understood my family’s concerns and helped us choose Portugal as a safe and high-quality option. I couldn’t be happier.",
      "home.testimonials.3.name": "Luísa P.",
      "home.testimonials.3.meta": "Business student · From Angola",
      "home.testimonials.4.quote":
        "Geiren helped me compare offers from the US and Canada and choose the path that matched my budget and long‑term plans.",
      "home.testimonials.4.name": "André",
      "home.testimonials.4.meta": "Computer Science student · From Namibia",

      "home.gallery.title": "Campus Gallery",
      "home.gallery.subtitle":
        "A glimpse of the campuses, classrooms, and student life at some of our partner universities.",
      "home.gallery.1.label": "Modern engineering campus in India",
      "home.gallery.1.caption":
        "Futuristic laboratories and innovation centres where our students attend engineering and technology programs.",
      "home.gallery.2.label": "Student life in Portugal",
      "home.gallery.2.caption":
        "Images showcasing historic campuses, libraries, and riverside student areas in Portugal.",
      "home.gallery.3.label": "Medical university in Georgia",
      "home.gallery.3.caption":
        "Lecture halls and simulation labs where future doctors from Africa train alongside international peers.",
      "home.gallery.4.label": "Campus tour in Canada",
      "home.gallery.4.caption":
        "Views of a Canadian university highlighting residences, student centres, and surrounding city life.",

      "home.partners.title": "Partner Universities",
      "home.partners.subtitle":
        "A growing network of trusted universities that welcome our students from Angola, Namibia and across Africa.",
      "home.partners.1.name": "Chandigarh University",
      "home.partners.1.country": "India",
      "home.partners.2.name": "Lovely Professional University",
      "home.partners.2.country": "India",
      "home.partners.3.name": "Parul University",
      "home.partners.3.country": "India",
      "home.partners.4.name": "Universities in Portugal",
      "home.partners.4.country": "Portugal",
      "home.partners.5.name": "Universities in Canada",
      "home.partners.5.country": "Canada",
      "home.partners.6.name": "Medical universities in Georgia",
      "home.partners.6.country": "Georgia",

      "home.finalCta.title": "Ready to begin your journey?",
      "home.finalCta.subtitle":
        "Share your dreams with us and we will guide you to the right country, course, and university.",
      "home.finalCta.applyCta": "Start My Application",
      "home.finalCta.contactCta": "Book My Free Consultation",

      "about.hero.eyebrow": "About Geiren Consultoria",
      "about.hero.title": "Connecting African talent to global opportunities.",
      "about.hero.subtitle":
        "We exist to make international education accessible, structured, and stress‑free for families across Angola, Namibia, and Africa at large.",
      "about.story.title": "Our Story",
      "about.story.p1":
        "Geiren Consultoria was founded with a simple belief: talented African students deserve clear, honest pathways to world‑class education.",
      "about.story.p2":
        "After years of witnessing students struggle with misinformation, complex paperwork, and last‑minute visa surprises, our founders created a consultancy built on transparency, structure, and care.",
      "about.story.p3":
        "Today, we partner with reputable universities and trusted local partners in India, Portugal, Canada, Georgia, Brazil, the United States and more to give students a curated set of options that match their academic goals and family preferences.",
      "about.mission.title": "Mission",
      "about.mission.text":
        "To guide African students into the right international programs with clarity, integrity, and end‑to‑end support.",
      "about.vision.title": "Vision",
      "about.vision.text":
        "A future where African graduates are globally connected, highly skilled, and empowered to create impact at home and abroad.",
      "about.why.title": "Why Choose Geiren Consultoria?",
      "about.why.subtitle":
        "Premium, personalised guidance with your long‑term success at the centre of every decision.",
      "about.why.1.title": "Specialised in African Students",
      "about.why.1.text":
        "We deeply understand the realities, opportunities, and constraints faced by students and families across Angola, Namibia, and the wider region.",
      "about.why.2.title": "Curated University Network",
      "about.why.2.text":
        "We work only with vetted institutions that meet our standards for academic quality, safety, and graduate outcomes.",
      "about.why.3.title": "End‑to‑End Support",
      "about.why.3.text":
        "From course selection to visa interviews and airport pickup arrangements, we stay with you at every step.",
      "about.why.4.title": "Transparent Guidance",
      "about.why.4.text":
        "No hidden fees, unrealistic promises, or rushed decisions. Just honest advice, clear timelines, and structured processes.",
      "about.finalCta.title": "Let’s design your study abroad plan.",
      "about.finalCta.subtitle":
        "Tell us where you are today and where you want to go. We’ll help you connect the dots.",
      "about.finalCta.applyCta": "Apply Now",
      "about.finalCta.contactCta": "Book a Consultation",

      "dest.hero.eyebrow": "Study Destinations",
      "dest.hero.title": "Carefully selected countries for your future.",
      "dest.hero.subtitle":
        "Each destination is chosen for its academic quality, safety, affordability, and long‑term career pathways for African students.",
      "dest.india.title": "India",
      "dest.india.tagline": "Global hub for medicine, engineering & technology.",
      "dest.india.body":
        "India offers globally recognised degrees, strong English‑taught programs, and a vibrant multicultural student community at an accessible cost.",
      "dest.india.li1": "Top cities: Bangalore, Chennai, Pune, New Delhi.",
      "dest.india.li2": "Tuition: Competitive compared to many Western countries.",
      "dest.india.li3": "Language: English‑medium programs widely available.",
      "dest.india.courses":
        "Popular courses: Medicine (MBBS), Engineering, Computer Science, Pharmacy, Business.",
      "dest.portugal.title": "Portugal",
      "dest.portugal.tagline": "European education with Lusophone culture.",
      "dest.portugal.body":
        "Portugal combines respected universities, a comfortable lifestyle, and cultural familiarity for Portuguese‑speaking students from Angola and Brazil.",
      "dest.portugal.li1": "Top cities: Lisbon, Porto, Coimbra, Braga.",
      "dest.portugal.li2": "Environment: Safe, friendly, and student‑oriented.",
      "dest.portugal.li3": "Pathways: Opportunities within the wider European Union.",
      "dest.portugal.courses":
        "Popular courses: Business, Hospitality, Architecture, Data & Analytics, Design.",
      "dest.canada.title": "Canada",
      "dest.canada.tagline": "High‑quality education with work opportunities.",
      "dest.canada.body":
        "Canada’s universities and colleges are known for strong academics, co‑op placements, and clear post‑study work routes for international graduates.",
      "dest.canada.li1": "Top cities: Toronto, Vancouver, Montreal, Calgary.",
      "dest.canada.li2": "Work: Co‑op and part‑time opportunities while studying.",
      "dest.canada.li3": "Post‑study: Pathways to work permits and residency.",
      "dest.canada.courses":
        "Popular courses: Nursing, Computer Science, Engineering, Business, Health Sciences.",
      "dest.georgia.title": "Georgia",
      "dest.georgia.tagline": "Emerging European hub for medical studies.",
      "dest.georgia.body":
        "Georgia is increasingly popular among African students seeking English‑taught medical and healthcare degrees at competitive fees.",
      "dest.georgia.li1": "Top cities: Tbilisi, Batumi, Kutaisi.",
      "dest.georgia.li2": "Focus: Strong emphasis on medicine and health programs.",
      "dest.georgia.li3": "Community: Growing international student population.",
      "dest.georgia.courses":
        "Popular courses: Medicine, Dentistry, Pharmacy, Nursing.",
      "dest.brazil.title": "Brazil",
      "dest.brazil.tagline": "Strong academic tradition in Latin America.",
      "dest.brazil.body":
        "Brazil offers reputable public and private universities, rich cultural life, and language proximity for Lusophone students.",
      "dest.brazil.li1": "Top cities: São Paulo, Rio de Janeiro, Brasília, Curitiba.",
      "dest.brazil.li2": "Culture: Dynamic, diverse, and welcoming.",
      "dest.brazil.li3": "Language: Advantage for Portuguese‑speaking students.",
      "dest.brazil.courses":
        "Popular courses: Medicine, Law, Engineering, Social Sciences, Economics.",
      "dest.usa.title": "United States",
      "dest.usa.tagline": "World‑leading universities and innovation.",
      "dest.usa.body":
        "The United States remains a top choice for ambitious students seeking research, entrepreneurship, and global connections.",
      "dest.usa.li1": "Top cities: Boston, New York, San Francisco, Chicago.",
      "dest.usa.li2": "Flexibility: Choice‑driven curricula that allow exploration.",
      "dest.usa.li3": "Network: Access to global companies and alumni networks.",
      "dest.usa.courses":
        "Popular courses: Business, Finance, Engineering, Computer Science, Liberal Arts.",
      "dest.learnMore": "Learn More",
      "dest.finalCta.title": "Not sure which country is right for you?",
      "dest.finalCta.subtitle":
        "Tell us your goals and we’ll suggest destinations that match your budget, language comfort, and career plans.",
      "dest.finalCta.applyCta": "Start Application",
      "dest.finalCta.contactCta": "Talk to Our Team",

      "services.hero.eyebrow": "Our Services",
      "services.hero.title": "End‑to‑end support for your study abroad journey.",
      "services.hero.subtitle":
        "From choosing the right country to settling into your new city, Geiren Consultoria stands beside you and your family at every step.",
      "services.1.title": "University Admission Assistance",
      "services.1.body":
        "We help you shortlist institutions that align with your grades, budget, and long‑term goals, then support you through every application form and requirement.",
      "services.1.li1": "Profile evaluation and country selection.",
      "services.1.li2": "University and course shortlisting.",
      "services.1.li3": "Application planning and timeline management.",
      "services.2.title": "Visa Guidance",
      "services.2.body":
        "Our team works closely with you to prepare accurate visa files and coach you for embassy appointments and interviews.",
      "services.2.li1": "Document checklist and review.",
      "services.2.li2": "Financial documentation guidance.",
      "services.2.li3": "Mock interviews and embassy preparation.",
      "services.3.title": "Scholarship Assistance",
      "services.3.body":
        "Where available, we help identify scholarships and funding opportunities that fit your academic background and destination.",
      "services.3.li1": "Guidance on merit‑based scholarships.",
      "services.3.li2": "Support with scholarship essays and forms.",
      "services.3.li3": "Advice on financial planning for your studies.",
      "services.4.title": "Accommodation Support",
      "services.4.body":
        "We assist you in finding safe, convenient housing options close to your university and suited to your budget.",
      "services.4.li1": "Recommendations for student hostels and apartments.",
      "services.4.li2": "Guidance on lease agreements and deposits.",
      "services.4.li3": "Connection to trusted local housing partners.",
      "services.5.title": "Pre‑Departure Guidance",
      "services.5.body":
        "Before you travel, we prepare you for academic, cultural, and practical aspects of living abroad so you feel confident from day one.",
      "services.5.li1": "Pre‑departure briefings and checklists.",
      "services.5.li2": "Advice on healthcare, banking, and communication.",
      "services.5.li3": "Ongoing support during your first months abroad.",
      "services.6.title": "Career & Alumni Support",
      "services.6.body":
        "As you progress in your studies, we help you make the most of internship, networking, and alumni opportunities in your destination country.",
      "services.6.li1": "Guidance on internships and part‑time roles.",
      "services.6.li2": "Tips for building an international CV and LinkedIn.",
      "services.6.li3": "Connection to alumni and student communities.",
      "services.finalCta.title": "Start with a personalised consultation.",
      "services.finalCta.subtitle":
        "Share your academic profile and preferences, and we’ll design a realistic, step‑by‑step plan.",
      "services.finalCta.applyCta": "Apply Now",
      "services.finalCta.contactCta": "Book Consultation",

      "apply.hero.eyebrow": "Application Form",
      "apply.hero.title": "Tell us about your study plans.",
      "apply.hero.subtitle":
        "Share your details and preferences. Our advisors will review your information and contact you with tailored options.",
      "apply.form.fullName.label": "Full Name",
      "apply.form.email.label": "Email",
      "apply.form.phone.label": "Phone Number",
      "apply.form.countryResidence.label": "Country of Residence",
      "apply.form.desiredCountry.label": "Desired Study Country",
      "apply.form.desiredCountry.placeholder": "Select a country",
      "apply.form.desiredCountry.india": "India",
      "apply.form.desiredCountry.portugal": "Portugal",
      "apply.form.desiredCountry.canada": "Canada",
      "apply.form.desiredCountry.georgia": "Georgia",
      "apply.form.desiredCountry.brazil": "Brazil",
      "apply.form.desiredCountry.usa": "United States",
      "apply.form.desiredCountry.unsure": "Not sure yet",
      "apply.form.courseInterest.label": "Course of Interest",
      "apply.form.message.label": "Message",
      "apply.form.message.placeholder": "Tell us about your academic background and goals.",
      "apply.form.submit": "Submit Application",
      "apply.form.note":
        "By submitting this form, you agree to be contacted by Geiren Consultoria regarding study opportunities.",

      "contact.hero.eyebrow": "Contact Us",
      "contact.hero.title": "We’re here to answer your questions.",
      "contact.hero.subtitle":
        "Reach out to discuss your study plans, clarify requirements, or book a detailed consultation with our advisors.",
      "contact.details.title": "Get in Touch",
      "contact.details.subtitle":
        "If you prefer, you can contact us directly using the details below.",
      "contact.details.whatsappCta": "Chat on WhatsApp",
      "contact.map.title": "Google Maps location",
      "contact.map.subtitle": "Map embed placeholder for office location.",
      "contact.form.name.label": "Full Name",
      "contact.form.email.label": "Email",
      "contact.form.message.label": "Message",
      "contact.form.submit": "Send Message",

      "form.error.required": "This field is required.",
      "form.error.email": "Please enter a valid email address.",
      "form.apply.success":
        "Thank you. Your application has been received. Our team will contact you shortly.",
      "form.contact.success":
        "Thank you for reaching out. We will respond to your message as soon as possible.",

      "footer.tagline":
        "Trusted guidance for African students pursuing premium education across the globe.",
      "footer.contactTitle": "Contact",
      "footer.emailLabel": "Email:",
      "footer.phoneLabel": "Phone:",
      "footer.whatsappLabel": "WhatsApp:",
      "footer.whatsappCta": "Chat with us",
      "footer.followTitle": "Follow",
      "footer.linksTitle": "Quick Links",
      "footer.copyright": "©",
      "footer.rights": "All rights reserved.",
    },
    pt: {
      "nav.tagline": "Consultoria de Educação Internacional",
      "nav.home": "Início",
      "nav.about": "Sobre",
      "nav.destinations": "Destinos de Estudo",
      "nav.services": "Serviços",
      "nav.apply": "Candidatar‑se",
      "nav.contact": "Contacto",

      "home.hero.eyebrow": "Para estudantes africanos ambiciosos",
      "home.hero.title": "Estude no exterior com confiança",
      "home.hero.subtitle":
        "De África para as melhores universidades do mundo – a Geiren Consultoria acompanha‑o desde a primeira conversa até à chegada ao campus.",
      "home.hero.applyCta": "Iniciar a minha candidatura",
      "home.hero.bookCta": "Marcar a minha consulta gratuita",
      "home.hero.metaCountriesLabel": "Países",
      "home.hero.metaCountriesValue": "Mais de 6 destinos",
      "home.hero.metaServicesLabel": "Serviços",
      "home.hero.metaServicesValue": "Acompanhamento completo",
      "home.hero.cardLabel": "Aconselhamento premium",
      "home.hero.cardTitle": "Do primeiro sonho ao primeiro dia na universidade.",
      "home.hero.cardStat": "98%",
      "home.hero.cardCaption": "dos estudantes recebem várias ofertas.",

      "home.countries.title": "Destinos de Estudo",
      "home.countries.subtitle":
        "Países cuidadosamente selecionados que oferecem qualidade académica, segurança e oportunidades de carreira globais.",
      "home.countries.india.desc":
        "Universidades técnicas e médicas de renome mundial, com propinas acessíveis e vida estudantil vibrante.",
      "home.countries.india.courses":
        "Cursos populares: Engenharia, Medicina (MBBS), TI, Gestão.",
      "home.countries.portugal.desc":
        "Graus europeus num ambiente seguro e acolhedor, com portas abertas para o mercado de trabalho da UE.",
      "home.countries.portugal.courses":
        "Cursos populares: Gestão, Hotelaria, Arquitetura, Ciência de Dados.",
      "home.countries.canada.desc":
        "Universidades de topo, estágios remunerados (co‑op) e vias claras para trabalho pós‑estudo.",
      "home.countries.canada.courses":
        "Cursos populares: Informática, Enfermagem, Gestão, Engenharia.",
      "home.countries.georgia.desc":
        "Polo emergente para educação médica e técnica com cursos lecionados em inglês.",
      "home.countries.georgia.courses":
        "Cursos populares: Medicina, Odontologia, Farmácia.",
      "home.countries.brazil.desc":
        "Forte tradição académica, proximidade cultural para lusófonos e programas diversificados.",
      "home.countries.brazil.courses":
        "Cursos populares: Medicina, Direito, Engenharia, Ciências Sociais.",
      "home.countries.usa.desc":
        "Universidades reconhecidas globalmente, investigação de ponta e networking incomparável.",
      "home.countries.usa.courses":
        "Cursos populares: Gestão, STEM, Artes Liberais, Finanças.",

      "home.steps.title": "Como funciona",
      "home.steps.subtitle":
        "Um percurso claro, passo a passo, desde a primeira conversa connosco até à sua chegada à universidade dos seus sonhos.",
      "home.steps.1.title": "Consulta personalizada",
      "home.steps.1.desc":
        "Conhecemos o seu histórico, objetivos académicos, orçamento e destinos preferidos para criar opções alinhadas ao seu perfil.",
      "home.steps.2.title": "Estratégia de candidatura",
      "home.steps.2.desc":
        "Ajudamos a selecionar universidades, preparar documentos e submeter candidaturas fortes e organizadas.",
      "home.steps.3.title": "Visto e logística",
      "home.steps.3.desc":
        "Orientamos em todo o processo de visto, alojamento e documentação financeira.",
      "home.steps.4.title": "Apoio pré‑partida",
      "home.steps.4.desc":
        "Preparamos‑no para a vida no exterior com dicas culturais, listas de preparação e apoio contínuo após a chegada.",

      "home.testimonials.title": "Histórias de estudantes",
      "home.testimonials.subtitle":
        "Experiências reais de estudantes que confiaram na Geiren Consultoria para estudar no exterior.",
      "home.testimonials.1.quote":
        "Desde a primeira chamada até à minha chegada a Bangalore, a Geiren tratou de todos os detalhes. Recebi ofertas de três universidades na Índia.",
      "home.testimonials.1.name": "Jacqueline",
      "home.testimonials.1.meta": "Estudante de Direito · Do Malawi",
      "home.testimonials.2.quote":
        "O processo de visto parecia complicado, mas a equipa tornou tudo simples e claro. Hoje estudo Enfermagem no Canadá.",
      "home.testimonials.2.name": "Kimberley",
      "home.testimonials.2.meta": "Estudante de Enfermagem · Do Zimbabwe",
      "home.testimonials.3.quote":
        "Entenderam as preocupações da minha família e ajudaram‑nos a escolher Portugal como opção segura e de alta qualidade. Estou muito satisfeita.",
      "home.testimonials.3.name": "Luísa P.",
      "home.testimonials.3.meta": "Estudante de Gestão · De Angola",
      "home.testimonials.4.quote":
        "A Geiren ajudou‑me a comparar ofertas dos EUA e do Canadá e a escolher o caminho que fazia sentido para o meu orçamento e planos futuros.",
      "home.testimonials.4.name": "André",
      "home.testimonials.4.meta": "Estudante de Informática · Da Namíbia",

      "home.gallery.title": "Galeria de Universidades",
      "home.gallery.subtitle":
        "Imagens de campi, salas de aula e vida estudantil em algumas das nossas universidades parceiras.",
      "home.gallery.1.label": "Campus de engenharia na Índia",
      "home.gallery.1.caption":
        "Laboratórios modernos e centros de inovação onde os nossos estudantes frequentam programas de engenharia e tecnologia.",
      "home.gallery.2.label": "Vida estudantil em Portugal",
      "home.gallery.2.caption":
        "Imagens de campi históricos, bibliotecas e zonas ribeirinhas frequentadas por estudantes em Portugal.",
      "home.gallery.3.label": "Universidade de medicina na Geórgia",
      "home.gallery.3.caption":
        "Auditórios e laboratórios de simulação onde futuros médicos africanos estudam com colegas internacionais.",
      "home.gallery.4.label": "Tour de campus no Canadá",
      "home.gallery.4.caption":
        "Vistas de uma universidade canadiana com destaque para residências, centros estudantis e a envolvente da cidade.",

      "home.partners.title": "Universidades parceiras",
      "home.partners.subtitle":
        "Uma rede crescente de universidades de confiança que recebem os nossos estudantes de Angola, Namíbia e de toda a África.",
      "home.partners.1.name": "Chandigarh University",
      "home.partners.1.country": "Índia",
      "home.partners.2.name": "Lovely Professional University",
      "home.partners.2.country": "Índia",
      "home.partners.3.name": "Parul University",
      "home.partners.3.country": "Índia",
      "home.partners.4.name": "Universidades em Portugal",
      "home.partners.4.country": "Portugal",
      "home.partners.5.name": "Universidades no Canadá",
      "home.partners.5.country": "Canadá",
      "home.partners.6.name": "Universidades de medicina na Geórgia",
      "home.partners.6.country": "Geórgia",

      "home.finalCta.title": "Pronto para começar a sua jornada?",
      "home.finalCta.subtitle":
        "Partilhe connosco os seus sonhos e nós iremos orientá‑lo para o país, curso e universidade certos.",
      "home.finalCta.applyCta": "Iniciar a minha candidatura",
      "home.finalCta.contactCta": "Marcar a minha consulta gratuita",

      "about.hero.eyebrow": "Sobre a Geiren Consultoria",
      "about.hero.title": "Conectando talento africano a oportunidades globais.",
      "about.hero.subtitle":
        "Existimos para tornar a educação internacional acessível, estruturada e tranquila para famílias em Angola, Namíbia e em toda a África.",
      "about.story.title": "A nossa história",
      "about.story.p1":
        "A Geiren Consultoria nasceu de uma crença simples: estudantes africanos talentosos merecem caminhos claros e honestos para uma educação de nível mundial.",
      "about.story.p2":
        "Após anos a ver estudantes enfrentarem desinformação, burocracia e surpresas de última hora com vistos, os fundadores criaram uma consultoria baseada em transparência, estrutura e cuidado.",
      "about.story.p3":
        "Hoje colaboramos com universidades de confiança e parceiros locais na Índia, Portugal, Canadá, Geórgia, Brasil, Estados Unidos e outros destinos para oferecer opções alinhadas aos objetivos académicos de cada estudante.",
      "about.mission.title": "Missão",
      "about.mission.text":
        "Orientar estudantes africanos para os programas internacionais certos com clareza, integridade e apoio de ponta a ponta.",
      "about.vision.title": "Visão",
      "about.vision.text":
        "Um futuro em que graduados africanos sejam globalmente conectados, altamente qualificados e capazes de gerar impacto dentro e fora do continente.",
      "about.why.title": "Por que escolher a Geiren Consultoria?",
      "about.why.subtitle":
        "Aconselhamento premium e personalizado, com o seu sucesso a longo prazo no centro de cada decisão.",
      "about.why.1.title": "Foco em estudantes africanos",
      "about.why.1.text":
        "Compreendemos profundamente a realidade, desafios e oportunidades de estudantes e famílias em Angola, Namíbia e região.",
      "about.why.2.title": "Rede de universidades selecionadas",
      "about.why.2.text":
        "Trabalhamos apenas com instituições avaliadas, que cumprem padrões de qualidade académica, segurança e empregabilidade.",
      "about.why.3.title": "Acompanhamento completo",
      "about.why.3.text":
        "Desde a escolha do curso até entrevistas de visto e recolha no aeroporto, estamos ao seu lado em cada etapa.",
      "about.why.4.title": "Orientação transparente",
      "about.why.4.text":
        "Sem promessas irreais ou taxas escondidas. Apenas aconselhamento honesto, prazos claros e processos estruturados.",
      "about.finalCta.title": "Vamos desenhar o seu plano de estudos no exterior.",
      "about.finalCta.subtitle":
        "Conte‑nos onde está hoje e onde deseja chegar. Nós ajudamos a ligar os pontos.",
      "about.finalCta.applyCta": "Candidatar‑se agora",
      "about.finalCta.contactCta": "Marcar consulta",

      "dest.hero.eyebrow": "Destinos de Estudo",
      "dest.hero.title": "Países escolhidos para o seu futuro.",
      "dest.hero.subtitle":
        "Cada destino é selecionado pela sua qualidade académica, segurança, custo‑benefício e perspetivas de carreira para estudantes africanos.",
      "dest.india.title": "Índia",
      "dest.india.tagline": "Polo global de medicina, engenharia e tecnologia.",
      "dest.india.body":
        "A Índia oferece diplomas reconhecidos internacionalmente, programas em inglês e uma comunidade estudantil multicultural a custos acessíveis.",
      "dest.india.li1": "Principais cidades: Bangalore, Chennai, Pune, Nova Deli.",
      "dest.india.li2": "Propinas: Competitivas em relação a muitos países ocidentais.",
      "dest.india.li3": "Idioma: Grande oferta de cursos em inglês.",
      "dest.india.courses":
        "Cursos populares: Medicina (MBBS), Engenharia, Informática, Farmácia, Gestão.",
      "dest.portugal.title": "Portugal",
      "dest.portugal.tagline": "Educação europeia com cultura lusófona.",
      "dest.portugal.body":
        "Portugal alia universidades conceituadas, qualidade de vida e proximidade cultural para estudantes de Angola e Brasil.",
      "dest.portugal.li1": "Principais cidades: Lisboa, Porto, Coimbra, Braga.",
      "dest.portugal.li2": "Ambiente: Seguro, acolhedor e voltado para estudantes.",
      "dest.portugal.li3": "Caminhos: Oportunidades dentro da União Europeia.",
      "dest.portugal.courses":
        "Cursos populares: Gestão, Hotelaria, Arquitetura, Dados e Analytics, Design.",
      "dest.canada.title": "Canadá",
      "dest.canada.tagline": "Educação de alta qualidade com oportunidades de trabalho.",
      "dest.canada.body":
        "As universidades e colleges canadenses são reconhecidos por programas fortes, estágios remunerados e vias claras para permanência pós‑estudo.",
      "dest.canada.li1": "Principais cidades: Toronto, Vancouver, Montreal, Calgary.",
      "dest.canada.li2": "Trabalho: Estágios (co‑op) e trabalho parcial durante o curso.",
      "dest.canada.li3": "Pós‑estudo: Caminhos para vistos de trabalho e residência.",
      "dest.canada.courses":
        "Cursos populares: Enfermagem, Informática, Engenharia, Gestão, Ciências da Saúde.",
      "dest.georgia.title": "Geórgia",
      "dest.georgia.tagline": "Centro europeu em ascensão para Medicina.",
      "dest.georgia.body":
        "A Geórgia torna‑se cada vez mais procurada por estudantes africanos que procuram cursos de saúde em inglês a custos competitivos.",
      "dest.georgia.li1": "Principais cidades: Tbilisi, Batumi, Kutaisi.",
      "dest.georgia.li2": "Enfoque: Forte presença de programas na área da saúde.",
      "dest.georgia.li3": "Comunidade: Crescente população de estudantes internacionais.",
      "dest.georgia.courses":
        "Cursos populares: Medicina, Odontologia, Farmácia, Enfermagem.",
      "dest.brazil.title": "Brasil",
      "dest.brazil.tagline": "Tradição académica na América Latina.",
      "dest.brazil.body":
        "O Brasil oferece universidades públicas e privadas reputadas, vida cultural intensa e proximidade linguística.",
      "dest.brazil.li1": "Principais cidades: São Paulo, Rio de Janeiro, Brasília, Curitiba.",
      "dest.brazil.li2": "Cultura: Dinâmica, diversa e acolhedora.",
      "dest.brazil.li3": "Idioma: Grande vantagem para estudantes lusófonos.",
      "dest.brazil.courses":
        "Cursos populares: Medicina, Direito, Engenharia, Ciências Sociais, Economia.",
      "dest.usa.title": "Estados Unidos",
      "dest.usa.tagline": "Universidades líderes e inovação.",
      "dest.usa.body":
        "Os EUA seguem como destino de topo para estudantes ambiciosos que procuram investigação, empreendedorismo e redes globais.",
      "dest.usa.li1": "Principais cidades: Boston, Nova Iorque, São Francisco, Chicago.",
      "dest.usa.li2": "Flexibilidade: Planos curriculares que permitem explorar diferentes áreas.",
      "dest.usa.li3": "Rede: Acesso a grandes empresas e redes de antigos alunos.",
      "dest.usa.courses":
        "Cursos populares: Gestão, Finanças, Engenharia, Informática, Artes Liberais.",
      "dest.learnMore": "Saber mais",
      "dest.finalCta.title": "Ainda não sabe qual país escolher?",
      "dest.finalCta.subtitle":
        "Conte‑nos os seus objetivos e sugerimos destinos alinhados ao seu orçamento, idioma e planos de carreira.",
      "dest.finalCta.applyCta": "Iniciar candidatura",
      "dest.finalCta.contactCta": "Falar com a nossa equipa",

      "services.hero.eyebrow": "Os nossos serviços",
      "services.hero.title": "Apoio completo em toda a sua jornada.",
      "services.hero.subtitle":
        "Da escolha do país até à adaptação na nova cidade, a Geiren Consultoria acompanha‑o e à sua família em cada passo.",
      "services.1.title": "Apoio na candidatura à universidade",
      "services.1.body":
        "Ajudamos a identificar instituições alinhadas às suas notas, orçamento e objetivos, e acompanhamos todo o processo de candidatura.",
      "services.1.li1": "Avaliação de perfil e seleção de países.",
      "services.1.li2": "Curadoria de universidades e cursos.",
      "services.1.li3": "Planeamento de prazos e documentos.",
      "services.2.title": "Orientação de visto",
      "services.2.body":
        "Trabalhamos consigo na preparação do dossiê de visto e na preparação para entrevistas e agendamentos na embaixada.",
      "services.2.li1": "Check‑list de documentos e revisão.",
      "services.2.li2": "Orientação sobre documentação financeira.",
      "services.2.li3": "Simulações e preparação para entrevistas.",
      "services.3.title": "Apoio a bolsas de estudo",
      "services.3.body":
        "Sempre que existam oportunidades, ajudamos a identificar bolsas e fontes de financiamento ajustadas ao seu perfil.",
      "services.3.li1": "Orientação sobre bolsas por mérito.",
      "services.3.li2": "Apoio em cartas de motivação e formulários.",
      "services.3.li3": "Conselhos de planeamento financeiro.",
      "services.4.title": "Apoio em alojamento",
      "services.4.body":
        "Ajudamos a encontrar opções de alojamento seguras, bem localizadas e compatíveis com o seu orçamento.",
      "services.4.li1": "Sugestões de residências e apartamentos estudantis.",
      "services.4.li2": "Orientação sobre contratos e cauções.",
      "services.4.li3": "Ligação a parceiros locais de confiança.",
      "services.5.title": "Orientação pré‑partida",
      "services.5.body":
        "Antes da viagem, preparamos‑no para os aspetos académicos, culturais e práticos da vida no exterior.",
      "services.5.li1": "Sessões e check‑lists de pré‑partida.",
      "services.5.li2": "Informação sobre saúde, bancos e comunicações.",
      "services.5.li3": "Apoio nos primeiros meses no novo país.",
      "services.6.title": "Apoio de carreira e alumni",
      "services.6.body":
        "À medida que avança nos estudos, ajudamos a aproveitar oportunidades de estágio, networking e redes de antigos alunos no país de destino.",
      "services.6.li1": "Orientação para estágios e trabalhos em regime parcial.",
      "services.6.li2": "Sugestões para otimizar o seu CV internacional e LinkedIn.",
      "services.6.li3": "Ligação a comunidades de estudantes e alumni.",
      "services.finalCta.title": "Comece com uma consulta personalizada.",
      "services.finalCta.subtitle":
        "Partilhe o seu perfil académico e preferências, e criamos um plano realista passo a passo.",
      "services.finalCta.applyCta": "Candidatar‑se agora",
      "services.finalCta.contactCta": "Marcar consulta",

      "apply.hero.eyebrow": "Formulário de candidatura",
      "apply.hero.title": "Fale‑nos sobre os seus planos de estudo.",
      "apply.hero.subtitle":
        "Partilhe os seus dados e preferências. Os nossos consultores irão analisar o seu perfil e entrar em contacto com opções adequadas.",
      "apply.form.fullName.label": "Nome completo",
      "apply.form.email.label": "Email",
      "apply.form.phone.label": "Número de telefone",
      "apply.form.countryResidence.label": "País de residência",
      "apply.form.desiredCountry.label": "País de destino para estudos",
      "apply.form.desiredCountry.placeholder": "Selecione um país",
      "apply.form.desiredCountry.india": "Índia",
      "apply.form.desiredCountry.portugal": "Portugal",
      "apply.form.desiredCountry.canada": "Canadá",
      "apply.form.desiredCountry.georgia": "Geórgia",
      "apply.form.desiredCountry.brazil": "Brasil",
      "apply.form.desiredCountry.usa": "Estados Unidos",
      "apply.form.desiredCountry.unsure": "Ainda não sei",
      "apply.form.courseInterest.label": "Curso de interesse",
      "apply.form.message.label": "Mensagem",
      "apply.form.message.placeholder":
        "Fale‑nos sobre o seu percurso académico e objetivos.",
      "apply.form.submit": "Enviar candidatura",
      "apply.form.note":
        "Ao enviar este formulário, autoriza o contacto da Geiren Consultoria sobre oportunidades de estudo.",

      "contact.hero.eyebrow": "Contacto",
      "contact.hero.title": "Estamos aqui para esclarecer as suas dúvidas.",
      "contact.hero.subtitle":
        "Entre em contacto para falar sobre os seus planos de estudo, esclarecer requisitos ou agendar uma consulta detalhada com os nossos consultores.",
      "contact.details.title": "Fale connosco",
      "contact.details.subtitle":
        "Se preferir, pode contactar‑nos diretamente através dos dados abaixo.",
      "contact.details.whatsappCta": "Falar no WhatsApp",
      "contact.map.title": "Localização no Google Maps",
      "contact.map.subtitle": "Espaço reservado para o mapa da localização do escritório.",
      "contact.form.name.label": "Nome completo",
      "contact.form.email.label": "Email",
      "contact.form.message.label": "Mensagem",
      "contact.form.submit": "Enviar mensagem",

      "form.error.required": "Este campo é obrigatório.",
      "form.error.email": "Por favor, indique um email válido.",
      "form.apply.success":
        "Obrigado. A sua candidatura foi recebida. A nossa equipa entrará em contacto em breve.",
      "form.contact.success":
        "Obrigado pelo seu contacto. Responderemos à sua mensagem o mais rápido possível.",

      "footer.tagline":
        "Aconselhamento de confiança para estudantes africanos que procuram educação premium em todo o mundo.",
      "footer.contactTitle": "Contacto",
      "footer.emailLabel": "Email:",
      "footer.phoneLabel": "Telefone:",
      "footer.whatsappLabel": "WhatsApp:",
      "footer.whatsappCta": "Falar connosco",
      "footer.followTitle": "Siga‑nos",
      "footer.linksTitle": "Ligações rápidas",
      "footer.copyright": "©",
      "footer.rights": "Todos os direitos reservados.",
    },
  };

  function applyLanguage(lang) {
    const dict = translations[lang];
    if (!dict) return;

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      const value = dict[key];
      if (!value) return;
      const attr = el.getAttribute("data-i18n-attr");
      if (attr) {
        el.setAttribute(attr, value);
      } else {
        el.textContent = value;
      }
    });

    document.documentElement.lang = lang === "pt" ? "pt" : "en";
  }

  const savedLang = localStorage.getItem("geiren-lang") || "en";
  applyLanguage(savedLang);

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === savedLang);
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang") || "en";
      localStorage.setItem("geiren-lang", lang);
      applyLanguage(lang);
      document.querySelectorAll(".lang-btn").forEach(b =>
        b.classList.toggle("active", b === btn)
      );
    });
  });

  function setupForm(formId, successId, fieldConfig) {
    const form = document.getElementById(formId);
    const success = document.getElementById(successId);
    if (!form || !success) return;

    form.addEventListener("submit", e => {
      e.preventDefault();

      let valid = true;

      Object.entries(fieldConfig).forEach(([fieldId, config]) => {
        const input = document.getElementById(fieldId);
        const error = document.querySelector(`.field-error[data-for="${fieldId}"]`);
        if (!input || !error) return;

        let message = "";
        const value = input.value.trim();

        if (config.required && !value) {
          message = translations[savedLang]?.["form.error.required"] || "This field is required.";
        } else if (config.type === "email" && value) {
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailPattern.test(value)) {
            message =
              translations[savedLang]?.["form.error.email"] ||
              "Please enter a valid email address.";
          }
        }

        if (message) {
          valid = false;
          error.textContent = message;
          input.classList.add("input-error");
        } else {
          error.textContent = "";
          input.classList.remove("input-error");
        }
      });

      if (!valid) {
        success.textContent = "";
        return;
      }

      if (formId === "applyForm") {
        const formData = new FormData(form);

        fetch("https://formspree.io/f/mnjbekjd", {
          method: "POST",
          headers: { Accept: "application/json" },
          body: formData,
        })
          .then(response => {
            form.reset();
            if (response.ok) {
              success.textContent =
                translations[savedLang]?.["form.apply.success"] ||
                "Thank you. Your application has been received. Our team will contact you shortly.";
            } else {
              success.textContent =
                "There was a problem submitting your application. Please try again in a moment.";
            }

            setTimeout(() => {
              success.textContent = "";
            }, 7000);
          })
          .catch(() => {
            success.textContent =
              "There was a problem submitting your application. Please try again in a moment.";

            setTimeout(() => {
              success.textContent = "";
            }, 7000);
          });
      } else {
        form.reset();
        success.textContent =
          translations[savedLang]?.["form.contact.success"] ||
          "Thank you for reaching out. We will respond to your message as soon as possible.";

        setTimeout(() => {
          success.textContent = "";
        }, 7000);
      }
    });
  }

  setupForm("applyForm", "applySuccess", {
    fullName: { required: true },
    email: { required: true, type: "email" },
    phone: { required: true },
    countryResidence: { required: true },
    desiredCountry: { required: true },
    courseInterest: { required: true },
  });

  setupForm("contactForm", "contactSuccess", {
    contactName: { required: true },
    contactEmail: { required: true, type: "email" },
    contactMessage: { required: true },
  });
});

