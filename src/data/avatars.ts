/** Avatars : des animaux marins, avec leur nom arabe, un nouveau à chaque niveau jusqu'au vingtième (dessins dans SeaAnimal). */
export interface SeaAvatar {
  id: string
  /** Ancien avatar emoji, conservé pour migrer les profils de la première version. */
  emoji?: string
  ar: string
  tr: string
  fr: string
  /** Niveau à atteindre pour débloquer l'avatar. */
  level: number
}

export const AVATARS: SeaAvatar[] = [
  { id: 'dauphin', emoji: '🐬', ar: 'دُلْفِينٌ', tr: 'dulfīn', fr: 'le dauphin', level: 1 },
  { id: 'poisson', emoji: '🐠', ar: 'سَمَكَةٌ', tr: 'samaka', fr: 'le poisson', level: 1 },
  { id: 'tortue', emoji: '🐢', ar: 'سُلَحْفَاةٌ بَحْرِيَّةٌ', tr: 'sulaḥfāt baḥriyya', fr: 'la tortue de mer', level: 1 },
  { id: 'crabe', emoji: '🦀', ar: 'سَرَطَانُ الْبَحْرِ', tr: 'saraṭānu l-baḥr', fr: 'le crabe', level: 1 },
  { id: 'pieuvre', emoji: '🐙', ar: 'أُخْطُبُوطٌ', tr: 'ukhṭubūṭ', fr: 'la pieuvre', level: 2 },
  { id: 'coquillage', emoji: '🐚', ar: 'صَدَفَةٌ', tr: 'ṣadafa', fr: 'le coquillage', level: 3 },
  { id: 'phoque', emoji: '🦭', ar: 'فُقْمَةٌ', tr: 'fuqma', fr: 'le phoque', level: 4 },
  { id: 'calamar', emoji: '🦑', ar: 'حَبَّارٌ', tr: 'ḥabbār', fr: 'le calamar', level: 5 },
  { id: 'cachalot', ar: 'حُوتُ الْعَنْبَرِ', tr: 'ḥūtu l-ʿanbar', fr: 'le cachalot (« baleine de l’ambre gris »)', level: 5 },
  { id: 'crevette', emoji: '🦐', ar: 'رُوبْيَانٌ', tr: 'rūbyān', fr: 'la crevette', level: 6 },
  { id: 'homard', emoji: '🦞', ar: 'جَرَادُ الْبَحْرِ', tr: 'jarādu l-baḥr', fr: 'le homard (« sauterelle de mer »)', level: 7 },
  { id: 'requin', emoji: '🦈', ar: 'قِرْشٌ', tr: 'qirsh', fr: 'le requin', level: 8 },
  { id: 'hippocampe', ar: 'فَرَسُ الْبَحْرِ', tr: 'farasu l-baḥr', fr: 'l’hippocampe (« cheval de mer »)', level: 9 },
  { id: 'baleine', emoji: '🐋', ar: 'حُوتٌ', tr: 'ḥūt', fr: 'la baleine', level: 10 },
  { id: 'meduse', ar: 'قِنْدِيلُ الْبَحْرِ', tr: 'qindīlu l-baḥr', fr: 'la méduse (« lanterne de mer »)', level: 11 },
  { id: 'baleine-bleue', emoji: '🐳', ar: 'اَلْحُوتُ الْأَزْرَقُ', tr: 'al-ḥūtu l-azraq', fr: 'la baleine bleue', level: 12 },
  { id: 'globe', ar: 'اَلسَّمَكَةُ الْمُنْتَفِخَةُ', tr: 'as-samakatu l-muntafikha', fr: 'le poisson-globe (« poisson gonflé »)', level: 13 },
  { id: 'raie', ar: 'شِفْنِينٌ', tr: 'shifnīn', fr: 'la raie', level: 14 },
  { id: 'espadon', ar: 'أَبُو سَيْفٍ', tr: 'abū sayf', fr: 'l’espadon (« père de l’épée »)', level: 15 },
  { id: 'clown', ar: 'سَمَكَةُ الْمُهَرِّجِ', tr: 'samakatu l-muharrij', fr: 'le poisson-clown', level: 16 },
  { id: 'manchot', ar: 'بِطْرِيقٌ', tr: 'biṭrīq', fr: 'le manchot', level: 17 },
  { id: 'orque', ar: 'اَلْحُوتُ الْقَاتِلُ', tr: 'al-ḥūtu l-qātil', fr: 'l’orque (« baleine tueuse »)', level: 18 },
  { id: 'narval', ar: 'كَرْكَدَنُّ الْبَحْرِ', tr: 'karkadannu l-baḥr', fr: 'le narval (« rhinocéros de mer »)', level: 19 },
  { id: 'dugong', ar: 'عَرُوسُ الْبَحْرِ', tr: 'ʿarūsu l-baḥr', fr: 'le dugong (« fiancée de la mer »)', level: 20 },
]

export const AVATAR_COLORS = [
  { id: 'lagon', label: 'Lagon', className: 'bg-teal-800' },
  { id: 'ocean', label: 'Océan', className: 'bg-sky-900' },
  { id: 'abysses', label: 'Abysses', className: 'bg-indigo-950' },
  { id: 'corail', label: 'Corail', className: 'bg-orange-900' },
  { id: 'sable', label: 'Sable', className: 'bg-amber-800' },
  { id: 'algue', label: 'Algue', className: 'bg-emerald-900' },
  { id: 'nacre', label: 'Nacre', className: 'bg-violet-900' },
] as const

export type AvatarColorId = (typeof AVATAR_COLORS)[number]['id']

export const avatarById = (id: string) => AVATARS.find((a) => a.id === id) ?? AVATARS[0]
export const colorById = (id: string) => AVATAR_COLORS.find((c) => c.id === id) ?? AVATAR_COLORS[0]
export const unlockedAvatars = (level: number) => AVATARS.filter((a) => a.level <= level)
