// Your wishlist. Edit prices, links and descriptions here.
// To add an item, copy one entry, paste it before the final ];, and change its fields.
//
//   name   shown on the tile
//   price  shown on the tile and in the panel, e.g. "~R900"
//   tags   any of: saving, birthday, someday, treat
//   img    optional photo path, e.g. "images/pan.png". Without it, the emoji and colours (a, b) are shown.
//   store  text on the link button   url  where the button goes
//   desc   description shown when the tile is opened

const ITEMS=[
 {name:"Tissot Gentleman Powermatic Open Heart",price:"~R24,200",tags:["someday"],emoji:"⌨️",a:"#1d2b53",b:"#7e2553",store:"Tissot",url:"https://www.tissotwatches.com/en-za",desc:"My favourite watch - a long time goal",img:"images/tissot.png"},
 {name:"USB bracelet",price:"~R1,500",tags:["saving"],emoji:"📷",a:"#3a2a1a",b:"#b5651d",store:"Amazon",url:"https://amazon.co.za",desc:"Useful, accessible, unforgettable.", img:"images/usb.png"},
 {name:"KingBank 32GB Memory",price:"~R11,500",tags:["saving", "sale"],emoji:"☕",a:"#53193d",b:"#693718",store:"Wootware",url:"https://www.wootware.co.za",desc:"DDR5-6000 CL28 ULL Profile", img:"images/ram.png"},
 {name:"Gigabyte Z790 Motherboard",price:"~R4,000",tags:["saving"],emoji:"🥾",a:"#14301f",b:"#3f7d4e",store:"Wootware",url:"https://www.wootware.co.za",desc:"Intel GA-Z790-EAGLE Z790 EAGLE DDR5 ATX Motherboard", img:"images/motherboard.png"},
 {name:"FIIO FT1 Headphones",price:"~R3,000",tags:["saving"],emoji:"🎧",a:"#1a1a3a",b:"#5a4fcf",store:"Wootware",url:"https://www.wootware.co.za",desc:"Hi-Res Closed Back Over-Ear Wooden Shell Dynamic Headphones.", img:"images/headphones.png"},
 {name:"Laptop CPU Cooling Fan",price:"~R400",tags:["saving", "sale"],emoji:"📖",a:"#2a584e",b:"rgb(213, 240, 92)",store:"Takealot",url:"https://www.takealot.com",desc:"Dell Replacement CPU Cooling Fan - Inspiron 3580 | 0FX0M0 ", img:"images/fan.png"},
 {name:"Loafers",price:"~R1,400",tags:["birthday"],emoji:"🍳",a:"#1b1b1b",b:"#913838",store:"Woolworths",url:"https://www.woolworths.co.za",desc:"Leather Penny Loafers - Black, Size 9,10,11", img:"images/loafers.png"},
 {name:"Flipflops",price:"~R180",tags:["birthday", "sale"],emoji:"🌸",a:"#4a1730",b:"#d1457a",store:"Boardriders",url:"https://boardriders.co.za",desc:"Billabong Men's All Day 2.0 Flip Flop - Brown", img:"images/flipflop.png"},
 {name:"Dark Shift Lockpick set",price:"~R1,150",tags:["birthday", "saving"],emoji:"🌸",a:"#7723ff",b:"#441642",store:"Hobby Lockpicking",url:"https://hobbylockpicking.co.za/product/sparrows-dark-shift/",desc:"", img:"images/picks.png"},
 {name:"Solder",price:"~R1,150",tags:["birthday", "saving"],emoji:"🌸",a:"#7723ff",b:"#441642",store:"Hobby Lockpicking",url:"https://hobbylockpicking.co.za/product/sparrows-dark-shift/",desc:"", img:"images/picks.png"},
 {name:"Isopropyl Alcohol",price:"~R200",tags:["birthday"],emoji:"🌸",a:"#15a4dd",b:"#fafafa",store:"Takealot",url:"https://www.takealot.com/iso99-99-isopropyl-alcohol-1l-pump-measure-bottle/PLID104455507?gclsrc=aw.ds&gad_source=1&gad_campaignid=20031490687&gclid=Cj0KCQiA2rTYBhDKARIsAG12UakH5Boz_quxzhx95PV9zSM7b3wtOAoj_jJkb2ZI-Xgpp06yqffvLhMaAibSEALw_wcB",desc:"90+ % Isopropyl Alcohol - 1L", img:"images/alcohol.png"},
 {name:"Electronics station",price:"~R400",tags:["birthday", "treat"],emoji:"🌸",a:"#ff6123",b:"#968c95",store:"Takealot",url:"https://www.takealot.com/table-soldering-helping-hands-with-alligator-clip-magnifier-for/PLID91020762",desc:"Nice-to-have. Useful for the soldering I sometimes do.", img:"images/clips.png"},
 //{name:"Outer Wilds/Project Hail Mary Mousepad"}
 //{name:"Ring of Barahir Replica"}
];
