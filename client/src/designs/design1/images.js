const CDN = 'https://d3h1yom8coubmj.cloudfront.net/content/design1/images';

export function imageUrl(file) {
  return `${CDN}/${file}`;
}

const SHARED = 'https://d3h1yom8coubmj.cloudfront.net/content/images';

export const TOOL_ICONS = {
  Gift: imageUrl('ico/wrapped_gift_color.svg'),
  'Contact Us': imageUrl('ico/contact-us.svg'),
  'Gift Point': `${SHARED}/gift_point.png`,
  'Promo Code': `${SHARED}/promo_code.png`,
  Affiliate: `${SHARED}/affiliate.png`,
};

export const NAV_ICONS = {
  'Hot Game': imageUrl('ico/fire_color.svg'),
  'Live Casino': imageUrl('ico/game_die_color.svg'),
  Slots: imageUrl('ico/slot_machine_color.svg'),
  Sports: imageUrl('ico/basketball_color.svg'),
  Lottery: imageUrl('ico/lottery-01.svg'),
  Number: imageUrl('ico/number-01.svg'),
  Poker: imageUrl('ico/poker-01.svg'),
  Crash: imageUrl('ico/crash.png'),
  Arcade: imageUrl('ico/joystick_color.svg'),
  Cockfight: imageUrl('ico/cockfight-01.svg'),
  Promotions: imageUrl('ico/confetti_ball_color.svg'),
  Rewards: imageUrl('ico/wrapped_gift_color.svg'),
  'App Download': imageUrl('ico/download.png'),
  Mobile: imageUrl('ico/mobile.png'),
};

function card(id, name, file, playId) {
  return { id, name, image: imageUrl(file), playId };
}

export const BANNERS = ['light/1.jpg', 'light/2.jpg', 'light/3.jpg', 'light/4.jpg', 'light/5.jpg'];

export const LANGS = [
  { id: 'en', label: 'EN', flag: 'lang/english.svg' },
  { id: 'cn', label: 'ZH', flag: 'lang/china.svg' },
  { id: 'th', label: 'TH', flag: 'lang/thailand.svg' },
  { id: 'vn', label: 'VI', flag: 'lang/vietnam.svg' },
  { id: 'ca', label: 'KM', flag: 'lang/cambodia.svg' },
];

