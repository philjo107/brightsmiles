document.addEventListener('DOMContentLoaded', () => {

    lucide.createIcons();


    const services = [
        { icon: 'sparkles', title: 'Teeth Cleaning', desc: 'Professional scaling and polishing to prevent gum disease and maintain freshness.' },
        { icon: 'sun', title: 'Teeth Whitening', desc: 'Advanced laser whitening for a smile up to 8 shades brighter in one visit.' },
        { icon: 'shield-plus', title: 'Dental Implants', desc: 'Permanent, natural-looking solutions for missing teeth using titanium technology.' },
        { icon: 'smile', title: 'Braces & Orthodontics', desc: 'Straighten your smile with traditional braces or discreet clear aligners.' },
        { icon: 'activity', title: 'Root Canal Treatment', desc: 'Pain-free endodontic therapy to save your natural teeth from infection.' },
        { icon: 'user-check', title: 'Cosmetic Dentistry', desc: 'Veneers, bonding, and contouring for a perfectly aesthetic smile.' },
        { icon: 'stethoscope', title: 'Dental Checkups', desc: 'Comprehensive oral exams including oral cancer screening and digital imaging.' }
    ];

    const team = [
        {
            name: 'Dr. Sarah Johnson',
            role: 'Cosmetic Dentist',
            image: 'https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=800',
            bio: 'Specialist in aesthetic transformations with 12 years of experience in smile design.'
        },
        {
            name: 'Dr. Michael Chen',
            role: 'Orthodontist',
            image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800',
            bio: 'Expert in modern alignment techniques, focusing on both pediatric and adult orthodontics.'
        },
        {
            name: 'Dr. Emily Carter',
            role: 'General Dentist',
            image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=800',
            bio: 'Dedicated to preventative care and patient education, ensuring a lifetime of healthy habits.'
        }
    ];

    const testimonials = [
        {
            name: 'John D.',
            text: 'Fantastic experience! The staff is very friendly and the clinic is extremely clean. The digital check-in was seamless.',
            rating: 5
        },
        {
            name: 'Maria L.',
            text: 'Best dental clinic I have visited. Dr. Chen explained everything clearly and the procedure was completely painless.',
            rating: 5
        },
        {
            name: 'Robert P.',
            text: 'The technology here is incredible. I saw my 3D scans immediately. Highly recommend for dental implants.',
            rating: 5
        }
    ];


    const renderServices = () => {
        const container = document.getElementById('services-grid');
        services.forEach(service => {
            const card = document.createElement('div');
            card.className = 'service-card p-8 bg-[#F5F7FA] rounded-2xl border border-transparent hover:border-[#2F80ED]/20 hover:bg-white group';
            card.innerHTML = `
                <div class="w-14 h-14 rounded-xl bg-white flex items-center justify-center text-[#2F80ED] mb-6 shadow-sm group-hover:bg-[#2F80ED] group-hover:text-white transition-all">
                    <i data-lucide="${service.icon}"></i>
                </div>
                <h3 class="font-bold text-xl mb-3 text-slate-900">${service.title}</h3>
                <p class="text-slate-500 text-sm leading-relaxed">${service.desc}</p>
            `;
            container.appendChild(card);
        });
        lucide.createIcons();
    };

    const renderTeam = () => {
        const container = document.getElementById('team-grid');
        team.forEach(member => {
            const card = document.createElement('div');
            card.className = 'bg-white rounded-3xl overflow-hidden shadow-lg border border-slate-100 group';
            card.innerHTML = `
                <div class="aspect-[4/5] overflow-hidden">
                    <img src="${member.image}" alt="${member.name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                </div>
                <div class="p-8">
                    <span class="text-xs font-bold text-[#27AE60] uppercase tracking-widest">${member.role}</span>
                    <h3 class="font-bold text-2xl mt-1 mb-4">${member.name}</h3>
                    <p class="text-slate-500 text-sm mb-6 leading-relaxed">${member.bio}</p>
                    <a href="#contact" class="inline-flex items-center gap-2 text-sm font-bold text-[#2F80ED] hover:gap-3 transition-all">
                        Book Appointment <i data-lucide="arrow-right" class="w-4 h-4"></i>
                    </a>
                </div>
            `;
            container.appendChild(card);
        });
        lucide.createIcons();
    };

    const renderTestimonials = () => {
        const container = document.getElementById('testimonials-grid');
        testimonials.forEach(item => {
            const card = document.createElement('div');
            card.className = 'testimonial-card relative p-10 bg-white rounded-3xl shadow-xl border border-slate-50';
            card.innerHTML = `
                <div class="testimonial-content">
                    <div class="flex gap-1 text-yellow-400 mb-6">
                        ${Array(item.rating).fill('<i data-lucide="star" class="w-4 h-4 fill-current"></i>').join('')}
                    </div>
                    <p class="text-slate-700 italic mb-8 leading-relaxed">"${item.text}"</p>
                    <div class="flex items-center gap-4">
                        <div class="w-12 h-12 rounded-full bg-[#E8F8F5] flex items-center justify-center font-bold text-[#27AE60]">
                            ${item.name.charAt(0)}
                        </div>
                        <div>
                            <h4 class="font-bold text-slate-900">${item.name}</h4>
                            <p class="text-xs text-slate-400">Verified Patient</p>
                        </div>
                    </div>
                </div>
            `;
            container.appendChild(card);
        });
        lucide.createIcons();
    };


    renderServices();
    renderTeam();
    renderTestimonials();


    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".hero-content > *", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out"
    });

    gsap.from(".hero-image", {
        opacity: 0,
        x: 50,
        duration: 1,
        delay: 0.5,
        ease: "power2.out"
    });

    gsap.from(".service-card", {
        scrollTrigger: {
            trigger: "#services-grid",
            start: "top 80%"
        },
        opacity: 0,
        y: 40,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out"
    });


    const form = document.getElementById('appointment-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());
        

        const btn = form.querySelector('button');
        const originalText = btn.textContent;
        btn.textContent = "Processing...";
        btn.disabled = true;

        setTimeout(() => {
            alert(`Thank you, ${data.name}! Your appointment request for ${data.service} on ${data.date} has been received. We will call you at ${data.phone} shortly.`);
            btn.textContent = originalText;
            btn.disabled = false;
            form.reset();
        }, 1500);
    });


    window.addEventListener('scroll', () => {
        const nav = document.querySelector('nav');
        if (window.scrollY > 20) {
            nav.classList.add('shadow-lg');
        } else {
            nav.classList.remove('shadow-lg');
        }
    });
});
