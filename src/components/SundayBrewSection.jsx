import { useState } from 'react';
import { Play, Eye, Check, Sparkles, Camera } from 'lucide-react';
import { Reveal } from './Reveal';

const FILTERS = [
  { id: 'all', label: 'All 10 Creatives' },
  { id: 'posters', label: 'Posters & Feed' },
  { id: 'engage', label: 'Quote, Quiz & Moodboard' },
  { id: 'social', label: 'Reel & Story' },
];

// 1. Brand Launch Poster — Candid window table, French press, lived-in light
function Creative01Launch() {
  return (
    <div className="relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden border-2 border-[#1C1210] bg-[#9E1B32] text-[#FBF7EE]">
      <div className="flex items-center justify-between border-b-2 border-[#1C1210] bg-[#F7E072] px-3 py-1.5 label-caps text-[8px] font-bold text-[#1C1210]">
        <span>Issue 01 · Morning</span>
        <span>Brand Launch</span>
      </div>
      <div className="relative mx-3 mt-3 flex-1 overflow-hidden border-2 border-[#1C1210] bg-[#2E1B14]">
        <img
          src="/assets/sundaybrew/u-cafe-window.jpg"
          alt="Candid cafe table by a sunlit conservatory window with French press and ceramic cups"
          className="h-full w-full object-cover object-center contrast-[1.03]"
        />
        <span className="absolute top-2.5 right-2.5 -rotate-6 border-2 border-[#1C1210] bg-[#F7E072] px-2.5 py-1 label-caps text-[8px] font-bold text-[#1C1210]">
          Open Soon!
        </span>
      </div>
      <div className="p-4 text-center">
        <h4 className="font-serif text-[32px] italic leading-[0.96] text-[#F7E072]">
          The Sunday Brew
        </h4>
        <p className="mt-1.5 label-caps text-[8.5px] font-semibold text-[#FBF7EE]">
          Coffee, conversations &amp; creative mornings.
        </p>
      </div>
    </div>
  );
}

