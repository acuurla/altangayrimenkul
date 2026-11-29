import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const html = document.documentElement;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function splitWords(el: HTMLElement) {
	const text = el.textContent ?? '';
	el.setAttribute('aria-label', text);
	el.textContent = '';
	text.split(/\s+/).filter(Boolean).forEach((word, i, arr) => {
		const w = document.createElement('span');
		w.className = 'w';
		w.setAttribute('aria-hidden', 'true');
		const inner = document.createElement('span');
		inner.className = 'w-in';
		inner.textContent = word;
		w.appendChild(inner);
		el.appendChild(w);
		if (i < arr.length - 1) el.appendChild(document.createTextNode(' '));
	});
	return Array.from(el.querySelectorAll<HTMLElement>('.w-in'));
}

function initStatic() {
	// SSS akordeonu animasyondan bağımsız çalışır
	document.querySelectorAll<HTMLButtonElement>('.q').forEach((b) =>
		b.addEventListener('click', () => b.setAttribute('aria-expanded', String(b.getAttribute('aria-expanded') !== 'true')))
	);
	const clock = document.getElementById('clock');
	if (clock) {
		const tick = () =>
			(clock.textContent = new Date().toLocaleString('tr-TR', { timeZone: 'Europe/Istanbul', hour: '2-digit', minute: '2-digit', day: '2-digit', month: 'short' }) + ' İstanbul');
		tick();
		setInterval(tick, 30000);
	}
}

function initMotion() {
	// Yumuşak kaydırma
	const lenis = new Lenis({ lerp: 0.09 });
	lenis.on('scroll', ScrollTrigger.update);
	gsap.ticker.add((t) => lenis.raf(t * 1000));
	gsap.ticker.lagSmoothing(0);
	let vel = 0;
	lenis.on('scroll', (e: { velocity: number }) => (vel = e.velocity));
	document.addEventListener('menu-toggle', ((e: CustomEvent) => (e.detail?.open ? lenis.stop() : lenis.start())) as EventListener);

	// Açılış: perde (3.0–3.8 sn videoda)
	const pl = document.querySelector('.preloader');
	const word = document.querySelector('.pl-word');
	const lines = document.querySelectorAll('.vlines i');
	const hin = gsap.utils.toArray<HTMLElement>('[data-hero-in]');
	const photo = document.querySelector('[data-hero-photo]');
	lenis.stop();

	const tl = gsap.timeline({ defaults: { ease: 'power4.inOut' }, onComplete: () => lenis.start() });
	tl.fromTo(word, { opacity: 0, filter: 'blur(28px)', y: 30 }, { opacity: 1, filter: 'blur(0px)', y: 0, duration: 0.9, ease: 'power3.out' })
		.to({}, { duration: 0.35 })
		.to(pl, { yPercent: -100, duration: 0.95 })
		.to(lines, { scaleY: 1, duration: 1.1, stagger: 0.1, ease: 'power3.out' }, '-=0.6')
		.fromTo(photo, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.2, ease: 'power4.out' }, '-=0.9')
		.fromTo(hin, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.07, ease: 'power3.out' }, '-=0.9');

	// Büyük cümleler: kelime kelime bulanıktan netleşir
	document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
		const words = splitWords(el);
		const dark = !!el.closest('.dark');
		gsap.fromTo(
			words,
			{ yPercent: 100, opacity: 0.1, filter: 'blur(10px)' },
			{
				yPercent: 0, opacity: 1, filter: 'blur(0px)', ease: 'power3.out', stagger: 0.06, duration: 0.9,
				scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' }
			}
		);
		void dark;
	});

	// Sayaçlar
	document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
		const end = Number(el.dataset.count);
		const o = { v: 0 };
		gsap.to(o, {
			v: end, duration: 1.8, ease: 'power2.out', snap: { v: 1 },
			onUpdate: () => (el.textContent = String(o.v)),
			scrollTrigger: { trigger: el, start: 'top 90%' }
		});
		el.textContent = '0';
	});

	// Yükselen metinler
	gsap.utils.toArray<HTMLElement>('[data-rise]').forEach((el) =>
		gsap.fromTo(el, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%' } })
	);

	// Görseller ince çizgiden tam boya açılır
	gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) =>
		gsap.fromTo(el, { clipPath: 'inset(48% 0 48% 0)' }, { clipPath: 'inset(0% 0 0% 0)', duration: 1.3, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 85%' } })
	);

	// Parallax (farklı hızlar)
	gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((img, i) =>
		gsap.fromTo(img, { yPercent: -7 }, { yPercent: 7 * (1 + (i % 2) * 0.6), ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } })
	);
	gsap.utils.toArray<HTMLElement>('.work').forEach((el, i) =>
		gsap.fromTo(el, { y: 60 * (1 + (i % 2)) }, { y: 0, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 55%', scrub: true } })
	);

	// Yatay kayan yazı (kaydırma hızına tepki verir)
	const track = document.querySelector<HTMLElement>('.track');
	if (track) {
		let x = 0;
		gsap.ticker.add(() => {
			x -= 1.2 + Math.abs(vel) * 0.6;
			const half = track.scrollWidth / 2;
			if (-x >= half) x += half;
			track.style.transform = `translate3d(${x}px,0,0)`;
		});
	}

	// Hizmetler: sağdaki sabit görsel yukarıdan silinerek değişir
	const imgs = gsap.utils.toArray<HTMLElement>('[data-svc-img]');
	const svcs = gsap.utils.toArray<HTMLElement>('[data-svc]');
	let current = 0;
	svcs.forEach((s, i) =>
		ScrollTrigger.create({
			trigger: s, start: 'top 55%', end: 'bottom 55%',
			onToggle: (self) => {
				if (!self.isActive || i === current) return;
				imgs[i].style.zIndex = String(10 + i + Math.random());
				gsap.fromTo(imgs[i], { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.9, ease: 'power4.inOut' });
				current = i;
			}
		})
	);

	window.addEventListener('load', () => ScrollTrigger.refresh());
	(window as unknown as { __motionReady: boolean }).__motionReady = true;
}

initStatic();
if (html.dataset.motion === 'on' && !reduced) {
	try {
		initMotion();
	} catch (e) {
		console.error(e);
		html.classList.remove('js');
	}
}
