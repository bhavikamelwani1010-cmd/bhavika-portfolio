import { Eye, Sparkles } from 'lucide-react';
import { Reveal } from './Reveal';

// 1. Dessert Promotional Poster
function BakeryDessertPoster() {
  return (
    <div className="relative flex aspect-[4/5] w-full flex-col overflow-hidden border-2 border-[#3B2219] bg-[#FAD6E3] text-[#3B2219]">
      <div className="flex items-center justify-between border-b-2 border-[#3B2219] bg-[#FBE88E] px-3.5 py-2 text-[8.5px] font-extrabold uppercase tracking-[0.2em]">
        <span>Weekend Drop</span>
        <span>Dessert Poster</span>
      </div>
      <div className="px-4 pt-4 pb-2 text-center">
        <h4 className="font-serif text-[32px] italic leading-[0.95] text-[#3B2219]">
          Sweetest Table
        </h4>
      </div>
      <div className="relative mx-3.5 flex-1 overflow-hidden border-2 border-[#3B2219] bg-[#FBF7EE]">
        <img
          src="/images/lc-cake.jpg"
          alt="Little Crumb strawberry chocolate celebration cake"
          className="h-full w-full object-cover"
        />
        <span className="absolute bottom-2.5 right-2.5 -rotate-3 border-2 border-[#3B2219] bg-[#FBE88E] px-2.5 py-1 text-[8.5px] font-extrabold uppercase">
          Baked Fresh!
        </span>
      </div>
      <div className="p-3 text-center text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#3B2219]">
        Vanilla Bean · Dark Cocoa · Berries
      </div>
    </div>
  );
}

// 2. Bakery Instagram Post (Cookies)
function BakeryInstaCookies() {
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden border-2 border-[#3B2219] bg-[#3B2219] text-[#FBF7EE]">
      <img
        src="/images/lc-cookies.jpg"
        alt="Gooey dark chocolate chunk cookies"
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#3B2219]/82 via-transparent to-[#FAD6E3]/92" />
      <div className="absolute inset-x-0 top-0 p-4 text-center">
        <span className="inline-block border border-[#3B2219] bg-[#FBE88E] px-2 py-0.5 text-[8px] font-extrabold uppercase tracking-widest text-[#3B2219]">
          Sea-Salt Chunks
        </span>
        <h4 className="mt-2 font-display text-[24px] font-extrabold uppercase leading-tight text-[#FBF7EE]">
          BREAK <span className="font-serif italic lowercase text-[#FBE88E]">while</span> WARM
        </h4>
      </div>
      <div className="absolute inset-x-0 bottom-0 p-4 text-[#3B2219]">
        <div className="flex items-center justify-between border-t-2 border-[#3B2219] pt-2 text-[10px] font-extrabold uppercase">
          <span>Box of 4 · ₹420</span>
          <span>Little Crumb</span>
        </div>
      </div>
    </div>
  );
}

// 3. Croissant Visual Campaign
function BakeryCroissantPoster() {
  return (
    <div className="flex aspect-[4/5] w-full flex-col border-2 border-[#3B2219] bg-[#FBE88E] text-[#3B2219]">
      <div className="p-4 pb-2">
        <p className="font-hand text-2xl leading-none text-[#9E1B32]">8 am pastry mood:</p>
        <h4 className="font-display text-[26px] font-extrabold uppercase leading-[0.95] tracking-tight">
          BUTTER <span className="font-serif italic font-normal lowercase">layers</span>
        </h4>
      </div>
      <div className="relative mx-3.5 flex-1 overflow-hidden border-2 border-[#3B2219]">
        <img
          src="/images/lc-croissants.jpg"
          alt="Little Crumb butter croissants campaign"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex items-center justify-between px-4 py-3 text-[9.5px] font-extrabold uppercase tracking-wider">
        <span>Croissants &amp; Pain au Chocolat</span>
        <span className="border-2 border-[#3B2219] bg-[#F4A7C1] px-2 py-0.5">₹180+</span>
      </div>
    </div>
  );
}