export const LOBBY = {
  hot: [
    card('hot-afb', 'AFB1188 Sports', 'hot/afb118.png', 'afb-sports'),
    card('hot-dg99', 'DG99 Casino', 'hot/dg99_casino.png', 'dg99-casino'),
    card('hot-sexy', 'Sexy Casino', 'hot/sexycasino.png', 'sexy-casino'),
    card('hot-pp', 'PP Casino', 'hot/pplay-casino.png', 'pp-casino'),
    card('hot-evo', 'EVO Casino', 'hot/evo.png', 'evo-casino'),
    card('hot-jili', 'JILI Slots', 'slot/jili.png', 'jili'),
    card('hot-pg', 'PG Slots', 'slot/pg.png', 'pragmatic-play'),
    card('hot-pplay', 'PPlay Slots', 'slot/pplay.png', 'pragmatic-play'),
    card('hot-fc', 'FC Slots', 'slot/fc.png', 'jili'),
    card('hot-cq9', 'CQ9 Slots', 'slot/cq9.png', 'cq9'),
    card('hot-joker', 'Joker Slots', 'slot/joker.png', 'joker'),
    card('hot-hb', 'Haba Slots', 'slot/hb.png', 'pragmatic-play'),
  ],
  slots: [
    card('slot-fish', 'Fishing Games', 'slot/fishing.png', 'fishing'),
    card('slot-uu', 'UU Slots', 'slot/slots_uuslots.png', 'pragmatic-play'),
    card('slot-pplay', 'PPlay Slots', 'slot/pplay.png', 'pragmatic-play'),
    card('slot-afb', 'AFB Gaming', 'slot/afb.png', 'pragmatic-play'),
    card('slot-hb', 'Haba Slots', 'slot/hb.png', 'pragmatic-play'),
    card('slot-joker', 'Joker123 Slots', 'slot/joker.png', 'joker'),
    card('slot-playstar', 'Playstar Slots', 'slot/playstar.png', 'playstar'),
    card('slot-dragoon', 'Dragoon Slots', 'slot/dragoon.png', 'dragoon'),
    card('slot-pg', 'PG Slots', 'slot/pg.png', 'pragmatic-play'),
    card('slot-cq9', 'CQ9 Slots', 'slot/cq9.png', 'cq9'),
    card('slot-fc', 'FC Slots', 'slot/fc.png', 'jili'),
    card('slot-jili', 'JILI Slots', 'slot/jili.png', 'jili'),
    card('slot-spade', 'Spadegaming', 'slot/spadegaming.png', 'pragmatic-play'),
    card('slot-live22', 'Live22', 'slot/live22.png', 'live22'),
    card('slot-hacksaw', 'Hacksaw', 'slot/hacksaw.png', 'hacksaw'),
    card('slot-bng', 'BNG', 'slot/bng.png', 'pragmatic-play'),
    card('slot-jdb', 'JDB', 'slot/jdb.png', 'pragmatic-play'),
    card('slot-ka', 'KA Gaming', 'slot/kaslots.png', 'pragmatic-play'),
    card('slot-rich88', 'Rich88', 'slot/rich88.png', 'pragmatic-play'),
    card('slot-platipus', 'Platipus', 'slot/platipus.png', 'pragmatic-play'),
    card('slot-nextspin', 'NextSpin', 'slot/nextspin.png', 'pragmatic-play'),
    card('slot-nlc', 'NLC', 'slot/nlc.png', 'pragmatic-play'),
    card('slot-btg', 'BTG', 'slot/btg.png', 'btg'),
    card('slot-png', 'Play\'n Go', 'slot/png.png', 'pragmatic-play'),
    card('slot-relax', 'Relax', 'slot/relax.png', 'relax'),
    card('slot-netent', 'NetEnt', 'slot/netent.png', 'netent'),
  ],
  live: [
    card('live-evo', 'EVO Casino', 'casino/evo.png', 'evo-casino'),
    card('live-pp', 'PP Casino', 'casino/pp_ca.png', 'pp-casino'),
    card('live-dg99', 'DG99 Casino', 'casino/dg99.png', 'dg99-casino'),
    card('live-sexy', 'Sexy Casino', 'casino/sexy.png', 'sexy-casino'),
    card('live-wm', 'WM Casino', 'casino/wm.png', 'wm-casino'),
    card('live-sa', 'SA Casino', 'casino/sa.png', 'sa-casino'),
    card('live-allbet', 'Allbet', 'casino/allbet.png', 'evo-casino'),
  ],
  sports: [
    card('sport-afb', 'AFB1188 Sports', 'sport/afb2.png', 'afb-sports'),
    card('sport-ibc', 'SABA Sports', 'sport/ibc.png', 'afb-sports'),
    card('sport-sbo', 'SBO Sports', 'sport/sbo.png', 'afb-sports'),
    card('sport-cmd', 'CMD Sports', 'sport/cmd_sports.png', 'cmd-sports'),
  ],
  fishing: [
    card('fish-main', 'Fishing Games', 'slot/fishing.png', 'fishing'),
    card('fish-jili', 'JILI Fishing', 'slot/jili.png', 'fishing'),
    card('fish-joker', 'Joker Fishing', 'slot/joker.png', 'fishing'),
    card('fish-cq9', 'CQ9 Fishing', 'slot/cq9.png', 'fishing'),
  ],
  crash: [
    card('crash-jili', 'Mines', 'slot/jili.png', 'aviatrix'),
    card('crash-pg', 'Go Rush', 'slot/pg.png', 'crash-bang'),
    card('crash-spribe', 'Crash', 'slot/hacksaw.png', 'inout'),
  ],
  lottery: [
    card('lot-vn2', 'VN2 Lottery', 'lottery/vn2_lottery.jpg', '4d-lottery'),
    card('lot-kh', 'Cambodia Lottery', 'lottery/kh_lottery.jpg', '4d-lottery'),
    card('lot-vn', 'VN Lottery', 'lottery/vn_lottery.jpg', '4d-lottery'),
    card('lot-4d', '4D Lottery', 'lottery/4d_lottery.jpg', '4d-lottery'),
  ],
  cockfight: [
    card('cock-sv', 'SV388 Cockfighting', 'cockfight/sv388.jpg', 'sv388'),
    card('cock-cf361', 'CF361', 'cockfight/cf361.jpg', 'cf361'),
    card('cock-ga28', 'GA28', 'cockfight/ga28cf.jpg', 'ga28'),
    card('cock-sb24', 'SB24', 'cockfight/sb24cf.jpg', 'sb24'),
  ],
  free: [
    card('free-uu', 'UU Slots', 'slot/slots_uuslots.png', 'welcome-wheel'),
    card('free-h5', 'Mega H5', 'slot/pplay.png', 'free-spin-vault'),
    card('free-afb', 'AFB Slots', 'slot/afb.png', 'daily-spark'),
  ],
  arcade: [
    card('arcade-fish', 'Fishing Games', 'slot/fishing.png', 'fishing'),
    card('arcade-jili', 'JILI Arcade', 'slot/jili.png', 'jili'),
    card('arcade-joker', 'Joker Arcade', 'slot/joker.png', 'joker'),
    card('arcade-cq9', 'CQ9 Arcade', 'slot/cq9.png', 'cq9'),
  ],
  poker: [
    card('poker-evo', 'EVO Poker', 'casino/evo.png', 'evo-casino'),
    card('poker-sexy', 'Sexy Poker', 'casino/sexy.png', 'sexy-casino'),
    card('poker-dg99', 'DG99 Poker', 'casino/dg99.png', 'dg99-casino'),
    card('poker-wm', 'WM Poker', 'casino/wm.png', 'wm-casino'),
  ],
};

