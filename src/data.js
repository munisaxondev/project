// Central data for Work projects and Blog posts.
// Images live in /public/images/. space.png and solar.png are the two real
// renders; the other slots reuse them as figma-style stand-ins.

export const projects = [
  {
    id: 'space',
    title: 'Space',
    category: 'WEBDESIGN',
    image: '/images/space.png',
    excerpt: "Modern and visually appealing website that reflected the client's brand.",
    client: 'Privi-Sola',
    timeline: '3 Weeks',
    services: 'Template',
    website: 'Solar9',
    about: 'Concept, Design, and Development. All-in-one.',
    challenge:
      "Our client was struggling to attract and retain customers due to an outdated and non-responsive website that didn't align with their brand identity.",
    goal:
      'Our goal was to create a modern and visually appealing website that reflected the client\'s brand and delivered a seamless user experience. The website needed to be responsive, easy to navigate, and optimized for search engines to improve their online visibility.',
    result:
      'Our team developed a custom website design that was not only visually stunning but also user-friendly and optimized for search engines. The client\'s website now showcases their products and services in a professional and engaging manner, and has seen a significant increase in organic traffic and customer engagement. The client is thrilled with the final result and has received positive feedback from their customers.',
  },
  {
    id: 'nova',
    title: 'Nova',
    category: 'WEBDESIGN',
    image: '/images/solar.png',
    excerpt: "A bold brand experience built to convert and delight visitors.",
    client: 'Nova Labs',
    timeline: '4 Weeks',
    services: 'Custom',
    website: 'Nova.io',
    about: 'Concept, Design, and Development. All-in-one.',
    challenge:
      "The client needed a distinctive online presence that could stand out in a crowded market while staying true to their brand.",
    goal:
      'Our goal was to craft a memorable, responsive website that communicated the brand story clearly and guided visitors toward action.',
    result:
      'We delivered a polished, high-performing site that lifted engagement and gave the client a platform they are proud to share with their audience.',
  },
  {
    id: 'sonic',
    title: 'Sonic',
    category: 'WEBDESIGN',
    image: '/images/space.png',
    excerpt: "A fast, focused site engineered for clarity and speed.",
    client: 'Sonic Inc.',
    timeline: '3 Weeks',
    services: 'Template',
    website: 'Sonic.app',
    about: 'Concept, Design, and Development. All-in-one.',
    challenge:
      "The existing site was slow and hard to navigate, hurting conversions and the brand's credibility.",
    goal:
      'We set out to build a lightweight, intuitive experience that loads fast and makes the core message impossible to miss.',
    result:
      'The new site is quick, accessible and conversion-focused, helping the client turn more visitors into customers.',
  },
  {
    id: 'solar',
    title: 'Solar',
    category: 'WEBDESIGN',
    image: '/images/solar.png',
    excerpt: "A premium, detail-driven design that elevates the brand.",
    client: 'Solar Studio',
    timeline: '5 Weeks',
    services: 'Custom',
    website: 'Solar.design',
    about: 'Concept, Design, and Development. All-in-one.',
    challenge:
      "The client wanted a high-end presence that matched the quality of their work but lacked a cohesive design system.",
    goal:
      'Our goal was to create a refined, modular website with consistent styling that scales across every page.',
    result:
      'We delivered an elegant, cohesive site with a reusable design system, giving the client a lasting and professional online presence.',
  },
]

const ARTICLE_BODY = [
  {
    heading: 'Elit ullamcorper dignissim',
    text:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Elit ullamcorper dignissim cras tincidunt. Enim neque volutpat ac tincidunt vitae. Dictum et tempor commodo ullamcorper a lacus vestibulum sed. Condimentum mattis pellentesque id nibh tortor id. Nisl condimentum id venenatis a condimentum. Nunc sed blandit libero volutpat sed.',
  },
  {
    heading: 'Hendrerit dolor magna',
    text:
      'Tristique sollicitudin nibh sit amet commodo. Sit amet justo donec enim diam vulputate ut pharetra. Quis imperdiet massa tincidunt nunc pulvinar sapien et ligula ullamcorper. Massa vitae tortor condimentum lacinia quis vel. Hendrerit dolor magna eget est lorem ipsum dolor.',
  },
  {
    heading: 'Hendrerit dolor magna',
    text:
      'Mollis aliquam at porttitor leo a diam sollicitudin tempor id. Suspendisse faucibus interdum posuere lorem ipsum dolor sit amet. Quis imperdiet massa tincidunt nunc pulvinar sapien et ligula ullamcorper. Massa vitae tortor condimentum lacinia quis vel.',
  },
]

const CONCLUSION =
  'Quis imperdiet massa tincidunt nunc pulvinar sapien et ligula ullamcorper. Massa vitae tortor condimentum lacinia quis vel. Hendrerit dolor magna eget est lorem ipsum dolor. Mollis aliquam at porttitor leo a diam sollicitudin tempor id.'

export const posts = [
  {
    id: 'framer',
    title: 'How to Build a Stunning Website with Framer',
    date: '23rd Aug 2023',
    readingTime: '6 Min',
    image: '/images/space.png',
    excerpt: 'Learn how to create an impressive website using Framer with our step-by-step guide.',
    body: ARTICLE_BODY,
    conclusion: CONCLUSION,
  },
  {
    id: 'engagement',
    title: '10 website elements for maximum user engagement',
    date: '23rd Aug 2023',
    readingTime: '5 Min',
    image: '/images/solar.png',
    excerpt: '10 website elements to engage users, from intuitive navigation to compelling visuals.',
    body: ARTICLE_BODY,
    conclusion: CONCLUSION,
  },
  {
    id: 'content-traffic',
    title: 'The importance of content in driving website traffic',
    date: '23rd Aug 2023',
    readingTime: '4 Min',
    image: '/images/space.png',
    excerpt: 'Quality content is king. Learn how to create valuable, SEO-optimized content.',
    body: ARTICLE_BODY,
    conclusion: CONCLUSION,
  },
  {
    id: 'dev-mistakes',
    title: '10 common web development mistakes to avoid',
    date: '23rd Aug 2023',
    readingTime: '5 Min',
    image: '/images/solar.png',
    excerpt: '10 common web development mistakes and how to improve your site\'s functionality and user experience.',
    body: ARTICLE_BODY,
    conclusion: CONCLUSION,
  },
  {
    id: 'responsive',
    title: 'Why responsive web design is critical for your business',
    date: '23rd Aug 2023',
    readingTime: '5 Min',
    image: '/images/space.png',
    excerpt: 'Responsive web design ensures your site looks great and performs well on all devices.',
    body: ARTICLE_BODY,
    conclusion: CONCLUSION,
  },
  {
    id: 'seo-writing',
    title: 'The art of SEO writing: How to write content that ranks on Google',
    date: '23rd Aug 2023',
    readingTime: '6 Min',
    image: '/images/solar.png',
    excerpt: 'Optimize your website with expert tips on writing content that ranks high on Google.',
    body: ARTICLE_BODY,
    conclusion: CONCLUSION,
  },
]