// 2. Iced Caramel Latte Product Promotion — Real glass condensation & swirl
function Creative02IcedLatte() {
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden border-2 border-[#1C1210] bg-[#2E1B14] text-[#FBF7EE]">
      <img
        src="/assets/sundaybrew/u-iced-coffee.jpg"
        alt="Real iced coffee latte in a clear glass on a wooden cafe table"
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#1C1210]/78 via-transparent to-[#9E1B32]/82" />
      <div className="absolute inset-x-0 top-0 p-4">
        <span className="inline-block border border-[#1C1210] bg-[#F7E072] px-2 py-0.5 label-caps text-[7.5px] font-bold text-[#1C1210]">
          Cold Classic
        </span>
        <h4 className="mt-2 font-display text-[26px] font-bold uppercase leading-[0.92] tracking-tight text-[#FBF7EE]">
          Iced
          <br />
          <span className="font-serif text-[1.22em] font-normal italic lowercase text-[#F7E072]">
            caramel
          </span>{' '}
          Latte
        </h4>
      </div>
      <div className="absolute bottom-14 right-3 flex h-14 w-14 rotate-12 flex-col items-center justify-center rounded-full border-2 border-[#1C1210] bg-[#F7E072] text-[#1C1210] zine-shadow-sm">
        <span className="label-caps text-[6.5px] font-bold">Only</span>
        <span className="font-display text-sm font-bold leading-none">₹240</span>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t-2 border-[#1C1210] bg-[#FBF7EE] px-3.5 py-2 label-caps text-[8px] font-bold text-[#1C1210]">
        <span>Double Espresso</span>
        <span className="text-[#9E1B32]">House Caramel</span>
      </div>
    </div>
  );
}

// 3. Croissant & Coffee Promotion — Real crumbs, stoneware, morning marble light
function Creative03Combo() {
  return (
    <div className="flex aspect-[4/5] w-full flex-col border-2 border-[#1C1210] bg-[#F7E072] text-[#1C1210]">
      <div className="flex items-center justify-between px-4 pt-3 pb-2">
        <span className="label-caps text-[8.5px] font-bold">AM Combo Deal</span>
        <span className="border-2 border-[#1C1210] bg-[#9E1B32] px-2 py-0.5 label-caps text-[7.5px] font-bold text-[#FBF7EE] -rotate-2">
          Save 20%
        </span>
      </div>
      <div className="relative mx-3 h-[56%] overflow-hidden border-2 border-[#1C1210] bg-[#FBF7EE]">
        <img
          src="/assets/sundaybrew/sb-03-croissant-b.jpg"
          alt="Flaky croissant with crumbs on stoneware plate next to cocoa-dusted cappuccino"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between p-3.5">
        <h4 className="font-serif text-[25px] font-normal leading-[1] text-[#1C1210]">
          Flaky Croissant <span className="italic text-[#9E1B32]">&amp; Warm Cup</span>
        </h4>
        <div className="flex items-center justify-between border-t-2 border-[#1C1210] pt-2">
          <span className="label-caps text-[8.5px] font-bold">8 AM – 12 PM</span>
          <span className="border-2 border-[#1C1210] bg-[#1C1210] px-2.5 py-0.5 font-display text-xs font-bold text-[#F7E072]">
            ₹320
          </span>
        </div>
      </div>
    </div>
  );
}

// 4. Cafe Quote Poster — Real busy cafe counter & candid guests
function Creative04Quote() {
  return (
    <div className="relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden border-2 border-[#1C1210] bg-[#9E1B32] p-4 text-[#FBF7EE]">
      <img
        src="/assets/sundaybrew/u-cafe-table.jpg"
        alt="Candid view of an independent cafe interior with customers and counter"
        className="absolute inset-0 h-full w-full object-cover opacity-55"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#9E1B32]/95 via-[#2E1B14]/55 to-[#1C1210]/70" />
      <div className="relative flex items-center justify-between label-caps text-[8px] font-bold text-[#F7E072]">
        <span>Sunday Note</span>
        <span>04 / 10</span>
      </div>
      <div className="relative my-auto">
        <span className="font-hand text-2xl text-[#F7E072]">overheard at the counter:</span>
        <h4 className="mt-1 font-display text-[25px] font-bold uppercase leading-[0.98] tracking-tight text-[#FBF7EE]">
          Good coffee.
          <br />
          <span className="font-serif text-[1.22em] font-normal italic lowercase text-[#F7E072]">
            zero rushing.
          </span>
          <br />
          Big ideas.
        </h4>
        <div className="mt-4 inline-block border-2 border-[#1C1210] bg-[#FBF7EE] px-2.5 py-1 label-caps text-[8px] font-bold text-[#1C1210] rotate-1">
          Stay for a second cup ✦
        </div>
      </div>
      <div className="relative flex justify-between border-t-2 border-[#F7E072]/50 pt-2 label-caps text-[8px] font-semibold text-[#FBF7EE]/90">
        <span>The Sunday Brew</span>
        <span>Save &amp; Share</span>
      </div>
    </div>
  );
}

// 5. Coffee Personality Engagement Post — Candid human hands cheersing cups
function Creative05Personality() {
  return (
    <div className="flex aspect-[4/5] w-full flex-col border-2 border-[#1C1210] bg-[#FBF7EE] p-3 text-[#1C1210]">
      <div className="mb-2 border-b-2 border-[#1C1210] pb-1.5 text-center">
        <p className="font-hand text-lg font-bold leading-none text-[#9E1B32]">
          tag your coffee twin!
        </p>
        <h4 className="font-display text-base font-bold uppercase leading-tight tracking-tight">
          Which Cup Are You?
        </h4>
      </div>
      <div className="relative h-[46%] w-full overflow-hidden border-2 border-[#1C1210]">
        <img
          src="/assets/sundaybrew/u-notebook-coffee.jpg"
          alt="Three hands cheering hot lattes and iced coffee over a wooden cafe table"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="mt-2 grid flex-1 grid-cols-2 gap-1.5">
        {[
          { drink: 'Iced Black', bg: '#1C1210', color: '#F7E072' },
          { drink: 'Oat Latte', bg: '#F7E072', color: '#1C1210' },
          { drink: 'Cappuccino', bg: '#9E1B32', color: '#FBF7EE' },
          { drink: 'Flat White', bg: '#F4ECDC', color: '#1C1210' },
        ].map((t) => (
          <div
            key={t.drink}
            className="flex items-center justify-center border border-[#1C1210] px-1 text-center font-serif text-[14px] italic leading-tight"
            style={{ backgroundColor: t.bg, color: t.color }}
          >
            {t.drink}
          </div>
        ))}
      </div>
      <p className="mt-2 text-center label-caps text-[7.5px] font-bold text-[#9E1B32]">
        Comment your order below ↓
      </p>
    </div>
  );
}

// 6. Weekend Brunch Poster — Casual asymmetrical real brunch plates
function Creative06Brunch() {
  return (
    <div className="flex aspect-[4/5] w-full flex-col overflow-hidden border-2 border-[#1C1210] bg-[#FBF7EE] text-[#1C1210]">
      <div className="border-b-2 border-[#1C1210] bg-[#2E1B14] px-4 py-2.5 text-center">
        <p className="label-caps text-[7.5px] font-semibold text-[#F7E072]">
          Every Saturday &amp; Sunday
        </p>
        <h4 className="font-serif text-[30px] italic leading-none text-[#FBF7EE]">
          Weekend Brunch
        </h4>
      </div>
      <div className="relative flex-1 overflow-hidden">
        <img
          src="/assets/sundaybrew/sb-05-brunch.jpg"
          alt="Casual brunch plates with eggs, toast, salad, and iced coffee on a wooden table"
          className="h-full w-full object-cover"
        />
        <div className="absolute bottom-3 left-3 -rotate-2 border-2 border-[#1C1210] bg-[#F7E072] px-3 py-1 zine-shadow-sm">
          <p className="label-caps text-[9.5px] font-bold text-[#1C1210]">9 AM — 2 PM</p>
        </div>
      </div>
      <div className="flex items-center justify-between border-t-2 border-[#1C1210] bg-[#9E1B32] px-3 py-2 label-caps text-[8px] font-bold text-[#FBF7EE]">
        <span>Eggs · Toast · Iced Brew</span>
        <span className="text-[#F7E072]">Walk-Ins</span>
      </div>
    </div>
  );
}

// 7. New Menu Announcement — Real printed breakfast menu & ceramic cup
function Creative07NewMenu() {
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden border-2 border-[#1C1210] bg-[#2E1B14]">
      <img
        src="/assets/sundaybrew/sb-06-menu.jpg"
        alt="Printed breakfast cafe menu beside a ceramic cappuccino cup on a textured table"
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1C1210]/85 via-transparent to-[#1C1210]/35" />
      <div className="absolute top-3 left-3 -rotate-2 border-2 border-[#1C1210] bg-[#F7E072] px-2.5 py-1 zine-shadow-sm">
        <span className="label-caps text-[8px] font-bold text-[#1C1210]">Just Dropped</span>
      </div>
      <div className="absolute inset-x-3 bottom-3 border-2 border-[#1C1210] bg-[#FBF7EE]/95 p-3 text-[#1C1210] zine-shadow-cherry">
        <div className="flex items-baseline justify-between gap-2">
          <h4 className="font-serif text-[22px] italic leading-none text-[#2E1B14]">
            The New Menu
          </h4>
          <span className="font-hand text-base font-bold text-[#9E1B32]">on tables now</span>
        </div>
        <p className="mt-1.5 text-[9.5px] font-semibold leading-snug text-[#1C1210]/85">
          Brown Sugar Cortado · Cardamom Cold Brew · Sourdough Toast
        </p>
      </div>
    </div>
  );
}

// 8. Coffee Reel Cover — Real barista hand pouring espresso mid-motion
function Creative08Reel() {
  return (
    <div className="relative flex aspect-[4/5] w-full flex-col justify-between overflow-hidden border-2 border-[#1C1210] bg-[#2E1B14] p-4 text-[#FBF7EE]">
      <img
        src="/assets/sundaybrew/sb-07-alt.jpg"
        alt="Real barista hand pouring espresso shot into steamed milk glass mid-motion"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1C1210]/90 via-transparent to-[#1C1210]/45" />
      <div className="relative flex items-center justify-between">
        <span className="border border-[#1C1210] bg-[#F7E072] px-2 py-0.5 label-caps text-[7.5px] font-bold text-[#1C1210]">
          Reel Cover · 9:16
        </span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#FBF7EE] bg-[#9E1B32]">
          <Play className="ml-0.5 h-3.5 w-3.5 fill-current text-[#F7E072]" />
        </span>
      </div>
      <div className="relative">
        <p className="font-hand text-2xl text-[#F7E072]">pov: 8:00 am</p>
        <h4 className="font-display text-[24px] font-bold uppercase leading-[0.96] text-[#FBF7EE]">
          Behind
          <br />
          <span className="font-serif text-[1.2em] font-normal italic lowercase text-[#F7E072]">
            the first
          </span>{' '}
          Pour
        </h4>
      </div>
    </div>
  );
}

// 9. Cafe Moodboard Collage — 3 distinct real indie cafe photos!
function Creative09Moodboard() {
  return (
    <div className="flex aspect-[4/5] w-full flex-col justify-between border-2 border-[#1C1210] bg-[#F4ECDC] p-3 text-[#1C1210]">
      <div className="flex items-center justify-between border-b-2 border-[#1C1210] pb-1.5">
        <span className="label-caps text-[8.5px] font-bold">Cafe Moodboard</span>
        <span className="bg-[#9E1B32] px-1.5 py-0.5 label-caps text-[7px] font-bold text-[#FBF7EE]">
          Film Look
        </span>
      </div>
      <div className="my-2 grid flex-1 grid-cols-12 gap-2">
        {/* Real indie espresso counter with red cups & yellow bags */}
        <div className="col-span-7 overflow-hidden border-2 border-[#1C1210]">
          <img
            src="/assets/sundaybrew/sb-04-counter.jpg"
            alt="Real specialty espresso bar with red cups and yellow coffee bags"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="col-span-5 flex flex-col gap-2">
          {/* Real cafe marquee sign */}
          <div className="flex-1 overflow-hidden border-2 border-[#1C1210]">
            <img
              src="/assets/sundaybrew/u-cafe-interior.jpg"
              alt="Vintage glowing cafe sign and chalkboard menu"
              className="h-full w-full object-cover"
            />
          </div>
          {/* Real portafilters BTS */}
          <div className="flex-1 overflow-hidden border-2 border-[#1C1210]">
            <img
              src="/assets/sundaybrew/u-espresso-cups.jpg"
              alt="Three espresso portafilters showing roasted beans, grounds, and latte"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
      {/* Palette Swatches */}
      <div className="grid grid-cols-4 gap-1.5">
        {[
          { hex: '#2E1B14', label: 'Espresso' },
          { hex: '#F7E072', label: 'Butter' },
          { hex: '#9E1B32', label: 'Cherry' },
          { hex: '#FBF7EE', label: 'Ivory' },
        ].map((s) => (
          <div key={s.hex} className="border border-[#1C1210] bg-[#FFFFFF] p-1 text-center">
            <div className="h-4 w-full border border-[#1C1210]/30" style={{ backgroundColor: s.hex }} />
            <p className="mt-0.5 label-caps text-[6px] font-bold text-[#1C1210]">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// 10. Interactive Instagram Story Campaign — Real hot steam pour vs hand holding iced latte
function Creative10Story({ initialVote = null, onVoteChange }) {
  const [vote, setVote] = useState(initialVote);
  const pick = (v) => {
    setVote(v);
    if (onVoteChange) onVoteChange(v);
  };
  return (
    <div className="flex aspect-[4/5] w-full flex-col overflow-hidden border-2 border-[#1C1210] bg-[#2E1B14] text-[#FBF7EE]">
      <div className="flex gap-1 px-3 pt-2.5">
        <span className="h-1 flex-1 bg-[#F7E072]" />
        <span className="h-1 flex-1 bg-[#FBF7EE]/35" />
        <span className="h-1 flex-1 bg-[#FBF7EE]/35" />
      </div>
      <div className="grid h-[46%] grid-cols-2 gap-1 p-3 pb-0">
        <div className="relative overflow-hidden border-2 border-[#1C1210]">
          <img
            src="/assets/sundaybrew/u-laptop-cafe.jpg"
            alt="Hot steaming coffee poured into a white ceramic cup on a metal tray"
            className="h-full w-full object-cover"
          />
          <span className="absolute bottom-1.5 left-1.5 bg-[#9E1B32] px-1.5 py-0.5 label-caps text-[7px] font-bold">
            Hot
          </span>
        </div>
        <div className="relative overflow-hidden border-2 border-[#1C1210]">
          <img
            src="/assets/sundaybrew/sb-02-hand-iced.jpg"
            alt="Hand holding an iced latte near a cafe letterboard menu"
            className="h-full w-full object-cover object-right"
          />
          <span className="absolute bottom-1.5 right-1.5 bg-[#F7E072] px-1.5 py-0.5 label-caps text-[7px] font-bold text-[#1C1210]">
            Iced
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-between p-3.5">
        <div className="text-center">
          <p className="font-hand text-xl leading-none text-[#F7E072]">story poll · tap me!</p>
          <h4 className="mt-1 font-display text-xs font-bold uppercase tracking-wider">
            Morning Drink Debate
          </h4>
        </div>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              pick('hot');
            }}
            className={`flex w-full items-center justify-between border-2 border-[#1C1210] px-3 py-1.5 label-caps text-[9.5px] font-bold transition-colors ${
              vote === 'hot' ? 'bg-[#9E1B32] text-[#FBF7EE]' : 'bg-[#FBF7EE] text-[#1C1210] hover:bg-[#F7E072]'
            }`}
          >
            <span className="flex items-center gap-1">
              {vote === 'hot' && <Check className="h-3 w-3 text-[#F7E072]" />}
              Hot &amp; Cozy
            </span>
            {vote && <span className="text-[8.5px]">46%</span>}
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              pick('iced');
            }}
            className={`flex w-full items-center justify-between border-2 border-[#1C1210] px-3 py-1.5 label-caps text-[9.5px] font-bold transition-colors ${
              vote === 'iced' ? 'bg-[#F7E072] text-[#1C1210]' : 'bg-[#FBF7EE] text-[#1C1210] hover:bg-[#F7E072]'
            }`}
          >
            <span className="flex items-center gap-1">
              {vote === 'iced' && <Check className="h-3 w-3 text-[#9E1B32]" />}
              Iced Always
            </span>
            {vote && <span className="text-[8.5px]">54%</span>}
          </button>
        </div>
      </div>
    </div>
  );
}

export function SundayBrewSection({ onOpenLightbox }) {
  const [filter, setFilter] = useState('all');
  const [pollVote, setPollVote] = useState(null);

  const creatives = [
    {
      id: 'sb-1',
      num: '01',
      cat: 'posters',
      title: 'Brand Launch Poster',
      badge: 'Fictional Concept · Poster 01',
      render: () => <Creative01Launch />,
      description: 'Real sunlit conservatory cafe table with French press, framed in cherry red & butter yellow.',
      caption: 'Coffee, conversations & creative mornings. Doors opening soon at The Sunday Brew (fictional concept).',
    },
    {
      id: 'sb-2',
      num: '02',
      cat: 'posters',
      title: 'Iced Caramel Latte Promotion',
      badge: 'Fictional Concept · Product 02',
      render: () => <Creative02IcedLatte />,
      description: 'Authentic iced latte texture over wood with playful yellow sticker pricing and editorial contrast.',
      caption: 'Cold milk, double espresso, toasted house caramel. Made for slow afternoons.',
    },
    {
      id: 'sb-3',
      num: '03',
      cat: 'posters',
      title: 'Croissant & Coffee Offer',
      badge: 'Fictional Concept · Offer 03',
      render: () => <Creative03Combo />,
      description: 'Real flaky croissant crumbs and cocoa-dusted cappuccino in a butter-yellow magazine frame.',
      caption: 'Morning math we actually enjoy: flaky butter croissant + classic cup (8 AM – 12 PM).',
    },
    {
      id: 'sb-4',
      num: '04',
      cat: 'engage',
      title: 'Cafe Quote Poster',
      badge: 'Fictional Concept · Quote 04',
      render: () => <Creative04Quote />,
      description: 'Candid real cafe interior and counter scene layered beneath bold editorial manifesto typography.',
      caption: 'Good coffee. Zero rushing. Big ideas. Save this for your Sunday morning.',
    },
    {
      id: 'sb-5',
      num: '05',
      cat: 'engage',
      title: 'Coffee Personality Post',
      badge: 'Fictional Concept · Interactive 05',
      render: () => <Creative05Personality />,
      description: 'Real candid hands cheering lattes & iced black coffee paired with a four-drink pick-your-vibe grid.',
      caption: 'Drop your usual order below — let’s see which cup matches your energy.',
    },
    {
      id: 'sb-6',
      num: '06',
      cat: 'posters',
      title: 'Weekend Brunch Poster',
      badge: 'Fictional Concept · Brunch 06',
      render: () => <Creative06Brunch />,
      description: 'Unstaged weekend brunch spread with warm eggs, toast, and iced coffee inside crisp espresso borders.',
      caption: 'Slow Saturdays start with warm plates, good company, and a second iced latte. Served 9 AM – 2 PM.',
    },
    {
      id: 'sb-7',
      num: '07',
      cat: 'posters',
      title: 'New Menu Announcement',
      badge: 'Fictional Concept · Menu 07',
      render: () => <Creative07NewMenu />,
      description: 'Genuine printed cafe breakfast menu clipboard with coffee cup and bold editorial callout card.',
      caption: 'Three seasonal pours just landed on the counter: Brown Sugar Cortado, Cardamom Cold Brew & Sourdough Toast.',
    },
    {
      id: 'sb-8',
      num: '08',
      cat: 'social',
      title: 'Coffee Reel Cover',
      badge: 'Fictional Concept · Reel 08',
      render: () => <Creative08Reel />,
      description: 'Real barista hand pouring espresso into steamed milk mid-motion with bold italic cover typography.',
      caption: 'POV: 8 AM before the rush — steam, crema, and the first quiet pour.',
    },
    {
      id: 'sb-9',
      num: '09',
      cat: 'engage',
      title: 'Cafe Moodboard',
      badge: 'Fictional Concept · Moodboard 09',
      render: () => <Creative09Moodboard />,
      description: 'Real indie coffee bar featuring red ceramic cups, yellow roast bags, marquee sign & portafilters.',
      caption: 'Behind the direction for The Sunday Brew: real textures, film tones, and cherry/butter color cues.',
    },
    {
      id: 'sb-10',
      num: '10',
      cat: 'social',
      title: 'Instagram Story Campaign',
      badge: 'Fictional Concept · Story Poll 10',
      render: () => <Creative10Story initialVote={pollVote} onVoteChange={setPollVote} />,
      description: 'Interactive split-image story using real steaming pour-over vs iced coffee held beside a menu board.',
      caption: 'Quick morning debate — click either option right on the creative to try the demo poll.',
    },
  ];

  const visible = filter === 'all' ? creatives : creatives.filter((c) => c.cat === filter);

  return (
    <section
      id="sunday-brew"
      className="relative overflow-hidden border-b-2 border-[#1C1210] bg-[#F7E072] py-20 text-[#1C1210] graph-paper md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Bold Header */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b-4 border-[#1C1210] pb-8 lg:flex-row lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 border-2 border-[#1C1210] bg-[#9E1B32] px-3.5 py-1 label-caps text-[10px] font-bold text-[#FBF7EE] rotate-1">
                  <Sparkles className="h-3.5 w-3.5 text-[#F7E072]" />
                  Fictional Concept Campaign
                </span>
                <span className="inline-flex items-center gap-1.5 border border-[#1C1210] bg-[#FBF7EE] px-2.5 py-1 label-caps text-[9.5px] font-semibold text-[#1C1210]">
                  <Camera className="h-3 w-3 text-[#1E4BFF]" />
                  Real Unsplash &amp; Pexels Photography
                </span>
              </div>

              <h2 className="mt-4 font-serif text-[clamp(3rem,6.4vw,5.4rem)] font-normal italic leading-[0.92] tracking-[-0.02em] text-[#2E1B14]">
                The Sunday Brew
              </h2>
              <p className="mt-3 label-caps text-xs font-bold text-[#9E1B32] sm:text-sm">
                &ldquo;Coffee, conversations &amp; creative mornings.&rdquo;
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 lg:items-end">
              <p className="max-w-sm text-sm font-medium leading-relaxed text-[#2E1B14] lg:text-right">
                Every visual uses a <strong>unique, candid real-world cafe photograph</strong>{' '}
                integrated into cherry red, butter yellow, and espresso editorial layouts.
              </p>
              <div className="flex items-center gap-2">
                {['#2E1B14', '#F7E072', '#9E1B32', '#FBF7EE'].map((hex) => (
                  <div
                    key={hex}
                    className="h-7 w-7 border-2 border-[#1C1210]"
                    style={{ backgroundColor: hex }}
                    title={hex}
                  />
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Filter Bar */}
        <div className="mt-8 flex flex-wrap items-center gap-2.5">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`border-2 border-[#1C1210] px-4 py-2 label-caps text-[10.5px] font-bold transition-all ${
                  active
                    ? 'bg-[#1C1210] text-[#F7E072] zine-shadow-sm'
                    : 'bg-[#FBF7EE] text-[#1C1210] hover:bg-[#9E1B32] hover:text-[#FBF7EE]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* 10 Creatives Editorial Grid */}
        <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {visible.map((item) => (
            <article key={item.id} className="group flex flex-col">
              <div
                role="button"
                tabIndex={0}
                onClick={() =>
                  onOpenLightbox({
                    ...item,
                    kind: 'component',
                    aspect: 'post',
                    accentBg: '#9E1B32',
                    accentText: '#FBF7EE',
                    honestyNote:
                      'Fictional concept campaign styled with real free-to-use editorial photography from Unsplash & Pexels (stored locally).',
                  })
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    onOpenLightbox({
                      ...item,
                      kind: 'component',
                      aspect: 'post',
                      accentBg: '#9E1B32',
                      accentText: '#FBF7EE',
                      honestyNote:
                        'Fictional concept campaign styled with real free-to-use editorial photography from Unsplash & Pexels (stored locally).',
                    });
                  }
                }}
                className="relative cursor-pointer transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:rotate-[0.6deg] zine-shadow"
              >
                {item.render()}
                <div className="pointer-events-none absolute top-2 left-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <span className="inline-flex items-center gap-1 border border-[#1C1210] bg-[#FBF7EE] px-2 py-0.5 label-caps text-[8px] font-bold text-[#1C1210]">
                    <Eye className="h-3 w-3" /> Enlarge
                  </span>
                </div>
              </div>
              <p className="mt-3 font-display text-xs font-semibold uppercase tracking-tight text-[#1C1210]">
                <span className="mr-1.5 text-[#9E1B32]">{item.num}</span>
                {item.title}
              </p>
            </article>
          ))}
        </div>

        {/* Photography Credit Note */}
        <p className="mt-10 border-t-2 border-[#1C1210]/20 pt-4 label-caps text-[10px] font-semibold text-[#2E1B14]/75">
          13 distinct real cafe photographs sourced from Unsplash &amp; Pexels under free-use
          licenses — zero AI-generated coffee imagery, zero reused shots inside The Sunday Brew.
        </p>
      </div>
    </section>
  );
}
