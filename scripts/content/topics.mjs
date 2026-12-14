// Keyword landing pages (Muzzayan-style): cost pages, area pages, farmhouse pages, niche services.
// Target keyword noted per page. Claims stay general: we "serve" areas, no invented project counts.
export const TOPICS = [
  // ---------- COST KEYWORDS ----------
  {
    slug: 'landscaping-price-pakistan', kw: 'landscaping price in Pakistan / landscaping cost guide',
    title: 'Landscaping Cost in Pakistan 2026 | What Affects Cost',
    desc: 'Landscaping cost in Pakistan: what sets the cost of lawns, grass, rooftops, sprinklers, lighting and rockeries, and how the scope is agreed for each project.',
    badge: '💰 Cost Guide 2026', h1a: 'Landscaping Cost', h1b: 'in Pakistan (2026)',
    lead: 'Garden banwane me kitna kharcha aata hai? Yahan dekhein ke cost kin cheezon par depend karta hai: lawn, grass, chhat, paani aur raushni. Final cost project ke scope ke hisab se tay hota hai.',
    image: 'images/projects/villa-landscaping.jpg',
    table: { head: ['Item', 'What sets the cost', 'Notes'], rows: [
      ['5 to 10 marla front lawn', 'Area, soil work, grass', 'Soil prep, grass, basic beds'],
      ['1 kanal luxury garden', 'Lawn, palms, hardscape, water', 'Lawn, palms, beds, pathway'],
      ['Modern rooftop garden', 'Roof load, waterproofing', 'Waterproofing scoped separately'],
      ['American Bermuda grass', 'Area and soil preparation', 'Installed, with standard soil prep'],
      ['Fine Dhaka grass', 'Area and soil preparation', 'Installed, with standard soil prep'],
      ['Royal Zoysia (Korean) grass', 'Area and soil preparation', 'Installed, with standard soil prep'],
      ['Date palm (installed)', 'Palm size and access', 'Size decides the cost'],
      ['Automatic sprinkler system', 'Zones, pump, pipe run', 'Standard home lawn'],
      ['Garden lighting set', 'Fixtures and cable run', 'Warm LED, weatherproof'],
      ['Rockery waterfall', 'Rock work and pump size', 'Recirculating pump'],
      ['Farmhouse (2–8 kanal+)', 'Custom scope', 'After site visit']
    ]},
    sections: [
      { h: 'Supply-only vs installed work', p: ['Market me grass ki supply aur installed kaam ka scope alag hota hai. Online listings aksar sirf grass ki supply dikhati hain. Our scope is for installed work: old soil and debris removal, sweet soil and compost layer, leveling, laying, rolling and first watering are included. Always compare like with like.'] },
      { h: 'What changes the price', list: ['Condition of the plot: construction debris or rubble adds cost', 'How much new sweet soil (bhal mitti) is needed', 'Grass type and lawn area', 'Hardscape: stone paths, patios, pergolas', 'Irrigation, lighting and water features', 'Mature vs young plants', 'Access: rooftops and narrow lanes need more labour', 'Distance from Lahore for out-of-city projects'] },
      { h: 'How to keep cost under control', list: ['Get one master plan, then build in phases', 'Lay sprinkler pipes before the grass', 'Spend on soil and leveling, save on decorative extras first', 'Use hardy local plants and young hedges', 'Ask for a clear scope, not a lump sum'] }
    ],
    faqs: [
      { q: 'What is covered after the free site visit?', a: 'Soil work, grass, plants, hardscape and irrigation are discussed as separate parts of the scope. Book a free site visit on WhatsApp or call +92 309 4720705.' },
      { q: '1 kanal ghar ka garden banwane me kitna kharcha aata hai?', a: 'Ek kanal ke luxury garden ka kharcha lawn, palms, beds aur pathway ke scope par depend karta hai. Asal cost mitti ki halat, grass type aur hardscape par tay hota hai, aur project ke scope se confirm hota hai.' },
      { q: 'Does grass type change the lawn cost?', a: 'Yes. American Bermuda, Fine Dhaka and Royal Zoysia (Korean) are different grasses with different installed costs. Soil preparation and lawn area also change the total, so the agreed scope shows the cost for the grass you choose.' },
      { q: 'How do I start a project?', a: 'Share your location and requirements on WhatsApp or call +92 309 4720705 to discuss your project.' }
    ],
    services: ['lawn-grass-installation', 'villa-farmhouse-landscaping', 'landscape-design']
  },
  {
    slug: 'lawn-grass-price-pakistan', kw: 'grass price in Pakistan / American grass price / Korean grass price',
    title: 'Lawn Grass Cost in Pakistan | American, Dhaka & Korean Grass',
    desc: 'Lawn grass cost in Pakistan: American (Bermuda), Fine Dhaka and Korean (Zoysia) grass compared, supply-only vs installed work, and how to choose.',
    badge: '🌱 Grass Guide', h1a: 'Lawn Grass Cost', h1b: 'in Pakistan',
    lead: 'American, Dhaka ya Korean grass: kaun si grass kis kaam ki hai, supply aur installation me kya farq hai, aur aap ke lawn ke liye konsi theek hai.',
    image: 'images/projects/carpet-grass-turf.jpg',
    table: { head: ['Grass', 'Installed scope (The Living Garden)', 'Best for'], rows: [
      ['American Bermuda', 'Installed, cost set by lawn area', 'Full sun, heavy use, farmhouses'],
      ['Fine Dhaka', 'Installed, cost set by lawn area', 'Soft formal front lawns'],
      ['Royal Zoysia (Korean)', 'Installed, cost set by lawn area', 'Dense carpet, less mowing, light shade']
    ]},
    sections: [
      { h: 'Why installed work costs more than grass supply', p: ['Property portals list supply-only grass prices, which cover the grass alone and are usually much lower. Installed work also covers removing old soil and debris, adding sweet soil and compost, leveling with a drainage slope, laying, rolling and first watering. Bad soil prep is the main reason new lawns fail.'] },
      { h: 'Which grass should you buy?', list: ['Full sun and kids or pets: American Bermuda', 'Neat front lawn with regular mowing: Fine Dhaka', 'Light shade or low mowing: Korean (Zoysia)', 'Salty water near the coast (Karachi): Paspalum or salt-tolerant Bermuda', 'Deep shade: ground covers or paving instead of grass'] },
      { h: 'Best time to lay grass', p: ['Late February to April and late summer to early autumn are the best windows. Grass laid in peak winter roots slowly because warm-season grasses go dormant.'] }
    ],
    faqs: [
      { q: 'Korean grass ka kharcha kitna hai?', a: 'Market me Korean (Zoysia) grass aksar sirf supply ke taur par bikti hai, jis me installation shamil nahi hota. Hamara installed cost mitti ki tayyari, lawn ke area aur leveling par depend karta hai.' },
      { q: 'Which grass is cheapest to maintain?', a: 'Once established, Zoysia needs the least mowing. Bermuda is the toughest under heat and foot traffic but needs frequent mowing in summer.' }
    ],
    sources: [['Graana: Lawn grass in Pakistan', 'https://graana.com/blog/lawn-grass'], ['Zameen: Types of lawn grass in Pakistan', 'https://www.zameen.com/blog/types-lawn-grass-pakistan.html']],
    services: ['lawn-grass-installation', 'irrigation-sprinkler-systems', 'garden-maintenance']
  },

  // ---------- NICHE SERVICE KEYWORDS ----------
  {
    slug: 'artificial-grass-installation', kw: 'artificial grass Lahore / artificial grass price Pakistan / rooftop artificial grass',
    title: 'Artificial Grass in Lahore: Cost Factors & Installation',
    desc: 'Artificial grass installation in Lahore, Islamabad, Karachi and across Pakistan for rooftops, balconies, play areas and shaded lawns, with proper base, drainage and edging.',
    badge: '🟩 Artificial Turf', h1a: 'Artificial Grass', h1b: 'Installation',
    lead: 'Jahan asli grass nahi lag sakti (chhat, balcony, ghani chhaon, kam paani) wahan artificial grass behtar option hai. Hum sahi base aur drainage ke saath lagate hain.',
    image: 'images/projects/rooftop-terrace.jpg',
    sections: [
      { h: 'Where artificial grass makes sense', list: ['Rooftops and terraces where weight and seepage matter', 'Balconies and small courtyards', 'Deep-shade areas where real grass fails', 'Kids play areas and pet zones', 'Low-water sites, especially in Karachi'] },
      { h: 'How we install it', list: ['Clean and level the base; on soil, compacted crush base', 'On roofs, protect the waterproofing and keep drains open', 'Weed membrane on soil areas', 'Turf rolled out with joins hidden and glued', 'Edges fixed neatly against beds and walls', 'Infill where the product needs it'] },
      { h: 'Choosing quality', p: ['Pile height, density and UV stability decide how real it looks and how long it lasts in Pakistani sun. Very cheap turf fades and flattens quickly. We help you choose by use: decorative, family use or play area.'] },
      { h: 'Real or artificial?', p: ['Hum jahan mumkin ho asli grass ka mashwara dete hain, kyun ke woh thandak deti hai aur zyada natural lagti hai. Artificial grass is best where real grass cannot thrive.'] },
      { h: 'What decides the price in Lahore and Islamabad', list: ['Total area and shape, including cut-outs and corners', 'Base work: clean soil with compacted crush, or protecting an existing roof', 'Turf quality: pile height, density and UV stability', 'Infill, edging and joins', 'Drainage slope and how materials reach the roof or upper floor', 'Site visit to measure, because every site is different'] }
    ],
    faqs: [
      { q: 'Artificial grass ka kharcha kis par depend karta hai?', a: 'Quality (pile height, density, UV protection) aur area par depend karta hai. Supplier ki listed rate aksar sirf turf ki supply hoti hai; installation aur base ka kaam alag hota hai. Hum aapke location aur requirements ke hisab se scope tay karte hain.' },
      { q: 'Does artificial grass get hot?', a: 'Yes, it can get hot in direct summer sun. Lighter colours, shade from pergolas and a quick water spray help. This is why we prefer real grass for big sunny lawns.' },
      { q: 'Lahore aur Islamabad me artificial grass ka cost kis par depend karta hai?', a: 'Area, base ka kaam (zameen ya chhat), turf ki quality (pile height, density, UV), infill, edging aur site tak saman pahunchne ka access sab rate ko asar karte hain. Hum scope saaf karte hain, taake aap ko pata ho ke paisa kis kaam par lag raha hai.' }
    ],
    sources: [['Graana: Artificial grass in Karachi', 'https://www.graana.com/blog/premium-artificial-grass-in-karachi-elevate-your-space/']],
    services: ['rooftop-terrace-gardens', 'pergolas-gazebos', 'lawn-grass-installation']
  },
  {
    slug: 'gardener-mali-service', kw: 'mali service Lahore / gardener service Islamabad / lawn maintenance',
    title: 'Professional Gardener (Mali) Service | Lawn & Garden Maintenance Plans',
    desc: 'Gardener (mali) service and monthly garden maintenance plans for homes, farmhouses and offices in Lahore, Islamabad and across Pakistan.',
    badge: '✂️ Mali Service', h1a: 'Professional Gardener', h1b: '(Mali) Service',
    lead: 'Har hafte ya mahine mali team: grass cutting, edging, khaad, pruning, keeray ka ilaj aur sprinkler checks, ek fixed plan ke saath.',
    image: 'images/projects/ficus-hedge-retaining.jpg',
    sections: [
      { h: 'What our gardeners do', list: ['Mowing and edging on schedule', 'Weeding beds and lawn', 'Seasonal fertiliser and compost', 'Hedge trimming and shrub pruning', 'Pest and fungus treatment', 'Watering and sprinkler timer adjustment', 'Seasonal flower changes'] },
      { h: 'Plans', list: ['Weekly visits for lawns in the growing season', 'Fortnightly or monthly visits for smaller gardens', 'Farmhouse plans with a dedicated team', 'Annual contracts for offices, schools and societies'] },
      { h: 'Why a managed service beats a casual mali', p: ['Ek team calendar ke hisab se kaam karti hai: kab khaad deni hai, kab scarify karna hai, garmi aur sardi me paani kaise badalna hai. You get consistent results and one number to call.'] }
    ],
    faqs: [
      { q: 'Mali service ka monthly kharcha kitna hai?', a: 'Garden ke size aur visits ki tadaad par depend karta hai. Monthly plan aapki zaroorat ke hisab se diya jata hai.' },
      { q: 'Do you bring your own tools and mowers?', a: 'Yes. The team brings mowers, trimmers and tools. Fertiliser and plant replacements are charged as agreed in the plan.' }
    ],
    services: ['garden-maintenance', 'irrigation-sprinkler-systems', 'lawn-grass-installation']
  },

  // ---------- FARMHOUSE KEYWORDS ----------
  {
    slug: 'farmhouse-landscaping-lahore', kw: 'farmhouse landscaping Lahore / Bedian Road farmhouse garden', city: 'lahore',
    title: 'Farmhouse Landscaping in Lahore | Bedian Road, Raiwind & Barki Road',
    desc: 'Farmhouse landscaping in Lahore: master planning, lawns, palms, driveways, event lawns, water features, irrigation and lighting for Bedian Road, Raiwind and Barki Road farmhouses.',
    badge: '🌳 Lahore Farmhouses', h1a: 'Farmhouse Landscaping', h1b: 'in Lahore',
    lead: 'Bedian Road, Raiwind aur Barki Road ki farmhouses ke liye poori planning: entrance driveway, event lawn, palm avenues, privacy hedges, paani aur raushni.',
    image: 'images/projects/resort-patio.jpg',
    sections: [
      { h: 'Planning a Lahore farmhouse', p: ['Farmhouse plots are large, so the order of work matters. We start with levels and drainage, then irrigation mains, then the big structure of trees, palms and hedges, and finally lawns and decorative areas. This saves money and avoids digging up finished work.'] },
      { h: 'Typical scope', list: ['Entrance and driveway with palm or tree avenue', 'Main event lawn (Bermuda for heavy use)', 'Boundary privacy hedges and windbreak trees', 'Seating pavilions, pergolas and BBQ areas', 'Pool-side planting and paving', 'Rockery waterfall or fountain', 'Sprinkler and drip irrigation from tube-well', 'Driveway, path and tree lighting'] },
      { h: 'Lahore climate notes', list: ['Plan shade for summer events', 'Lay lawns in spring or late summer', 'Use hardy trees: neem, sukh chain, amaltas, date palms', 'Keep event lawns well drained for monsoon'] }
    ],
    areas: ['Bedian Road', 'Raiwind Road', 'Barki Road', 'Burki and Hadyara', 'Lake City surroundings', 'Thokar and Multan Road belt'],
    faqs: [
      { q: 'Farmhouse ke liye konsi grass behtar hai?', a: 'Event lawns aur zyada chalne phirne wali jagah ke liye American Bermuda sab se mazboot hai. Guest seating ke paas chhote formal lawns me Dhaka ya Zoysia lagayi ja sakti hai.' },
      { q: 'Can the work be done in phases?', a: 'Yes. Most farmhouses are done in phases: earthwork, irrigation and trees first, then lawns, then features and lighting.' }
    ],
    services: ['villa-farmhouse-landscaping', 'water-features-fountains', 'landscape-lighting']
  },
  {
    slug: 'farmhouse-landscaping-islamabad', kw: 'farmhouse landscaping Islamabad / Chak Shahzad / Park Road / Gulberg Greens', city: 'islamabad',
    title: 'Farmhouse Landscaping in Islamabad | Chak Shahzad, Park Road & Gulberg Greens',
    desc: 'Farmhouse landscaping in Islamabad for Chak Shahzad, Park Road, Gulberg Greens, Bani Gala and Lehtrar Road: slope leveling, drainage, lawns, terraces, orchards and lighting.',
    badge: '⛰️ Islamabad Farmhouses', h1a: 'Farmhouse Landscaping', h1b: 'in Islamabad',
    lead: 'Islamabad ki farmhouses me dhalwaan zameen, pathar aur barish ka paani bara masla hai. Hum terraces, drainage aur mazboot plants ke saath garden banate hain.',
    image: 'images/projects/zen-japanese-garden.jpg',
    sections: [
      { h: 'Working with slopes and rock', p: ['Many farmhouse plots around Islamabad are sloped or rocky. Instead of forcing one flat lawn, we create terraces with stone retaining walls, steps and level lawn pockets, and plan drainage so monsoon rain does not wash the soil away.'] },
      { h: 'Typical scope', list: ['Terracing and stone retaining walls', 'Drainage channels and soak pits', 'Main lawn and view terraces', 'Fruit orchard and kitchen garden areas', 'Pergolas and outdoor lounges with views', 'Drip irrigation from bore or storage', 'Path and landscape lighting'] },
      { h: 'Islamabad climate notes', list: ['Choose plants that handle winter cold and frost', 'Plant most trees in spring or monsoon', 'Expect more rain than Lahore: drainage first', 'Check bore water quality before drip lines'] }
    ],
    areas: ['Chak Shahzad', 'Park Road', 'Gulberg Greens', 'Bani Gala', 'Lehtrar Road', 'Simly Dam Road', 'Bhara Kahu side'],
    faqs: [
      { q: 'Pahari ya dhalwaan plot par lawn kaise banta hai?', a: 'Plot ko terraces me taqseem kiya jata hai, pathar ki deewaron se mitti roki jati hai aur har terrace par level lawn ya beds banaye jate hain. Drainage pehle tay hoti hai.' },
      { q: 'Which grass suits Islamabad farmhouses?', a: 'Bermuda in sunny areas and Zoysia in lightly shaded ones. Both go dormant in cold winters and green up in spring.' }
    ],
    services: ['villa-farmhouse-landscaping', 'hardscape-paving', 'irrigation-sprinkler-systems']
  },

  // ---------- AREA KEYWORDS ----------
  {
    slug: 'landscaping-dha-lahore', kw: 'landscaping DHA Lahore / lawn design DHA / garden DHA Phase 6', city: 'lahore',
    title: 'Landscaping in DHA Lahore | Lawns & Gardens for Phase 1–9, Prism & Raya',
    desc: 'Landscaping in DHA Lahore for 5 marla to 2 kanal homes in Phase 1–9, Prism and Raya: front lawns, back gardens, rooftops, sprinklers and lighting. Project discussion.',
    badge: '📍 DHA Lahore', h1a: 'Landscaping in', h1b: 'DHA Lahore',
    lead: 'DHA Phase 1 se 9, Prism aur Raya ke gharon ke liye front lawn, back garden, rooftop aur boundary greening, DHA ke design ke mutabiq.',
    image: 'images/projects/villa-landscaping.jpg',
    sections: [
      { h: 'What DHA homes usually need', list: ['Front lawn that matches the house elevation', 'Car porch edges and planters', 'Back garden with seating or BBQ corner', 'Boundary hedges for privacy', 'Rooftop or terrace garden', 'Sprinklers and warm lighting'] },
      { h: 'New houses vs older houses', p: ['Naye ghar (Phase 6 se 9, Prism, Raya) me aksar mitti me construction ka malba hota hai, is liye pehle mitti badalna aur leveling zaroori hai. Older phases often have mature trees and shade, so lawn type and plant choice must suit lower light.'] },
      { h: 'Good to know', list: ['Coordinate with your contractor before boundary and porch finishing', 'Lay sprinkler pipes before grass', 'Choose Zoysia or ground covers for shaded front lawns', 'Plan lighting points before final paving'] }
    ],
    areas: ['Phase 1 – 4', 'Phase 5 & 6', 'Phase 7 & 8', 'Phase 9 Prism', 'Phase 9 Town', 'DHA Raya', 'DHA Rahbar (Phase 11)'],
    faqs: [
      { q: 'DHA Lahore me 1 kanal front lawn ka kitna kharcha hai?', a: 'Kharcha lawn ke area, mitti ki tayyari aur kitne kaam (palms, beds, lighting) shamil hain us par depend karta hai. Sirf front lawn ho to scope chhota hota hai. Cost project ke scope ke hisab se tay hota hai.' },
      { q: 'Do you work on DHA rooftops?', a: 'Yes. Rooftop gardens in DHA are built with waterproofing checks, drainage and lightweight planters.' }
    ],
    services: ['lawn-grass-installation', 'rooftop-terrace-gardens', 'landscape-lighting']
  },
  {
    slug: 'landscaping-bahria-town-lahore', kw: 'landscaping Bahria Town Lahore / garden Bahria Orchard', city: 'lahore',
    title: 'Landscaping in Bahria Town Lahore & Bahria Orchard | Lawns, Rooftops & Care',
    desc: 'Landscaping in Bahria Town Lahore and Bahria Orchard: front lawns, back gardens, rooftop gardens, vertical gardens, sprinklers and monthly maintenance.',
    badge: '📍 Bahria Town Lahore', h1a: 'Landscaping in', h1b: 'Bahria Town Lahore',
    lead: 'Bahria Town aur Bahria Orchard ke 5 marla se 1 kanal gharon ke liye lawn, rooftop, vertical garden aur mali service.',
    image: 'images/projects/rooftop-terrace.jpg',
    sections: [
      { h: 'Popular requests in Bahria', list: ['Compact front lawns for 5 to 10 marla homes', 'Rooftop seating gardens', 'Vertical green walls on boundary walls', 'Low-maintenance gravel and planter designs', 'Monthly gardener plans'] },
      { h: 'Small plot, big impact', p: ['Chhote plots me har foot qeemti hai. We use slim planters, vertical gardens, a neat lawn strip and one focal tree or palm so the house looks green without crowding the porch.'] }
    ],
    areas: ['Bahria Town sectors A to F', 'Bahria Orchard', 'Bahria Nasheman', 'Nearby: Lake City, Valencia, Wapda Town'],
    faqs: [
      { q: '5 marla ghar me garden kaise banayen?', a: 'Chhote ghar me patli lawn strip, gamle, ek vertical garden aur ek focal plant kaafi hota hai. Kharcha scope par depend karta hai, is liye cost project ke hisab se tay hota hai.' },
      { q: 'Do you provide monthly maintenance in Bahria Town?', a: 'Yes, weekly, fortnightly or monthly gardener plans are available.' }
    ],
    services: ['vertical-gardens', 'rooftop-terrace-gardens', 'garden-maintenance']
  },
  {
    slug: 'landscaping-gulberg-model-town-lahore', kw: 'landscaping Gulberg Lahore / Model Town garden renovation', city: 'lahore',
    title: 'Garden Landscaping in Gulberg, Model Town & Cantt Lahore | Renovation',
    desc: 'Garden design and renovation for older homes in Gulberg, Model Town, Cantt and Shadman Lahore: reviving lawns, working with mature trees, shade planting and new hardscape.',
    badge: '📍 Central Lahore', h1a: 'Garden Renovation in', h1b: 'Gulberg & Model Town',
    lead: 'Purane gharon ke bare lawn aur purane darakht: hum garden ko naya bana dete hain, darakhton ko bachate hue.',
    image: 'images/projects/cobblestone-walkway.jpg',
    sections: [
      { h: 'Renovating mature gardens', list: ['Reviving tired or patchy lawns', 'Shade-tolerant grass and ground covers under big trees', 'Tree pruning and crown lifting for light', 'Replacing broken paths with natural stone', 'Adding irrigation to an existing garden', 'New lighting for evenings'] },
      { h: 'Keep the trees, fix the light', p: ['Bare darakht kaatne ke bajaye hum unki neeche wali shakhen halki karte hain taake lawn tak dhoop pohanche. Where grass still struggles, we use ground covers, gravel or paving designs that look intentional.'] }
    ],
    areas: ['Gulberg I – V', 'Model Town', 'Cantt', 'Shadman', 'Garden Town', 'Faisal Town', 'Johar Town'],
    faqs: [
      { q: 'Bare darakhton ke neeche grass kyun nahi lagti?', a: 'Zyada chhaon aur darakhton ki jaron ka paani lene ki wajah se. Halki pruning, Zoysia ya ground cover is ka hal hai.' },
      { q: 'Can you renovate only part of the garden?', a: 'Yes, we can redo the lawn, paths or lighting separately within an overall plan.' }
    ],
    services: ['landscape-design', 'hardscape-paving', 'garden-maintenance']
  },
  {
    slug: 'landscaping-dha-islamabad', kw: 'landscaping DHA Islamabad / garden design DHA Phase 2', city: 'islamabad',
    title: 'Landscaping in DHA Islamabad | Lawns, Terraces & Gardens Phase 1–5',
    desc: 'Landscaping in DHA Islamabad Phase 1 to 5: lawns, sloped-plot terracing, drainage, rooftop gardens and lighting suited to Islamabad\'s rain and winters.',
    badge: '📍 DHA Islamabad', h1a: 'Landscaping in', h1b: 'DHA Islamabad',
    lead: 'DHA Islamabad ke gharon ke liye lawn, terraces aur drainage, Islamabad ki barish aur sardi ko dekhte hue.',
    image: 'images/projects/swimming-pool-garden.jpg',
    sections: [
      { h: 'What matters in DHA Islamabad', list: ['Drainage for heavy rain', 'Leveling or terracing on uneven plots', 'Grass that recovers after cold winters', 'Plants that handle frost', 'Rooftop gardens with proper waterproofing'] },
      { h: 'Our approach', p: ['Har plot ki level aur paani ke bahao ko pehle dekha jata hai. Then we lay drainage and irrigation, improve the soil, and plant species that handle both summer heat and winter cold.'] }
    ],
    areas: ['DHA Phase 1', 'DHA Phase 2', 'DHA Phase 3', 'DHA Phase 4', 'DHA Phase 5', 'DHA Valley'],
    faqs: [
      { q: 'Islamabad me sardi me grass ka kya hota hai?', a: 'Bermuda aur Dhaka sardi me dormant ho kar halki peeli parti hain aur bahar me dobara hari ho jati hain. Sardi me paani kam dena chahiye.' },
      { q: 'Do you serve DHA Islamabad from Lahore?', a: 'We take projects across Pakistan, including Islamabad and Rawalpindi. Share your location and requirements on WhatsApp or call +92 309 4720705 to discuss your project.' }
    ],
    services: ['lawn-grass-installation', 'hardscape-paving', 'irrigation-sprinkler-systems']
  },
  {
    slug: 'landscaping-bahria-town-islamabad', kw: 'landscaping Bahria Town Islamabad Rawalpindi / Bahria Enclave garden', city: 'islamabad',
    title: 'Landscaping in Bahria Town Islamabad, Rawalpindi & Bahria Enclave',
    desc: 'Landscaping in Bahria Town Islamabad and Rawalpindi (Phase 1–8) and Bahria Enclave: lawns, terraces on slopes, rooftops, vertical gardens and maintenance.',
    badge: '📍 Bahria Town Isb/Rwp', h1a: 'Landscaping in', h1b: 'Bahria Town Islamabad',
    lead: 'Bahria Town Phase 1 se 8 aur Bahria Enclave ke gharon ke liye lawn, dhalwaan par terraces, rooftop aur mali service.',
    image: 'images/projects/pergola-gazebo.jpg',
    sections: [
      { h: 'Common needs', list: ['Lawns on uneven or sloped plots', 'Retaining walls and steps', 'Rooftop seating with pergola', 'Vertical gardens on boundary walls', 'Drip irrigation where water supply is irregular', 'Monthly gardener plans'] },
      { h: 'Water-wise by design', p: ['Kuch ilaqon me paani ki supply be-qaida hoti hai. Timers, drip lines, mulching and hardy plants keep the garden alive through dry spells.'] }
    ],
    areas: ['Phase 1 – 6', 'Phase 7 & 8', 'Bahria Enclave', 'Safari Villas', 'Nearby: DHA Phase 1 & 2, Gulraiz'],
    faqs: [
      { q: 'Bahria Enclave ke dhalwaan plots par lawn ho sakta hai?', a: 'Ji haan, terraces aur retaining walls ke saath level lawn pockets banaye jate hain, aur drainage pehle tay ki jati hai.' },
      { q: 'Do you install drip irrigation with water tanks?', a: 'Yes. Drip systems can run from an overhead or underground tank with a small pump and timer.' }
    ],
    services: ['hardscape-paving', 'irrigation-sprinkler-systems', 'garden-maintenance']
  },
  {
    slug: 'landscaping-dha-karachi-clifton', kw: 'landscaping DHA Karachi / Clifton garden / coastal garden Karachi', city: 'karachi',
    title: 'Landscaping in DHA Karachi & Clifton | Salt-Tolerant Coastal Gardens',
    desc: 'Coastal landscaping in DHA Karachi and Clifton: salt-tolerant grass and plants, soil improvement, water-wise drip irrigation, rooftop and courtyard gardens.',
    badge: '📍 DHA & Clifton Karachi', h1a: 'Coastal Gardens in', h1b: 'DHA Karachi & Clifton',
    lead: 'Samandar ke qareeb namkeen hawa, ret wali mitti aur khara paani: hum aise plants aur grass chunte hain jo DHA aur Clifton me tik sakein.',
    image: 'images/projects/water-fountain.jpg',
    sections: [
      { h: 'Gardening by the sea', p: ['Homes close to the sea in DHA and Clifton face salt-laden wind, sandy or saline soil and often brackish water. Gardens succeed here with soil improvement, salt-tolerant species and careful watering.'] },
      { h: 'What we use', list: ['Paspalum or salt-tolerant Bermuda for lawns', 'Sweet soil and organic matter to improve sandy soil', 'Windbreak hedges on the sea-facing side', 'Hardy plants: bougainvillea, oleander, date palms, frangipani, coastal succulents', 'Drip irrigation and mulch to save water', 'Smaller lawns with gravel and paving'] }
    ],
    areas: ['DHA Phase 1 – 8', 'Clifton blocks', 'Bath Island', 'Nearby: PECHS, Bahria Town Karachi'],
    faqs: [
      { q: 'Karachi me samandar ke paas konsi grass lagti hai?', a: 'Paspalum aur salt-tolerant Bermuda namkeen paani aur hawa ko behtar bardasht karti hain. Mitti ko behtar karna bhi zaroori hai.' },
      { q: 'How can I save water in a Karachi garden?', a: 'Reduce lawn area, use drip irrigation on timers, mulch beds and choose drought and salt tolerant plants.' }
    ],
    sources: [['Zameen: Home gardening tips for Karachi', 'https://www.zameen.com/blog/home-gardening-tips-karachi-city.html']],
    services: ['lawn-grass-installation', 'irrigation-sprinkler-systems', 'vertical-gardens']
  },

  // ---------- MORE CITIES: AREA KEYWORDS ----------
  {
    slug: 'landscaping-faisalabad-canal-road', kw: 'landscaping Faisalabad / garden design Canal Road / lawn Peoples Colony', city: 'faisalabad',
    title: 'Landscaping in Faisalabad | Canal Road, Peoples Colony, Madina Town & Wapda City',
    desc: 'Landscaping in Faisalabad for Canal Road, Peoples Colony, Madina Town, Susan Road, Wapda City and Citi Housing: lawns, hardscape, rooftops, irrigation and maintenance.',
    badge: '📍 Faisalabad', h1a: 'Landscaping in', h1b: 'Faisalabad',
    lead: 'Faisalabad ke gharon, farmhouses aur factories ke liye lawn, pathways, rooftop aur sprinkler, yahan ki garmi aur paani ko dekhte hue.',
    image: 'images/projects/villa-landscaping.jpg',
    sections: [
      { h: 'Gardens for Faisalabad homes', list: ['Front lawns for 5 marla to 2 kanal homes', 'Back gardens with seating and BBQ corners', 'Rooftop gardens with waterproofing checks', 'Factory and office green belts', 'Canal Road farmhouse landscaping', 'Sprinkler and drip irrigation'] },
      { h: 'Check the water first', p: ['Faisalabad ke kuch ilaqon me boring ka paani khara ho sakta hai. We check water before choosing grass and plants, and use salt-tolerant options where needed.'] },
      { h: 'Industrial and commercial sites', p: ['Faisalabad is an industrial city, and factory frontages, offices and housing schemes need durable, low-maintenance landscaping. We design hardy green belts with efficient irrigation and offer annual maintenance contracts.'] }
    ],
    areas: ['Canal Road', 'Peoples Colony', 'Madina Town', 'Susan Road', 'D Ground', 'Wapda City', 'Citi Housing', 'Jaranwala Road'],
    faqs: [
      { q: 'Faisalabad me lawn banwane ka kharcha kitna hai?', a: 'Kharcha lawn ke area, grass type aur mitti ki tayyari par depend karta hai. Lahore se bahar ke projects me transport shamil ho sakta hai, is liye cost project ke hisab se tay hota hai.' },
      { q: 'Do you landscape factories in Faisalabad?', a: 'Yes. We design and maintain factory frontages, green belts and office grounds, with annual maintenance contracts available.' }
    ],
    services: ['lawn-grass-installation', 'commercial-society-landscaping', 'irrigation-sprinkler-systems']
  },
  {
    slug: 'landscaping-dha-multan', kw: 'landscaping Multan / DHA Multan garden / heat tolerant lawn Multan', city: 'multan',
    title: 'Landscaping in Multan & DHA Multan | Heat-Proof Lawns and Gardens',
    desc: 'Landscaping in Multan and DHA Multan, Bosan Road, Gulgasht and Buch Villas: heat-tolerant lawns, shade trees, windbreak hedges, drip irrigation and maintenance.',
    badge: '📍 Multan', h1a: 'Landscaping in', h1b: 'Multan & DHA Multan',
    lead: 'Multan ki shadeed garmi aur aandhi me bhi hara bhara garden: garmi bardasht karne wali grass, chhaon dene wale darakht aur paani bachane wali drip.',
    image: 'images/projects/resort-patio.jpg',
    sections: [
      { h: 'Designing for extreme heat', list: ['Bermuda or Paspalum lawns for full sun', 'Shade trees on the west and south sides', 'Pergolas over seating areas', 'Windbreak hedges against dust storms', 'Mulched beds and drip irrigation', 'Smaller lawns with stone and gravel zones'] },
      { h: 'Watering that works in Multan', p: ['Garmi me dopahar ka paani zyada tar bhaap ban kar ur jata hai. Water before sunrise, deeply and less often, with timers so it happens every day without fail.'] }
    ],
    areas: ['DHA Multan', 'Bosan Road', 'Gulgasht Colony', 'Cantt', 'Wapda Town', 'Royal Orchard', 'Buch Villas', 'Shershah Road farmhouses'],
    faqs: [
      { q: 'Multan ki garmi me konsi grass zinda rehti hai?', a: 'American Bermuda sab se zyada garmi bardasht karti hai. Khare paani wali jagah par Paspalum behtar hai. Dono ko subah sawere paani dena zaroori hai.' },
      { q: 'Which trees give quick shade in Multan?', a: 'Neem, sukh chain and date palms handle the heat well. Neem and sukh chain give dense shade relatively quickly.' }
    ],
    services: ['lawn-grass-installation', 'pergolas-gazebos', 'irrigation-sprinkler-systems']
  },
  {
    slug: 'landscaping-hayatabad-peshawar', kw: 'landscaping Peshawar / Hayatabad garden / DHA Peshawar lawn', city: 'peshawar',
    title: 'Landscaping in Peshawar | Hayatabad, University Town & DHA Peshawar',
    desc: 'Landscaping in Peshawar for Hayatabad, University Town, DHA Peshawar and Regi Model Town: lawns, terraces, hedges, irrigation and gardens for hot summers and cold winters.',
    badge: '📍 Peshawar', h1a: 'Landscaping in', h1b: 'Peshawar & Hayatabad',
    lead: 'Hayatabad, University Town aur DHA Peshawar ke gharon ke liye lawn aur garden, jo garmi aur sardi dono me khoobsurat rahein.',
    image: 'images/projects/cobblestone-walkway.jpg',
    sections: [
      { h: 'Gardens for Peshawar\'s two seasons', list: ['Grass that recovers after cold winters', 'Frost-tolerant shrubs and hedges', 'Privacy hedges and boundary greening', 'Stone pathways and courtyards', 'Fruit trees and kitchen gardens', 'Tank-fed drip irrigation on timers'] },
      { h: 'Improving hard ground', p: ['Naye sectors me mitti aksar sakht aur kankar wali hoti hai. We remove gravel and debris, add sweet soil and compost, and level the lawn with a drainage slope.'] }
    ],
    areas: ['Hayatabad Phase 1 – 7', 'University Town', 'DHA Peshawar', 'Regi Model Town', 'Cantt', 'Warsak Road'],
    faqs: [
      { q: 'Peshawar me sardi me grass kyun peeli hoti hai?', a: 'Warm-season grasses thand me dormant ho jati hain. Bahar me dhoop aur garmi ke saath dobara hari ho jati hain. Sardi me paani kam dein.' },
      { q: 'Do you take projects in Peshawar?', a: 'Yes. We work across Pakistan. Share your location and requirements on WhatsApp or call +92 309 4720705 to discuss your project.' }
    ],
    services: ['lawn-grass-installation', 'hardscape-paving', 'garden-maintenance']
  },
  {
    slug: 'landscaping-sialkot-cantt', kw: 'landscaping Sialkot / garden Sialkot Cantt / Defence Road lawn', city: 'sialkot',
    title: 'Landscaping in Sialkot | Cantt, Defence Road, Model Town & Citi Housing',
    desc: 'Landscaping in Sialkot for Cantt, Defence Road, Model Town, Paris Road and Citi Housing: lawns with proper drainage, hedges, rooftops, lighting and maintenance.',
    badge: '📍 Sialkot', h1a: 'Landscaping in', h1b: 'Sialkot',
    lead: 'Sialkot me barish zyada hoti hai, is liye hum garden me drainage pehle banate hain, phir lawn aur plants lagate hain.',
    image: 'images/projects/swimming-pool-garden.jpg',
    sections: [
      { h: 'Built for a wetter climate', list: ['Drainage slope under every lawn', 'Raised beds where water collects', 'Fungus-resistant plant choices', 'Strong privacy hedges', 'Garden and facade lighting', 'Office and factory frontages for exporters'] },
      { h: 'Corporate and export-house greening', p: ['Sialkot ke export units aur offices ke liye saaf suthre entrance gardens, green belts aur vertical gardens, annual maintenance ke saath.'] }
    ],
    areas: ['Sialkot Cantt', 'Defence Road', 'Model Town', 'Paris Road', 'Citi Housing Sialkot', 'Sambrial Road'],
    faqs: [
      { q: 'Barish me lawn me paani kyun khara rehta hai?', a: 'Leveling ke waqt drainage slope na dene ki wajah se. Hum lawn ko halka dhalwan dete hain aur zaroorat ho to drain ya soak pit banate hain.' },
      { q: 'Do you landscape offices and factories in Sialkot?', a: 'Yes, including entrance gardens, green belts and annual maintenance.' }
    ],
    services: ['lawn-grass-installation', 'commercial-society-landscaping', 'landscape-lighting']
  },
  {
    slug: 'landscaping-dha-gujranwala', kw: 'landscaping Gujranwala / DHA Gujranwala garden / Citi Housing lawn', city: 'gujranwala',
    title: 'Landscaping in Gujranwala & DHA Gujranwala | Lawns, Rooftops & Care',
    desc: 'Landscaping in Gujranwala for DHA Gujranwala, Citi Housing, Model Town and Satellite Town: lawn installation, rooftops, vertical gardens, sprinklers and maintenance.',
    badge: '📍 Gujranwala', h1a: 'Landscaping in', h1b: 'Gujranwala',
    lead: 'DHA Gujranwala, Citi Housing aur Model Town ke naye aur purane gharon ke liye lawn, rooftop aur garden care.',
    image: 'images/projects/carpet-grass-turf.jpg',
    sections: [
      { h: 'What Gujranwala homes need', list: ['New-house lawns with proper soil replacement', 'Front gardens matched to the elevation', 'Rooftop seating gardens', 'Vertical gardens on boundary walls', 'Sprinklers and lighting', 'Monthly maintenance plans'] },
      { h: 'New schemes, new soil', p: ['DHA aur Citi Housing ke naye plots me upar ki mitti ke neeche aksar malba hota hai. Grass lagane se pehle yeh nikalna aur sweet soil dalna lawn ki umar barhata hai.'] }
    ],
    areas: ['DHA Gujranwala', 'Citi Housing', 'Model Town', 'Satellite Town', 'Peoples Colony', 'Wapda Town', 'GT Road farmhouses'],
    faqs: [
      { q: 'Gujranwala ke liye project kaise shuru karein?', a: 'Lahore se qareeb hone ki wajah se Gujranwala ke projects ke liye rabta aasan hai.' },
      { q: 'Which grass is best in Gujranwala?', a: 'Bermuda for sunny lawns and heavy use, Dhaka for soft front lawns, and Zoysia for lightly shaded areas.' }
    ],
    services: ['lawn-grass-installation', 'rooftop-terrace-gardens', 'vertical-gardens']
  },
  {
    slug: "korean-grass-price-pakistan", kw: "korean grass price",
    title: "Korean Grass Cost in Pakistan | Zoysia Cost Factors",
    desc: "Korean (Zoysia) grass cost in Pakistan: supply-only listings vs installed work with soil preparation, where it works in Lahore and Islamabad, and care.",
    badge: "🌱 Grass Cost", h1a: "Korean Grass Cost", h1b: "in Pakistan",
    lead: "Korean (Zoysia) grass: market me aksar sirf supply bikti hai, aur hamara installed kaam (mitti ki tayyari samet) lawn ke area aur site ke hisab se tay hota hai. Final cost project ke scope ke hisab se tay hota hai.",
    image: "images/projects/royal-bermuda-turf.jpg",
    sections: [{"h": "Why supply and installed rates differ", "p": ["Supply rate sirf ghaas ka hota hai. Installed rate me purani ghaas ya malba hatana, leveling, mitti aur khaad, lagana aur pehli watering shamil hoti hai. Exact items scope me likhe jate hain."]}, {"h": "When Korean grass is a good choice", "list": ["Dense, carpet-like front lawn", "Less mowing than Bermuda", "Lawns with light shade", "Homes where heavy play is not the main use"]}, {"h": "What changes your final price", "list": ["Lawn area in square feet", "Current soil and level", "Drainage work", "Water source and sprinkler lines", "Distance and site access"]}],
    faqs: [{"q": "Korean grass ya American Bermuda, kaun sa behtar?", "a": "Poori dhoop aur bachon ke khelne wale lawn ke liye Bermuda behtar hai. Kam mowing aur ghane, naram lawn ke liye Korean (Zoysia)."}, {"q": "Can Korean grass grow in shade?", "a": "It tolerates light shade better than Bermuda, but heavy shade is not suitable for any lawn grass."}, {"q": "Lahore me Korean grass kab lagayen?", "a": "Garam mausam me lagane se jaldi jamti hai: spring se monsoon tak. Sakht sardi me growth ruk jati hai."}],
    services: ["lawn-grass-installation", "irrigation-sprinkler-systems", "garden-maintenance"]
  },
  {
    slug: "sprinkler-system-price-pakistan", kw: "sprinkler system price in pakistan",
    title: "Sprinkler System Cost in Pakistan | What Affects Cost",
    desc: "Sprinkler system cost in Pakistan: what changes the cost of home lawn systems, pop-up vs drip irrigation, and what to check before buying.",
    badge: "💧 Irrigation Cost", h1a: "Sprinkler System Cost", h1b: "in Pakistan",
    lead: "Standard home lawn ke liye automatic sprinkler system ka cost lawn ke size, heads ki tadaad, pump aur pipe run par depend karta hai. Final cost project ke scope ke hisab se tay hota hai.",
    image: "images/projects/turf-maintenance.jpg",
    sections: [{"h": "What decides the cost", "list": ["Lawn size and shape", "Number of pop-up heads and zones", "Existing pump pressure and tank", "Pipe length and digging", "Timer or manual control"]}, {"h": "Pop-up sprinklers or drip?", "p": ["Pop-up sprinklers lawn ke liye hain. Drip lines beds, hedges, pots aur rooftop planters ke liye behtar hain kyun ke paani seedha jarr tak jata hai. Aksar ghar me dono ek saath lagte hain."]}, {"h": "Install before the grass", "p": ["Pipes ghaas lagane se pehle bichhaye jayen to lawn dobara khodna nahi parta."]}],
    faqs: [{"q": "Kya sprinkler system purane lawn me lag sakta hai?", "a": "Ji haan. Narrow trenches bana kar pipes lagayi ja sakti hain aur ghaas dobara bitha di jati hai."}, {"q": "Do I need a new pump?", "a": "Not always. The site visit checks pressure and flow first, then we say whether your current pump is enough."}],
    services: ["irrigation-sprinkler-systems", "lawn-grass-installation", "garden-maintenance"]
  },
  {
    slug: "gazebo-pergola-price-pakistan", kw: "gazebo price in pakistan / pergola price",
    title: "Gazebo & Pergola Cost in Pakistan | What Decides the Cost",
    desc: "What decides gazebo and pergola price in Pakistan: size, wood or steel, roofing, foundation and site. How the cost is worked out in Lahore and Islamabad.",
    badge: "🏡 Cost Guide", h1a: "Gazebo & Pergola", h1b: "Cost Guide",
    lead: "Gazebo ya pergola ki koi ek fixed price nahi hoti: size, material, chhat aur foundation se rate banta hai. Cost project ke scope ke hisab se tay hota hai.",
    image: "images/projects/pergola-gazebo.jpg",
    sections: [{"h": "Pergola or gazebo?", "p": ["Pergola ki chhat khuli slats wali hoti hai aur halka saya deti hai. Gazebo ki poori chhat hoti hai aur barish me bhi baitha ja sakta hai, is liye aam tor par us par material zyada lagta hai."]}, {"h": "What changes the price", "list": ["Size and height", "Steel, treated wood or a mix", "Roof type: slats, sheet, shingles or fabric", "Foundation on soil, paving or rooftop", "Lighting, fans, seating and paint finish"]}, {"h": "Before you order", "list": ["Ask for a drawing with sizes", "Check the steel gauge or wood type in writing", "Ask how posts are anchored", "Plan wiring before the floor is finished"]}],
    faqs: [{"q": "Lakri ya steel, kaun sa behtar?", "a": "Steel kam maintenance mangta hai; lakri garam aur qudrati lagti hai lekin waqtan fa waqtan polish ya treatment chahiye."}, {"q": "Can a pergola go on a rooftop?", "a": "Yes, after checking the slab load and waterproofing. Anchoring must not break the waterproof layer."}],
    services: ["hardscape-paving", "rooftop-terrace-gardens", "landscape-design"]
  },
  {
    slug: "landscaping-johar-town-wapda-town-lahore", kw: "landscaping Johar Town / Wapda Town Lahore", city: 'lahore',
    title: "Landscaping in Johar Town & Wapda Town Lahore",
    desc: "Landscaping in Johar Town and Wapda Town, Lahore: small-lawn design, rooftop gardens, sprinklers, vertical greenery and garden maintenance. Project discussion.",
    badge: "📍 Johar Town & Wapda Town", h1a: "Landscaping in", h1b: "Johar Town Lahore",
    lead: "Johar Town aur Wapda Town ke 5 se 10 marla gharon ke liye chhote lawn, rooftop aur boundary wall greenery jo kam jagah me achi lage.",
    image: "images/projects/carpet-grass-turf.jpg",
    sections: [{"h": "What works in smaller plots", "list": ["One clean lawn panel with a paved edge", "Vertical garden on a boundary wall", "Planters near the porch", "Rooftop sitting corner", "Drip lines for pots and beds"]}, {"h": "Lahore heat and smog", "p": ["Garmi me subah paani dein. Sardi ke smog me patton par jami gard ko halki spray se dhona paudon ko sehatmand rakhta hai."]}],
    faqs: [{"q": "5 marla ghar me lawn banta hai?", "a": "Ji haan. Chhota lawn, ek side par bed aur deewar par greenery kam jagah ko bara dikhati hai."}, {"q": "Do you offer monthly maintenance in Johar Town?", "a": "Yes. Mowing, trimming, feeding and pest checks can be arranged as a monthly plan."}],
    services: ["lawn-grass-installation", "vertical-gardens", "garden-maintenance"]
  },
  {
    slug: "landscaping-f-e-sectors-islamabad", kw: "landscaping F-6 F-7 F-10 F-11 E-11 Islamabad", city: 'islamabad',
    title: "Landscaping in F & E Sectors Islamabad | Lawns and Terraces",
    desc: "Landscaping in Islamabad F and E sectors: lawn renovation, drainage, terraces, winter-hardy planting, rooftop gardens and maintenance. Project discussion.",
    badge: "📍 F & E Sectors", h1a: "Landscaping in", h1b: "F and E Sectors Islamabad",
    lead: "F-6, F-7, F-8, F-10, F-11 aur E-11 ke gharon ke liye lawn ki nayi shakl, drainage aur aise paude jo barish aur sardi dono jhel sakein.",
    image: "images/projects/villa-landscaping.jpg",
    sections: [{"h": "What to check first", "list": ["Where rain water goes", "Shade from mature trees", "Uneven level near boundary walls", "Old soil compaction"]}, {"h": "Renovating an old lawn", "p": ["Purane lawn me sirf nayi ghaas lagana kaafi nahi hota. Pehle level, drainage aur mitti theek ki jati hai, phir shade ke hisaab se ghaas ya ground cover chuna jata hai."]}],
    faqs: [{"q": "Barre darakhton ke neeche ghaas kyun nahi ugti?", "a": "Kam dhoop aur jarron ke paani ke muqable ki wajah se. Aise hisson me shade-loving paude, mulch ya paving behtar hain."}, {"q": "Do you work in Islamabad from Lahore?", "a": "We take projects in Islamabad and Rawalpindi. Share your location and requirements on WhatsApp or call +92 309 4720705 to discuss your project."}],
    services: ["landscape-design", "lawn-grass-installation", "garden-maintenance"]
  },
];