// 4. Story Design Cards
function BakeryStoryCard() {
  return (
    <div className="relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden border-2 border-[#3B2219] bg-[#F4A7C1] p-4 text-[#3B2219]">
      <div className="flex gap-1">
        <span className="h-1 flex-1 bg-[#3B2219]" />
        <span className="h-1 flex-1 bg-[#3B2219]/25" />
      </div>
      <div className="my-auto text-center">
        <div className="mx-auto mb-3 h-28 w-28 overflow-hidden rounded-full border-4 border-[#FBE88E] zine-shadow-sm">
          <img
            src="/images/lc-cake.jpg"
            alt="Cake story vignette"
            className="h-full w-full object-cover"
          />
        </div>
        <p className="font-hand text-2xl font-bold leading-none text-[#3B2219]">
          treat yourself today!
        </p>
        <h4 className="mt-1 font-serif text-[26px] italic leading-tight text-[#3B2219]">
          Little treats.
          <br />
          Big feelings.
        </h4>
      </div>
      <div className="border-2 border-[#3B2219] bg-[#FBE88E] py-2 text-center text-[9.5px] font-extrabold uppercase tracking-[0.2em]">
        DM for Weekend Cake Slots →
      </div>
    </div>
  );
}

// 5. Menu Launch Creative
function BakeryMenuBoard() {
  const menu = [
    { name: 'Butter Croissant', price: '₹180', tag: 'Warm' },
    { name: 'Pain au Chocolat', price: '₹210', tag: 'Fav' },
    { name: 'Brown Butter Cookie', price: '₹120', tag: 'Gooey' },
    { name: 'Berry Sponge Slice', price: '₹280', tag: 'New' },
    { name: 'Cocoa Ganache Cup', price: '₹240', tag: 'Rich' },
  ];
  return (
    <div className="flex aspect-[4/5] w-full flex-col justify-between border-2 border-[#3B2219] bg-[#3B2219] p-4 text-[#FAD6E3]">
      <div className="border-b-2 border-[#FAD6E3]/40 pb-2 text-center">
        <span className="inline-block bg-[#FBE88E] px-2.5 py-0.5 text-[8px] font-extrabold uppercase tracking-[0.2em] text-[#3B2219]">
          Menu Launch
        </span>
        <h4 className="mt-1.5 font-serif text-[30px] italic leading-none text-[#FBF7EE]">
          Little Crumb
        </h4>
      </div>
      <ul className="my-2 flex-1 space-y-2.5">
        {menu.map((m) => (
          <li
            key={m.name}
            className="flex items-center justify-between border-b border-dashed border-[#FAD6E3]/30 pb-1.5 text-[11px]"
          >
            <span className="flex items-center gap-2 font-medium text-[#FBF7EE]">
              {m.name}
              <span className="bg-[#F4A7C1] px-1.5 py-0.5 text-[7px] font-extrabold uppercase text-[#3B2219]">
                {m.tag}
              </span>
            </span>
            <span className="font-display font-bold text-[#FBE88E]">{m.price}</span>
          </li>
        ))}
      </ul>
      <div className="border-2 border-[#FBE88E] bg-[#F4A7C1] py-1.5 text-center text-[8.5px] font-extrabold uppercase tracking-[0.18em] text-[#3B2219]">
        Freshly Baked · Fictional Concept
      </div>
    </div>
  );
}

