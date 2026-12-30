import Image from "next/image";

const projects = [
	{
		number: "01",
		category: "KITCHENS & INTERIORS",
		title: "Warm wood, considered details",
		image: "/images/hero.jpg",
		alt: "Warm-toned fitted kitchen with custom cabinetry",
		className: "md:col-span-7",
	},
	{
		number: "02",
		category: "UPHOLSTERED BEDROOMS",
		title: "A softer place to land",
		image: "/images/showcase5.jpg",
		alt: "Upholstered bed with a tall, textured headboard",
		className: "md:col-span-5 md:mt-28",
	},
	{
		number: "03",
		category: "LIVING ROOM SEATING",
		title: "Comfort, made personal",
		image: "/images/showcase4.jpg",
		alt: "Soft, tailored sofa in a light-filled living room",
		className: "md:col-span-7 md:col-start-3",
	},
];

const services = [
	{
		number: "01",
		title: "Bespoke upholstery",
		description:
			"Thoughtful upholstery for beds, headboards and seating, shaped around your room and the way you use it.",
	},
	{
		number: "02",
		title: "Made-to-measure furniture",
		description:
			"Furniture designed to make the most of your space, with considered proportions and finishes.",
	},
	{
		number: "03",
		title: "Interior woodwork",
		description:
			"Fitted cabinetry and interior details that bring function, warmth and a sense of cohesion to a room.",
	},
];

