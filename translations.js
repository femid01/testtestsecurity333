// Translations object
const translations = {
    en: {
        nav: {
            home: "Home",
            about: "About",
            services: "Services",
            portfolio: "Portfolio",
            contact: "Contact"
        },
        hero: {
            title: "Enterprise Cybersecurity Solutions",
            subtitle: "Protect your business from sophisticated cyber threats with our comprehensive security services and 24/7 monitoring.",
            consultBtn: "Get Started",
            servicesBtn: "Explore Services"
        },
        stats: {
            clients: "Clients Protected",
            protection: "Threat Prevention",
            monitoring: "Security Monitoring"
        },
        about: {
            title: "About Us",
            subtitle: "Leading provider of enterprise cybersecurity solutions since 2015",
            motto: "We protect what matters most",
            description: "CyberGuard Security delivers comprehensive cybersecurity solutions to enterprises worldwide. Our team of experts combines cutting-edge technology with proven methodologies to ensure your digital assets remain secure.",
            features: {
                advanced: "Advanced Protection",
                advancedDesc: "Multi-layered security approach",
                monitoring: "24/7 Monitoring",
                monitoringDesc: "Round-the-clock threat detection",
                certified: "Certified Experts",
                certifiedDesc: "Industry-certified professionals",
                proactive: "Proactive Defense",
                proactiveDesc: "Prevent threats before they happen"
            },
            certificates: {
                iso: "Information security management",
                award: "Best Security Provider 2024",
                international: "International Cybersecurity Awards"
            }
        },
        services: {
            title: "Our Services",
            subtitle: "Comprehensive security solutions tailored to your needs",
            readMore: "Learn more",
            pentest: {
                title: "Penetration Testing",
                desc: "Identify vulnerabilities before attackers do with comprehensive security assessments.",
                features: {
                    network: "Network penetration testing",
                    web: "Web application testing",
                    social: "Social engineering simulations"
                }
            },
            network: {
                title: "Network Security",
                desc: "Protect your infrastructure with next-generation firewalls and intrusion prevention.",
                features: {
                    firewall: "Firewall configuration",
                    ips: "IDS/IPS implementation",
                    segmentation: "Network segmentation"
                }
            },
            cloud: {
                title: "Cloud Security",
                desc: "Secure your cloud infrastructure across AWS, Azure, and Google Cloud Platform.",
                features: {
                    cspm: "Cloud security posture management",
                    container: "Container security",
                    devsecops: "DevSecOps integration"
                }
            },
            incident: {
                title: "Incident Response",
                desc: "Rapid response and recovery when security breaches occur.",
                features: {
                    hotline: "24/7 incident hotline",
                    forensics: "Digital forensics",
                    recovery: "Recovery and remediation"
                }
            }
        },
        portfolio: {
            title: "Success Stories",
            subtitle: "Trusted by leading organizations worldwide",
            filters: {
                all: "All Projects",
                financial: "Financial",
                healthcare: "Healthcare",
                tech: "Technology"
            },
            items: {
                bank: {
                    title: "Global Investment Bank",
                    category: "Complete security infrastructure overhaul"
                },
                healthcare: {
                    title: "Regional Healthcare Network",
                    category: "HIPAA compliance implementation"
                },
                saas: {
                    title: "SaaS Platform",
                    category: "Cloud security architecture design"
                },
                fintech: {
                    title: "Fintech Startup",
                    category: "PCI DSS compliance and security audit"
                }
            }
        },
        team: {
            title: "Leadership Team",
            subtitle: "Industry experts with decades of combined experience",
            members: {
                ceo: "Chief Executive Officer",
                ceoExp: "20+ years in cybersecurity",
                cto: "Chief Technology Officer",
                ctoExp: "15+ years in security architecture",
                ciso: "Chief Information Security Officer",
                cisoExp: "18+ years in information security"
            }
        },
        contact: {
            title: "Contact Us",
            subtitle: "Get in touch with our security experts",
            info: {
                title: "Let's talk about your security needs",
                phone: "Phone",
                email: "Email",
                office: "Office",
                address: "123 Security Ave, Suite 100<br>San Francisco, CA 94105"
            },
            security: "Your information is encrypted and secure",
            form: {
                name: "Full Name",
                email: "Email Address",
                phone: "Phone Number",
                message: "How can we help you?",
                captcha: "Answer",
                selectService: "Select a service",
                submit: "Send Message",
                services: {
                    pentest: "Penetration Testing",
                    network: "Network Security",
                    cloud: "Cloud Security",
                    incident: "Incident Response"
                }
            }
        },
        footer: {
            tagline: "Enterprise-grade cybersecurity solutions for modern businesses.",
            company: "Company",
            leadership: "Leadership",
            careers: "Careers",
            news: "News",
            services: "Services",
            subscribe: "Subscribe",
            subscribeText: "Get the latest security updates",
            emailPlaceholder: "Email address",
            rights: "All rights reserved.",
            privacy: "Privacy Policy",
            terms: "Terms of Service"
        }
    },
    ar: {
        nav: {
            home: "الرئيسية",
            about: "من نحن",
            services: "الخدمات",
            portfolio: "أعمالنا",
            contact: "اتصل بنا"
        },
        hero: {
            title: "حلول الأمن السيبراني للمؤسسات",
            subtitle: "احمِ عملك من التهديدات السيبرانية المتطورة من خلال خدماتنا الأمنية الشاملة والمراقبة على مدار الساعة.",
            consultBtn: "ابدأ الآن",
            servicesBtn: "استكشف الخدمات"
        },
        stats: {
            clients: "عميل محمي",
            protection: "منع التهديدات",
            monitoring: "مراقبة أمنية"
        },
        about: {
            title: "من نحن",
            subtitle: "مزود رائد لحلول الأمن السيبراني للمؤسسات منذ 2015",
            motto: "نحن نحمي ما هو أكثر أهمية",
            description: "تقدم CyberGuard Security حلولاً شاملة للأمن السيبراني للمؤسسات في جميع أنحاء العالم. يجمع فريق الخبراء لدينا بين التكنولوجيا المتطورة والمنهجيات المثبتة لضمان بقاء أصولك الرقمية آمنة.",
            features: {
                advanced: "حماية متقدمة",
                advancedDesc: "نهج أمني متعدد الطبقات",
                monitoring: "مراقبة 24/7",
                monitoringDesc: "كشف التهديدات على مدار الساعة",
                certified: "خبراء معتمدون",
                certifiedDesc: "محترفون معتمدون في المجال",
                proactive: "دفاع استباقي",
                proactiveDesc: "منع التهديدات قبل حدوثها"
            },
            certificates: {
                iso: "إدارة أمن المعلومات",
                award: "أفضل مزود أمني 2024",
                international: "جوائز الأمن السيبراني الدولية"
            }
        },
        services: {
            title: "خدماتنا",
            subtitle: "حلول أمنية شاملة مصممة خصيصاً لاحتياجاتك",
            readMore: "اقرأ المزيد",
            pentest: {
                title: "اختبار الاختراق",
                desc: "تحديد الثغرات قبل أن يكتشفها المهاجمون من خلال تقييمات أمنية شاملة.",
                features: {
                    network: "اختبار اختراق الشبكة",
                    web: "اختبار تطبيقات الويب",
                    social: "محاكاة الهندسة الاجتماعية"
                }
            },
            network: {
                title: "أمن الشبكات",
                desc: "احمِ بنيتك التحتية بجدران حماية من الجيل التالي ومنع الاختراق.",
                features: {
                    firewall: "تكوين جدار الحماية",
                    ips: "تنفيذ IDS/IPS",
                    segmentation: "تجزئة الشبكة"
                }
            },
            cloud: {
                title: "أمن السحابة",
                desc: "قم بتأمين البنية التحتية السحابية عبر AWS و Azure و Google Cloud Platform.",
                features: {
                    cspm: "إدارة وضع الأمن السحابي",
                    container: "أمن الحاويات",
                    devsecops: "تكامل DevSecOps"
                }
            },
            incident: {
                title: "الاستجابة للحوادث",
                desc: "استجابة سريعة واستعادة عند حدوث خروقات أمنية.",
                features: {
                    hotline: "خط ساخن للحوادث 24/7",
                    forensics: "الأدلة الرقمية",
                    recovery: "الاستعادة والمعالجة"
                }
            }
        },
        portfolio: {
            title: "قصص النجاح",
            subtitle: "موثوق به من قبل المنظمات الرائدة عالمياً",
            filters: {
                all: "جميع المشاريع",
                financial: "المالية",
                healthcare: "الرعاية الصحية",
                tech: "التكنولوجيا"
            },
            items: {
                bank: {
                    title: "بنك استثماري عالمي",
                    category: "إصلاح شامل للبنية التحتية الأمنية"
                },
                healthcare: {
                    title: "شبكة رعاية صحية إقليمية",
                    category: "تنفيذ الامتثال HIPAA"
                },
                saas: {
                    title: "منصة SaaS",
                    category: "تصميم بنية أمن السحابة"
                },
                fintech: {
                    title: "شركة ناشئة في التكنولوجيا المالية",
                    category: "الامتثال PCI DSS وتدقيق أمني"
                }
            }
        },
        team: {
            title: "فريق القيادة",
            subtitle: "خبراء في المجال بعقود من الخبرة المشتركة",
            members: {
                ceo: "الرئيس التنفيذي",
                ceoExp: "20+ سنة في الأمن السيبراني",
                cto: "مدير التكنولوجيا",
                ctoExp: "15+ سنة في هندسة الأمن",
                ciso: "مدير أمن المعلومات",
                cisoExp: "18+ سنة في أمن المعلومات"
            }
        },
        contact: {
            title: "اتصل بنا",
            subtitle: "تواصل مع خبرائنا في الأمن",
            info: {
                title: "لنتحدث عن احتياجاتك الأمنية",
                phone: "الهاتف",
                email: "البريد الإلكتروني",
                office: "المكتب",
                address: "123 شارع الأمن، جناح 100<br>سان فرانسيسكو، كاليفورنيا 94105"
            },
            security: "معلوماتك مشفرة وآمنة",
            form: {
                name: "الاسم الكامل",
                email: "البريد الإلكتروني",
                phone: "رقم الهاتف",
                message: "كيف يمكننا مساعدتك؟",
                captcha: "الإجابة",
                selectService: "اختر خدمة",
                submit: "إرسال الرسالة",
                services: {
                    pentest: "اختبار الاختراق",
                    network: "أمن الشبكات",
                    cloud: "أمن السحابة",
                    incident: "الاستجابة للحوادث"
                }
            }
        },
        footer: {
            tagline: "حلول أمن سيبراني للمؤسسات للأعمال الحديثة.",
            company: "الشركة",
            leadership: "القيادة",
            careers: "وظائف",
            news: "أخبار",
            services: "الخدمات",
            subscribe: "اشترك",
            subscribeText: "احصل على آخر تحديثات الأمن",
            emailPlaceholder: "البريد الإلكتروني",
            rights: "جميع الحقوق محفوظة.",
            privacy: "سياسة الخصوصية",
            terms: "شروط الخدمة"
        }
    },
    pt: {
        nav: {
            home: "Início",
            about: "Sobre",
            services: "Serviços",
            portfolio: "Portfólio",
            contact: "Contato"
        },
        hero: {
            title: "Soluções de Cibersegurança Empresarial",
            subtitle: "Proteja seu negócio contra ameaças cibernéticas sofisticadas com nossos serviços abrangentes de segurança e monitoramento 24/7.",
            consultBtn: "Começar",
            servicesBtn: "Explorar Serviços"
        },
        stats: {
            clients: "Clientes Protegidos",
            protection: "Prevenção de Ameaças",
            monitoring: "Monitoramento de Segurança"
        },
        about: {
            title: "Sobre Nós",
            subtitle: "Provedor líder de soluções de cibersegurança empresarial desde 2015",
            motto: "Protegemos o que mais importa",
            description: "A CyberGuard Security oferece soluções abrangentes de cibersegurança para empresas em todo o mundo. Nossa equipe de especialistas combina tecnologia de ponta com metodologias comprovadas para garantir que seus ativos digitais permaneçam seguros.",
            features: {
                advanced: "Proteção Avançada",
                advancedDesc: "Abordagem de segurança em múltiplas camadas",
                monitoring: "Monitoramento 24/7",
                monitoringDesc: "Detecção de ameaças 24 horas",
                certified: "Especialistas Certificados",
                certifiedDesc: "Profissionais certificados pelo setor",
                proactive: "Defesa Proativa",
                proactiveDesc: "Previna ameaças antes que aconteçam"
            },
            certificates: {
                iso: "Gestão de segurança da informação",
                award: "Melhor Provedor de Segurança 2024",
                international: "Prêmios Internacionais de Cibersegurança"
            }
        },
        services: {
            title: "Nossos Serviços",
            subtitle: "Soluções de segurança abrangentes adaptadas às suas necessidades",
            readMore: "Saiba mais",
            pentest: {
                title: "Teste de Penetração",
                desc: "Identifique vulnerabilidades antes dos invasores com avaliações de segurança abrangentes.",
                features: {
                    network: "Teste de penetração de rede",
                    web: "Teste de aplicações web",
                    social: "Simulações de engenharia social"
                }
            },
            network: {
                title: "Segurança de Rede",
                desc: "Proteja sua infraestrutura com firewalls de próxima geração e prevenção de intrusões.",
                features: {
                    firewall: "Configuração de firewall",
                    ips: "Implementação de IDS/IPS",
                    segmentation: "Segmentação de rede"
                }
            },
            cloud: {
                title: "Segurança na Nuvem",
                desc: "Proteja sua infraestrutura em nuvem na AWS, Azure e Google Cloud Platform.",
                features: {
                    cspm: "Gerenciamento de postura de segurança na nuvem",
                    container: "Segurança de contêineres",
                    devsecops: "Integração DevSecOps"
                }
            },
            incident: {
                title: "Resposta a Incidentes",
                desc: "Resposta rápida e recuperação quando ocorrem violações de segurança.",
                features: {
                    hotline: "Linha direta de incidentes 24/7",
                    forensics: "Perícia digital",
                    recovery: "Recuperação e remediação"
                }
            }
        },
        portfolio: {
            title: "Histórias de Sucesso",
            subtitle: "Confiado por organizações líderes mundialmente",
            filters: {
                all: "Todos os Projetos",
                financial: "Financeiro",
                healthcare: "Saúde",
                tech: "Tecnologia"
            },
            items: {
                bank: {
                    title: "Banco de Investimento Global",
                    category: "Revisão completa da infraestrutura de segurança"
                },
                healthcare: {
                    title: "Rede Regional de Saúde",
                    category: "Implementação de conformidade HIPAA"
                },
                saas: {
                    title: "Plataforma SaaS",
                    category: "Design de arquitetura de segurança na nuvem"
                },
                fintech: {
                    title: "Startup Fintech",
                    category: "Conformidade PCI DSS e auditoria de segurança"
                }
            }
        },
        team: {
            title: "Equipe de Liderança",
            subtitle: "Especialistas do setor com décadas de experiência combinada",
            members: {
                ceo: "Diretor Executivo",
                ceoExp: "20+ anos em cibersegurança",
                cto: "Diretor de Tecnologia",
                ctoExp: "15+ anos em arquitetura de segurança",
                ciso: "Diretor de Segurança da Informação",
                cisoExp: "18+ anos em segurança da informação"
            }
        },
        contact: {
            title: "Contate-nos",
            subtitle: "Entre em contato com nossos especialistas em segurança",
            info: {
                title: "Vamos falar sobre suas necessidades de segurança",
                phone: "Telefone",
                email: "Email",
                office: "Escritório",
                address: "123 Security Ave, Suite 100<br>São Francisco, CA 94105"
            },
            security: "Suas informações estão criptografadas e seguras",
            form: {
                name: "Nome Completo",
                email: "Endereço de Email",
                phone: "Número de Telefone",
                message: "Como podemos ajudar?",
                captcha: "Resposta",
                selectService: "Selecione um serviço",
                submit: "Enviar Mensagem",
                services: {
                    pentest: "Teste de Penetração",
                    network: "Segurança de Rede",
                    cloud: "Segurança na Nuvem",
                    incident: "Resposta a Incidentes"
                }
            }
        },
        footer: {
            tagline: "Soluções de cibersegurança de nível empresarial para negócios modernos.",
            company: "Empresa",
            leadership: "Liderança",
            careers: "Carreiras",
            news: "Notícias",
            services: "Serviços",
            subscribe: "Inscrever-se",
            subscribeText: "Receba as últimas atualizações de segurança",
            emailPlaceholder: "Endereço de email",
            rights: "Todos os direitos reservados.",
            privacy: "Política de Privacidade",
            terms: "Termos de Serviço"
        }
    },
    it: {
        nav: {
            home: "Home",
            about: "Chi Siamo",
            services: "Servizi",
            portfolio: "Portfolio",
            contact: "Contatti"
        },
        hero: {
            title: "Soluzioni di Cybersecurity Aziendale",
            subtitle: "Proteggi la tua azienda dalle sofisticate minacce informatiche con i nostri servizi di sicurezza completi e monitoraggio 24/7.",
            consultBtn: "Inizia",
            servicesBtn: "Esplora Servizi"
        },
        stats: {
            clients: "Clienti Protetti",
            protection: "Prevenzione Minacce",
            monitoring: "Monitoraggio Sicurezza"
        },
        about: {
            title: "Chi Siamo",
            subtitle: "Fornitore leader di soluzioni di cybersecurity aziendale dal 2015",
            motto: "Proteggiamo ciò che conta di più",
            description: "CyberGuard Security offre soluzioni complete di cybersecurity alle aziende di tutto il mondo. Il nostro team di esperti combina tecnologia all'avanguardia con metodologie comprovate per garantire che i tuoi asset digitali rimangano sicuri.",
            features: {
                advanced: "Protezione Avanzata",
                advancedDesc: "Approccio di sicurezza multilivello",
                monitoring: "Monitoraggio 24/7",
                monitoringDesc: "Rilevamento minacce 24 ore su 24",
                certified: "Esperti Certificati",
                certifiedDesc: "Professionisti certificati del settore",
                proactive: "Difesa Proattiva",
                proactiveDesc: "Previeni le minacce prima che accadano"
            },
            certificates: {
                iso: "Gestione della sicurezza delle informazioni",
                award: "Miglior Fornitore di Sicurezza 2024",
                international: "Premi Internazionali di Cybersecurity"
            }
        },
        services: {
            title: "I Nostri Servizi",
            subtitle: "Soluzioni di sicurezza complete su misura per le tue esigenze",
            readMore: "Scopri di più",
            pentest: {
                title: "Penetration Testing",
                desc: "Identifica le vulnerabilità prima degli aggressori con valutazioni di sicurezza complete.",
                features: {
                    network: "Test di penetrazione della rete",
                    web: "Test di applicazioni web",
                    social: "Simulazioni di ingegneria sociale"
                }
            },
            network: {
                title: "Sicurezza di Rete",
                desc: "Proteggi la tua infrastruttura con firewall di nuova generazione e prevenzione delle intrusioni.",
                features: {
                    firewall: "Configurazione firewall",
                    ips: "Implementazione IDS/IPS",
                    segmentation: "Segmentazione della rete"
                }
            },
            cloud: {
                title: "Sicurezza Cloud",
                desc: "Proteggi la tua infrastruttura cloud su AWS, Azure e Google Cloud Platform.",
                features: {
                    cspm: "Gestione della postura di sicurezza cloud",
                    container: "Sicurezza dei container",
                    devsecops: "Integrazione DevSecOps"
                }
            },
            incident: {
                title: "Risposta agli Incidenti",
                desc: "Risposta rapida e recupero quando si verificano violazioni della sicurezza.",
                features: {
                    hotline: "Linea diretta incidenti 24/7",
                    forensics: "Analisi forense digitale",
                    recovery: "Recupero e bonifica"
                }
            }
        },
        portfolio: {
            title: "Storie di Successo",
            subtitle: "Fiducia di organizzazioni leader in tutto il mondo",
            filters: {
                all: "Tutti i Progetti",
                financial: "Finanziario",
                healthcare: "Sanità",
                tech: "Tecnologia"
            },
            items: {
                bank: {
                    title: "Banca d'Investimento Globale",
                    category: "Revisione completa dell'infrastruttura di sicurezza"
                },
                healthcare: {
                    title: "Rete Sanitaria Regionale",
                    category: "Implementazione conformità HIPAA"
                },
                saas: {
                    title: "Piattaforma SaaS",
                    category: "Progettazione architettura sicurezza cloud"
                },
                fintech: {
                    title: "Startup Fintech",
                    category: "Conformità PCI DSS e audit di sicurezza"
                }
            }
        },
        team: {
            title: "Team di Leadership",
            subtitle: "Esperti del settore con decenni di esperienza combinata",
            members: {
                ceo: "Amministratore Delegato",
                ceoExp: "20+ anni in cybersecurity",
                cto: "Direttore Tecnologico",
                ctoExp: "15+ anni in architettura di sicurezza",
                ciso: "Direttore Sicurezza Informazioni",
                cisoExp: "18+ anni in sicurezza delle informazioni"
            }
        },
        contact: {
            title: "Contattaci",
            subtitle: "Mettiti in contatto con i nostri esperti di sicurezza",
            info: {
                title: "Parliamo delle tue esigenze di sicurezza",
                phone: "Telefono",
                email: "Email",
                office: "Ufficio",
                address: "123 Security Ave, Suite 100<br>San Francisco, CA 94105"
            },
            security: "Le tue informazioni sono crittografate e sicure",
            form: {
                name: "Nome Completo",
                email: "Indirizzo Email",
                phone: "Numero di Telefono",
                message: "Come possiamo aiutarti?",
                captcha: "Risposta",
                selectService: "Seleziona un servizio",
                submit: "Invia Messaggio",
                services: {
                    pentest: "Penetration Testing",
                    network: "Sicurezza di Rete",
                    cloud: "Sicurezza Cloud",
                    incident: "Risposta agli Incidenti"
                }
            }
        },
        footer: {
            tagline: "Soluzioni di cybersecurity di livello aziendale per le imprese moderne.",
            company: "Azienda",
            leadership: "Leadership",
            careers: "Carriere",
            news: "Notizie",
            services: "Servizi",
            subscribe: "Iscriviti",
            subscribeText: "Ricevi gli ultimi aggiornamenti sulla sicurezza",
            emailPlaceholder: "Indirizzo email",
            rights: "Tutti i diritti riservati.",
            privacy: "Informativa sulla Privacy",
            terms: "Termini di Servizio"
        }
    },
    es: {
        nav: {
            home: "Inicio",
            about: "Nosotros",
            services: "Servicios",
            portfolio: "Portafolio",
            contact: "Contacto"
        },
        hero: {
            title: "Soluciones de Ciberseguridad Empresarial",
            subtitle: "Protege tu negocio de las sofisticadas amenazas cibernéticas con nuestros servicios integrales de seguridad y monitoreo 24/7.",
            consultBtn: "Comenzar",
            servicesBtn: "Explorar Servicios"
        },
        stats: {
            clients: "Clientes Protegidos",
            protection: "Prevención de Amenazas",
            monitoring: "Monitoreo de Seguridad"
        },
        about: {
            title: "Sobre Nosotros",
            subtitle: "Proveedor líder de soluciones de ciberseguridad empresarial desde 2015",
            motto: "Protegemos lo que más importa",
            description: "CyberGuard Security ofrece soluciones integrales de ciberseguridad a empresas de todo el mundo. Nuestro equipo de expertos combina tecnología de vanguardia con metodologías probadas para garantizar que tus activos digitales permanezcan seguros.",
            features: {
                advanced: "Protección Avanzada",
                advancedDesc: "Enfoque de seguridad de múltiples capas",
                monitoring: "Monitoreo 24/7",
                monitoringDesc: "Detección de amenazas las 24 horas",
                certified: "Expertos Certificados",
                certifiedDesc: "Profesionales certificados por la industria",
                proactive: "Defensa Proactiva",
                proactiveDesc: "Prevén amenazas antes de que ocurran"
            },
            certificates: {
                iso: "Gestión de seguridad de la información",
                award: "Mejor Proveedor de Seguridad 2024",
                international: "Premios Internacionales de Ciberseguridad"
            }
        },
        services: {
            title: "Nuestros Servicios",
            subtitle: "Soluciones de seguridad integrales adaptadas a tus necesidades",
            readMore: "Saber más",
            pentest: {
                title: "Pruebas de Penetración",
                desc: "Identifica vulnerabilidades antes que los atacantes con evaluaciones de seguridad integrales.",
                features: {
                    network: "Pruebas de penetración de red",
                    web: "Pruebas de aplicaciones web",
                    social: "Simulaciones de ingeniería social"
                }
            },
            network: {
                title: "Seguridad de Red",
                desc: "Protege tu infraestructura con firewalls de nueva generación y prevención de intrusiones.",
                features: {
                    firewall: "Configuración de firewall",
                    ips: "Implementación de IDS/IPS",
                    segmentation: "Segmentación de red"
                }
            },
            cloud: {
                title: "Seguridad en la Nube",
                desc: "Asegura tu infraestructura en la nube en AWS, Azure y Google Cloud Platform.",
                features: {
                    cspm: "Gestión de postura de seguridad en la nube",
                    container: "Seguridad de contenedores",
                    devsecops: "Integración DevSecOps"
                }
            },
            incident: {
                title: "Respuesta a Incidentes",
                desc: "Respuesta rápida y recuperación cuando ocurren violaciones de seguridad.",
                features: {
                    hotline: "Línea directa de incidentes 24/7",
                    forensics: "Análisis forense digital",
                    recovery: "Recuperación y remediación"
                }
            }
        },
        portfolio: {
            title: "Historias de Éxito",
            subtitle: "Confiado por organizaciones líderes en todo el mundo",
            filters: {
                all: "Todos los Proyectos",
                financial: "Financiero",
                healthcare: "Salud",
                tech: "Tecnología"
            },
            items: {
                bank: {
                    title: "Banco de Inversión Global",
                    category: "Revisión completa de infraestructura de seguridad"
                },
                healthcare: {
                    title: "Red Regional de Salud",
                    category: "Implementación de cumplimiento HIPAA"
                },
                saas: {
                    title: "Plataforma SaaS",
                    category: "Diseño de arquitectura de seguridad en la nube"
                },
                fintech: {
                    title: "Startup Fintech",
                    category: "Cumplimiento PCI DSS y auditoría de seguridad"
                }
            }
        },
        team: {
            title: "Equipo de Liderazgo",
            subtitle: "Expertos de la industria con décadas de experiencia combinada",
            members: {
                ceo: "Director Ejecutivo",
                ceoExp: "20+ años en ciberseguridad",
                cto: "Director de Tecnología",
                ctoExp: "15+ años en arquitectura de seguridad",
                ciso: "Director de Seguridad de la Información",
                cisoExp: "18+ años en seguridad de la información"
            }
        },
        contact: {
            title: "Contáctanos",
            subtitle: "Ponte en contacto con nuestros expertos en seguridad",
            info: {
                title: "Hablemos de tus necesidades de seguridad",
                phone: "Teléfono",
                email: "Email",
                office: "Oficina",
                address: "123 Security Ave, Suite 100<br>San Francisco, CA 94105"
            },
            security: "Tu información está encriptada y segura",
            form: {
                name: "Nombre Completo",
                email: "Dirección de Email",
                phone: "Número de Teléfono",
                message: "¿Cómo podemos ayudarte?",
                captcha: "Respuesta",
                selectService: "Selecciona un servicio",
                submit: "Enviar Mensaje",
                services: {
                    pentest: "Pruebas de Penetración",
                    network: "Seguridad de Red",
                    cloud: "Seguridad en la Nube",
                    incident: "Respuesta a Incidentes"
                }
            }
        },
        footer: {
            tagline: "Soluciones de ciberseguridad de nivel empresarial para negocios modernos.",
            company: "Empresa",
            leadership: "Liderazgo",
            careers: "Carreras",
            news: "Noticias",
            services: "Servicios",
            subscribe: "Suscribirse",
            subscribeText: "Recibe las últimas actualizaciones de seguridad",
            emailPlaceholder: "Dirección de email",
            rights: "Todos los derechos reservados.",
            privacy: "Política de Privacidad",
            terms: "Términos de Servicio"
        }
    }
};