export type Category = 'clipping' | 'support'

export interface Proof {
  id: string
  src: string
  width: number
  height: number
  category: Category
  badge: string
  title: string
  summary: string
  alt: string
}

export const proofs: Proof[] = [
  {
    id: 'podcast-inquiry',
    src: '/assets/proof-podcast-inquiry.jpg',
    width: 1206,
    height: 1883,
    category: 'clipping',
    badge: 'Podcast Clipping',
    title: 'Podcast clipping inquiry',
    summary:
      'A podcast client asks for clips from their episodes. MASH shares editing samples, and the client picks the second one.',
    alt: 'Chat screenshot: a podcast client asks MASH for clips from their episodes, MASH says it turns long-form episodes into short-form content for TikTok, Instagram Reels, YouTube Shorts and X, shares samples, and the client replies that they like the second one.',
  },
  {
    id: 'podcast-booking',
    src: '/assets/proof-podcast-booking.jpg',
    width: 1206,
    height: 917,
    category: 'clipping',
    badge: 'Podcast Clipping',
    title: 'Booking one episode',
    summary: 'The client starts with one episode and asks the price. MASH quotes $25 per episode with 5 clips.',
    alt: 'Chat screenshot: a podcast client says they want to start with one episode and asks the price per episode. MASH replies "$25 per episode with 5 clips".',
  },
  {
    id: 'retention-upsell',
    src: '/assets/proof-retention-upsell.jpg',
    width: 1206,
    height: 2049,
    category: 'clipping',
    badge: 'Podcast Clipping · AI Video',
    title: 'Check-in after one month',
    summary:
      'After a month, the client says the podcast clips are getting better engagement and the AI videos helped test creative angles. They ask to increase weekly clips.',
    alt: 'Chat screenshot: Client 2 (Podcast Clipping) says the content has been performing well after a month, that podcast clips get better engagement and AI videos helped test creative angles, and asks to increase the number of clips each week.',
  },
  {
    id: 'support-scope',
    src: '/assets/proof-support-scope.jpg',
    width: 1206,
    height: 1460,
    category: 'support',
    badge: 'Customer Support',
    title: 'Support across Discord, Telegram and email',
    summary:
      'A client is struggling to keep up with inquiries on Discord, Telegram and email. MASH offers to manage inquiries, handle basic complaints, share product info and escalate harder issues.',
    alt: 'Chat screenshot: a customer service client says they struggle to keep up with inquiries on Discord, Telegram and email. MASH replies that it can manage incoming inquiries, respond to customers, handle basic complaints, provide product information and escalate complicated issues to their team.',
  },
  {
    id: 'support-approach',
    src: '/assets/proof-support-approach.jpg',
    width: 1206,
    height: 1486,
    category: 'support',
    badge: 'Customer Support',
    title: 'Handling an angry customer',
    summary:
      'Asked how MASH would handle an angry customer, MASH describes listening, staying calm and working toward a fix, and escalating instead of making promises it cannot keep. The client replies: "That\'s the kind of approach we need."',
    alt: 'Chat screenshot: a customer service client asks how MASH would handle an angry customer. MASH says it would acknowledge their frustration, listen, avoid being defensive and work toward a practical resolution, escalating rather than making promises it cannot keep. The client replies "That\'s the kind of approach we need."',
  },
]

export interface Clip {
  id: string
  src: string
  poster: string
  duration: string
  badge: string
  title: string
  summary: string
  post: string
}

export const clips: Clip[] = [
  {
    id: 'preparedness',
    src: '/assets/clips/clip-preparedness.mp4',
    poster: '/assets/clips/clip-preparedness-poster.jpg',
    duration: '0:51',
    badge: 'Client clip · Sponsored (#ad)',
    title: 'Preparedness is not paranoia',
    summary:
      'Dr. Peter McCullough on The Steve Gruber Show makes the case that medical preparedness is being proactive about the people you love, with The Wellness Company (TWC) kit as one way to do it.',
    post: 'https://x.com/mashmuscles/status/2128892697486168105',
  },
  {
    id: 'dont-wait',
    src: '/assets/clips/clip-dont-wait.mp4',
    poster: '/assets/clips/clip-dont-wait-poster.jpg',
    duration: '0:47',
    badge: 'Client clip · Sponsored (#ad)',
    title: "Don't wait until you get sick",
    summary:
      'Dr. Peter McCullough on The Steve Gruber Show on getting ahead of an emergency with The Wellness Company (TWC) Medical Emergency Kit.',
    post: 'https://x.com/mashmuscles/status/2128830318475919798',
  },
]

export const aiVideo = {
  src: '/assets/ai-video/musk-vs-tesla.mp4',
  poster: '/assets/ai-video/musk-vs-tesla-poster.jpg',
  duration: '0:43',
  badge: 'AI Video · Cinematic 2D Anime',
  title: 'Elon Musk vs. Nikola Tesla',
  summary:
    'Ultra-widescreen 2D anime showdown—mech-suit orbital strikes versus blue lightning, voiced in Japanese with full sound design.',
}

export const links = {
  x: 'https://x.com/mashmuscles',
  telegram: 'https://t.me/mashmuscles',
  discord: 'mashmusclees',
}