export const FOOT_BRANDS = [
  'brand/casino/2.png', 'brand/casino/3.png', 'brand/casino/4.png', 'brand/casino/5.png',
  'brand/casino/6.png', 'brand/casino/7.png', 'brand/casino/9.png', 'brand/casino/10.png',
  'brand/slot/new/fishing.png', 'brand/slot/new/slots_uuslots.png', 'brand/slot/new/pplay.png',
  'brand/slot/new/afb.png', 'brand/slot/new/hb.png', 'brand/slot/new/joker.png',
  'brand/slot/new/netent.png', 'brand/slot/new/playstar.png', 'brand/slot/new/dragoon.png',
  'brand/slot/new/pg.png', 'brand/slot/new/cq9.png', 'brand/slot/new/fc.png',
  'brand/slot/new/jili.png', 'brand/slot/new/kaslots.png', 'brand/slot/new/rich88.png',
  'brand/slot/new/spadegaming.png', 'brand/slot/new/platipus.png', 'brand/slot/new/nextspin.png',
  'brand/slot/new/live22.png', 'brand/slot/new/918kiss.png', 'brand/slot/new/mega88.png',
  'brand/slot/new/pussy888.png', 'brand/slot/new/rtg.png', 'brand/slot/new/nlc.png',
  'brand/slot/new/btg.png', 'brand/slot/new/png.png', 'brand/slot/new/relax.png',
  'brand/slot/new/genesis.png', 'brand/slot/new/hacksaw.png', 'brand/slot/new/cg.png',
  'brand/slot/new/jdb.png', 'brand/slot/new/ap.png', 'brand/slot/new/bp.png',
  'brand/slot/new/spribe.png', 'brand/slot/new/pegasus.png', 'brand/slot/new/fastspin.png',
  'brand/slot/new/kmslots.png', 'brand/slot/new/play8.png', 'brand/slot/new/yesbingo.png',
  'brand/slot/new/ylslots.png', 'brand/slot/new/bng.png', 'brand/slot/new/smartsoft.png',
  'brand/slot/new/nagaslots.png', 'brand/slot/new/popok.png', 'brand/slot/new/9gslots.png',
  'brand/slot/new/slots_dfwgame.png', 'brand/slot/new/slots_megah5.png', 'brand/slot/new/slots_vplus.png',
  'brand/slot/new/slots_imoon.png', 'brand/slot/new/slots_vpower.png', 'brand/slot/new/slots_aviatrix.png',
  'brand/slot/new/slots_hotdog.png', 'brand/slot/new/slots_askmeslot.png', 'brand/slot/new/slots_gam.png',
  'brand/slot/new/slots_gm.png', 'brand/slot/new/slots_pgs.png', 'brand/slot/new/slots_playtech.png',
  'brand/slot/new/slots_crowdplay.png', 'brand/slot/new/slots_5g.png', 'brand/slot/new/slots_crashbang.png',
  'brand/slot/new/slots_vas.png',
  'brand/sport/31.png', 'brand/sport/32.png', 'brand/sport/33.png', 'brand/sport/34.png',
  'brand/sport/35.png', 'brand/sport/36.png', 'brand/sport/37.png', 'brand/sport/38.png',
];

export const FOOT_SERVICE = [
  { label: 'Automatic', icon: 'ico/megaphone_color.svg' },
  { label: 'Security', icon: 'ico/locked_with_key_color.svg' },
  { label: 'Services', icon: 'ico/sparkling_heart_color.svg' },
];

export const FOOT_CASH = [
  'ico/dollar_banknote_color.svg',
  'ico/euro_banknote_color.svg',
  'ico/pound_banknote_color.svg',
  'ico/yen_banknote_color.svg',
];

export const NUMBER_LOGOS = [
  'slot/pplay.png', 'slot/jili.png', 'slot/pg.png', 'slot/cq9.png', 'slot/fc.png', 'slot/joker.png',
  'slot/hb.png', 'slot/playstar.png', 'slot/dragoon.png', 'slot/afb.png', 'casino/evo.png', 'casino/sexy.png',
  'casino/dg99.png', 'casino/wm.png', 'casino/sa.png', 'sport/afb2.png', 'sport/ibc.png', 'sport/sbo.png',
  'number/keno.jpg', 'number/number.jpg', 'number/livenumber.jpg',
];