export default function Home() {
	const structuredData = {
		"@context": "https://schema.org",
		"@type": "FurnitureStore",
		name: "Craftora",
		description:
			"Bespoke furniture, upholstery and interior woodwork made for your home.",
		email: "contact@craftora.com",
		sameAs: [
			"https://www.instagram.com/craftoraofficial5",
			"https://www.facebook.com/share/1JCyaMX5iC/",
			"https://www.tiktok.com/@craftora5",
		],
	};

	return (
		<div className="overflow-hidden bg-paper text-ink">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
			/>

			<a className="skip-link" href="#main-content">
				Skip to content
			</a>

			<header className="absolute inset-x-0 top-0 z-20 text-white">
				<nav
					aria-label="Main navigation"
					className="mx-auto flex max-w-7xl flex-wrap items-center justify-between px-5 pt-5 sm:px-8 lg:px-12 lg:pt-7"
				>
					<a
						href="#home"
						className="group flex items-center gap-3"
						aria-label="Craftora home"
					>
						<span className="grid size-10 place-items-center rounded-full border border-white/60 font-display text-xl italic transition-colors group-hover:bg-white/15">
							C
						</span>
						<span className="font-display text-xl tracking-[0.16em]">
							CRAFTORA
						</span>
					</a>
					<a
						href="#contact"
						className="rounded-full border border-white/70 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors hover:bg-white hover:text-ink sm:px-5 sm:text-xs"
					>
						Start a project <span aria-hidden="true">↗</span>
					</a>
					<ul className="order-3 mt-4 flex w-full items-center justify-center gap-8 border-t border-white/20 py-3 text-[10px] font-medium uppercase tracking-[0.18em] sm:order-none sm:mt-0 sm:w-auto sm:gap-7 sm:border-0 sm:py-0 sm:text-xs lg:gap-10">
						<li>
							<a className="nav-link" href="#about">
								Studio
							</a>
						</li>
						<li>
							<a className="nav-link" href="#services">
								Services
							</a>
						</li>
						<li>
							<a className="nav-link" href="#work">
								Selected work
							</a>
						</li>
					</ul>
				</nav>
			</header>

			<main id="main-content">
				<section
					id="home"
					aria-labelledby="hero-title"
					className="hero relative isolate flex min-h-[600px] items-start overflow-hidden sm:min-h-[620px] lg:min-h-[640px]"
				>
					<Image
						src="/images/hero.jpg"
						alt="Made-to-measure kitchen cabinetry in a warm, contemporary interior"
						fill
						preload
						sizes="100vw"
						className="-z-20 object-cover object-center"
					/>
					<div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#211a15]/85 via-[#211a15]/50 to-[#211a15]/10" />
					<div className="mx-auto w-full max-w-7xl px-5 pb-12 pt-36 text-white sm:px-8 sm:pb-16 sm:pt-36 lg:px-12 lg:pb-20 lg:pt-32">
						<p className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#f2d9bd] sm:text-xs">
							<span className="h-px w-9 bg-[#d7ad7d]" /> Furniture, upholstery &
							interiors
						</p>
						<h1
							id="hero-title"
							className="max-w-4xl font-display text-5xl leading-[1.04] tracking-[-0.045em] sm:text-6xl md:text-7xl lg:text-[88px]"
						>
							Make room for{" "}
							<em className="font-normal text-[#f2d9bd]">feeling.</em>
						</h1>
						<p className="mt-7 max-w-xl text-sm leading-7 text-white/85 sm:text-base sm:leading-8">
							Furniture and considered interiors, shaped around your space, your
							style and the way you live.
						</p>
						<div className="mt-9 flex flex-wrap items-center gap-4">
							<a
								href="#work"
								className="inline-flex min-h-12 items-center gap-6 rounded-full bg-[#f2e7d9] px-6 text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:bg-white"
							>
								Explore the work{" "}
								<span aria-hidden="true" className="text-base">
									↓
								</span>
							</a>
							<a
								href="#about"
								className="px-3 py-3 text-xs font-medium uppercase tracking-[0.14em] text-white/90 transition-colors hover:text-[#f2d9bd]"
							>
								Get to know us <span aria-hidden="true">↗</span>
							</a>
						</div>
					</div>
					<p className="absolute bottom-8 right-6 hidden text-[10px] uppercase tracking-[0.24em] text-white/70 [writing-mode:vertical-rl] lg:block">
						Made with intention
					</p>
				</section>

				<section
					id="about"
					className="scroll-mt-8 px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36"
				>
					<div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
						<div className="lg:col-span-5">
							<p className="eyebrow">
								<span /> A little about us
							</p>
							<h2 className="mt-6 font-display text-4xl leading-[1.12] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
								Good spaces begin with{" "}
								<em className="font-normal text-accent">good craft.</em>
							</h2>
						</div>
						<div className="lg:col-span-6 lg:col-start-7 lg:pb-1">
							<p className="text-base leading-8 text-ink/75 sm:text-lg sm:leading-9">
								Craftora brings furniture, upholstery and interior woodwork
								together in one thoughtful approach. From a comfortable bed to
								cabinetry made for a particular corner, each piece starts with
								the space it will call home.
							</p>
							<a
								href="#services"
								className="mt-7 inline-flex items-center gap-3 border-b border-accent/50 pb-2 text-xs font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:border-accent hover:text-accent"
							>
								What we make <span aria-hidden="true">↗</span>
							</a>
						</div>
					</div>
					<div className="mx-auto mt-16 max-w-7xl border-t border-ink/15 pt-8 sm:mt-20 sm:pt-10">
						<p className="font-display text-2xl leading-snug text-ink/80 sm:text-3xl">
							“Made for your home. Made to feel like yours.”
						</p>
					</div>
				</section>

				<section
					id="services"
					className="scroll-mt-8 bg-cream px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32"
				>
					<div className="mx-auto max-w-7xl">
						<div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
							<div>
								<p className="eyebrow">
									<span /> What we do
								</p>
								<h2 className="mt-5 max-w-2xl font-display text-4xl leading-tight tracking-[-0.035em] sm:text-5xl">
									Made around the details that matter.
								</h2>
							</div>
							<p className="max-w-sm text-sm leading-7 text-ink/65 sm:pb-1">
								A considered mix of comfort, practical thinking and personal
								style—brought together for your space.
							</p>
						</div>
						<div className="mt-12 grid border-t border-ink/15 sm:mt-16 md:grid-cols-3">
							{services.map((service) => (
								<article
									key={service.number}
									className="border-b border-ink/15 py-7 sm:py-9 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
								>
									<p className="text-[10px] font-semibold tracking-[0.18em] text-accent">
										{service.number}
									</p>
									<h3 className="mt-5 font-display text-2xl sm:text-3xl">
										{service.title}
									</h3>
									<p className="mt-4 max-w-sm text-sm leading-7 text-ink/65">
										{service.description}
									</p>
								</article>
							))}
						</div>
					</div>
				</section>

				<section
					id="work"
					className="scroll-mt-8 px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36"
				>
					<div className="mx-auto max-w-7xl">
						<div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
							<div>
								<p className="eyebrow">
									<span /> A selection of our work
								</p>
								<h2 className="mt-5 font-display text-4xl tracking-[-0.035em] sm:text-5xl lg:text-6xl">
									Made to belong.
								</h2>
							</div>
							<p className="max-w-sm text-sm leading-7 text-ink/65 sm:pb-1">
								A few glimpses of the spaces and pieces we have helped bring to
								life.
							</p>
						</div>

						<div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-12 md:gap-y-20 lg:mt-16">
							{projects.map((project) => (
								<article
									key={project.number}
									className={`group ${project.className}`}
								>
									<div className="relative aspect-[4/3] overflow-hidden bg-cream sm:aspect-[1.35/1]">
										<Image
											src={project.image}
											alt={project.alt}
											fill
											sizes="(max-width: 768px) 100vw, (max-width: 1280px) 60vw, 760px"
											className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
										/>
									</div>
									<div className="mt-5 flex items-start justify-between gap-4">
										<div>
											<p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-accent sm:text-[10px]">
												{project.category}
											</p>
											<h3 className="mt-2 font-display text-2xl sm:text-3xl">
												{project.title}
											</h3>
										</div>
										<span
											aria-hidden="true"
											className="pt-1 text-lg text-ink/50 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
										>
											↗
										</span>
									</div>
								</article>
							))}
						</div>
					</div>
				</section>

				<section className="bg-[#28221d] px-5 py-20 text-paper sm:px-8 sm:py-28 lg:px-12 lg:py-32">
					<div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-16">
						<div className="lg:col-span-5">
							<p className="eyebrow eyebrow-light">
								<span /> From first thought to finished room
							</p>
							<h2 className="mt-6 font-display text-4xl leading-tight tracking-[-0.035em] sm:text-5xl">
								Your space. Your ideas.{" "}
								<em className="font-normal text-[#d9b795]">Made real.</em>
							</h2>
						</div>
						<ol className="divide-y divide-white/15 lg:col-span-6 lg:col-start-7">
							<li className="grid grid-cols-[48px_1fr] gap-4 py-5 first:pt-0 sm:grid-cols-[64px_1fr] sm:gap-6">
								<span className="font-display text-xl text-[#d9b795]">01</span>
								<div>
									<h3 className="font-display text-2xl">
										Tell us what you have in mind
									</h3>
									<p className="mt-2 text-sm leading-7 text-white/60">
										Share your space, your needs and the ideas you are drawn to.
									</p>
								</div>
							</li>
							<li className="grid grid-cols-[48px_1fr] gap-4 py-5 sm:grid-cols-[64px_1fr] sm:gap-6">
								<span className="font-display text-xl text-[#d9b795]">02</span>
								<div>
									<h3 className="font-display text-2xl">
										Shape the details together
									</h3>
									<p className="mt-2 text-sm leading-7 text-white/60">
										Talk through the look, the fit and the practical details that
										matter.
									</p>
								</div>
							</li>
							<li className="grid grid-cols-[48px_1fr] gap-4 py-5 last:pb-0 sm:grid-cols-[64px_1fr] sm:gap-6">
								<span className="font-display text-xl text-[#d9b795]">03</span>
								<div>
									<h3 className="font-display text-2xl">
										Make it feel like yours
									</h3>
									<p className="mt-2 text-sm leading-7 text-white/60">
										Bring a considered, personal touch to the room you live in
										every day.
									</p>
								</div>
							</li>
						</ol>
					</div>
				</section>

				<section
					id="contact"
					className="scroll-mt-8 bg-[#e8d9c8] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36"
				>
					<div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 md:flex-row md:items-end">
						<div className="max-w-3xl">
							<p className="eyebrow">
								<span /> Let’s make something meaningful
							</p>
							<h2 className="mt-6 font-display text-5xl leading-[1.05] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
								Having a space in mind?
							</h2>
							<p className="mt-5 max-w-xl text-sm leading-7 text-ink/70 sm:text-base sm:leading-8">
								Tell us a little about what you are looking for. We would love to
							 hear what you are planning.
							</p>
						</div>
						<a
							href="mailto:contact@craftora.com?subject=Let%E2%80%99s%20start%20a%20project"
							className="inline-flex min-h-14 shrink-0 items-center gap-8 rounded-full bg-ink px-7 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-accent"
						>
							Start a conversation{" "}
							<span aria-hidden="true" className="text-lg">
								↗
							</span>
						</a>
					</div>
					<div className="mx-auto mt-14 flex max-w-7xl flex-col justify-between gap-4 border-t border-ink/20 pt-5 text-xs sm:flex-row sm:items-center">
						<a
							className="font-medium transition-colors hover:text-accent"
							href="mailto:contact@craftora.com"
						>
							contact@craftora.com
						</a>
						<p className="text-ink/55">
							Furniture, upholstery & interiors—made for your home.
						</p>
					</div>
				</section>
			</main>

			<footer className="bg-paper px-5 py-7 sm:px-8 lg:px-12">
				<div className="mx-auto flex max-w-7xl flex-col gap-5 text-xs text-ink/60 sm:flex-row sm:items-center sm:justify-between">
					<a
						href="#home"
						className="font-display text-lg tracking-[0.14em] text-ink"
					>
						CRAFTORA
					</a>
					<p>© {new Date().getFullYear()} Craftora. All rights reserved.</p>
					<nav aria-label="Social media">
						<ul className="flex items-center gap-5">
							<li>
								<a
									className="social-link"
									href="https://www.instagram.com/craftoraofficial5?igsh=MTRtdHI5bGt1eWVveg=="
									target="_blank"
									rel="noreferrer"
								>
									Instagram
									<span className="sr-only"> (opens in a new tab)</span>
								</a>
							</li>
							<li>
								<a
									className="social-link"
									href="https://www.facebook.com/share/1JCyaMX5iC/"
									target="_blank"
									rel="noreferrer"
								>
									Facebook
									<span className="sr-only"> (opens in a new tab)</span>
								</a>
							</li>
							<li>
								<a
									className="social-link"
									href="https://www.tiktok.com/@craftora5?_r=1&_t=ZS-95ZFtUUWTHM"
									target="_blank"
									rel="noreferrer"
								>
									TikTok
									<span className="sr-only"> (opens in a new tab)</span>
								</a>
							</li>
						</ul>
					</nav>
				</div>
			</footer>
		</div>
	);
}