export function LittleCrumbSection({ onOpenLightbox }) {
  const items = [
    {
      id: 'lc-1',
      num: '01',
      title: 'Dessert Promotional Poster',
      badge: 'Fictional Concept · Poster',
      render: () => <BakeryDessertPoster />,
      description: 'Playful pastel-pink and butter-yellow celebration cake promo poster.',
      caption: 'Vanilla sponge, soft buttercream & dark chocolate drip. Little treats, big feelings.',
    },
    {
      id: 'lc-2',
      num: '02',
      title: 'Bakery Instagram Post',
      badge: 'Fictional Concept · Feed',
      render: () => <BakeryInstaCookies />,
      description: 'Bold dark-cocoa cookie feature grounded by a soft pastel footer rule.',
      caption: 'Brown butter edges, sea-salt crunch, melted chocolate pools. Box of 4 ready for your evening.',
    },
    {
      id: 'lc-3',
      num: '03',
      title: 'Croissant Visual Campaign',
      badge: 'Fictional Concept · Campaign',
      render: () => <BakeryCroissantPoster />,
      description: 'Warm butter-yellow zine frame highlighting flaky golden morning bakes.',
      caption: 'Laminated layers, golden crust, 8 AM warmth. Pair with your favorite coffee.',
    },
    {
      id: 'lc-4',
      num: '04',
      title: 'Story Designs',
      badge: 'Fictional Concept · Stories',
      render: () => <BakeryStoryCard />,
      description: 'Sweet vertical story template with circular cake cutout and DM CTA.',
      caption: 'Weekend cake slots are open — reply or DM to save your celebration date.',
    },
    {
      id: 'lc-5',
      num: '05',
      title: 'Menu Launch Creative',
      badge: 'Fictional Concept · Menu',
      render: () => <BakeryMenuBoard />,
      description: 'Rich chocolate menu launch board with pink sticker tags and butter-yellow pricing.',
      caption: 'Meet the Little Crumb counter lineup — simple, indulgent, freshly baked every morning.',
    },
  ];

  return (
    <section
      id="little-crumb"
      className="relative overflow-hidden border-b-2 border-[#1C1210] bg-[#FAD6E3] py-20 text-[#3B2219] dot-grid md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b-4 border-[#3B2219] pb-8 lg:flex-row lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 border-2 border-[#3B2219] bg-[#FBE88E] px-3.5 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.2em] text-[#3B2219] -rotate-1">
                  <Sparkles className="h-3.5 w-3.5 text-[#9E1B32]" />
                  Fictional Concept Campaign
                </span>
                <span className="font-hand text-2xl font-bold text-[#3B2219]">
                  pastel bakery world!
                </span>
              </div>

              <h2 className="mt-4 font-serif text-[clamp(3.2rem,7vw,6.2rem)] font-normal italic leading-[0.9] tracking-[-0.02em] text-[#3B2219]">
                Little Crumb
              </h2>
              <p className="mt-3 font-display text-sm font-bold uppercase tracking-[0.14em] text-[#9E1B32] sm:text-base">
                &ldquo;Little treats. Big feelings.&rdquo;
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 lg:items-end">
              <p className="max-w-sm text-sm font-medium leading-relaxed text-[#3B2219] lg:text-right">
                Visually distinct from The Sunday Brew — playful{' '}
                <strong>pastel pink</strong>, <strong>butter yellow</strong>, and{' '}
                <strong>chocolate brown</strong> bakery storytelling.
              </p>
              <div className="flex items-center gap-2">
                {['#FAD6E3', '#F4A7C1', '#FBE88E', '#3B2219'].map((hex) => (
                  <div
                    key={hex}
                    className="h-7 w-7 border-2 border-[#3B2219]"
                    style={{ backgroundColor: hex }}
                    title={hex}
                  />
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* 5 Bakery Creatives Row */}
        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {items.map((item) => (
            <article key={item.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    ...item,
                    kind: 'component',
                    aspect: 'post',
                    accentBg: '#3B2219',
                    accentText: '#FBE88E',
                    honestyNote: 'Original fictional bakery concept campaign created for portfolio showcase.',
                  })
                }
                className="relative block w-full text-left transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:-rotate-[0.6deg] zine-shadow"
              >
                {item.render()}
                <div className="pointer-events-none absolute top-2 right-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <span className="inline-flex items-center gap-1 border border-[#3B2219] bg-[#FBF7EE] px-2 py-0.5 text-[9px] font-bold uppercase text-[#3B2219]">
                    <Eye className="h-3 w-3" /> Enlarge
                  </span>
                </div>
              </button>
              <p className="mt-3 font-display text-xs font-extrabold uppercase tracking-tight text-[#3B2219]">
                <span className="mr-1.5 text-[#9E1B32]">{item.num}</span>
                {item.title}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
