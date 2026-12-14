/**
 * YOUTUBE VIDEOS shown on the website (/science-facts-for-kids/, the home page (newest), and on the book and collection pages listed for each video).
 * To add a video: put its thumbnail (16:9 JPG) in src/assets/videos/, then copy an entry below.
 * youtubeId is the part after youtu.be/ (before any "?"). Newest first.
 * Nothing loads from YouTube until a visitor presses play.
 */
import type { ImageMetadata } from 'astro';
import gravity from '../assets/videos/why-dont-we-fall-off-the-earth.jpg';
import meetBobbin from '../assets/videos/meet-bobbin.jpg';

export interface Video {
  id: string;
  youtubeId: string;
  title: string;
  series?: string;
  description: string;
  thumbnail: ImageMetadata;
  /** Book pages that show this video (book file names). */
  books: string[];
  /** Collection pages that show this video (collection file names). */
  collections: string[];
  /** The "Meet Bobbin" introduction: always shown first, and on the home page. */
  intro?: boolean;
}

export const VIDEOS: Video[] = [
  {
    id: 'meet-bobbin',
    youtubeId: 'kHzjehjXmPk',
    title: 'Meet Bobbin! The little fox who asks why',
    series: 'Bobbin Wonders Why',
    description: 'Say hello to Bobbin, the curious little fox in the yellow coat who always asks why, and to the friends of Bobbin’s World. The best place to start.',
    thumbnail: meetBobbin,
    books: [],
    collections: ['bobbins-world'],
    intro: true,
  },
  {
    id: 'why-dont-we-fall-off-the-earth',
    youtubeId: 't6onW3U2dK4',
    title: 'Why don’t we fall off the Earth?',
    series: 'Bobbin Wonders Why',
    description: 'Bobbin the fox wonders why we don’t fall off the Earth. A short, friendly video about gravity for curious kids.',
    thumbnail: gravity,
    books: ['isaac-newton'],
    collections: ['bobbins-world'],
  },
];

/** The intro first, then the science videos newest first. */
export const orderedVideos = (list: Video[] = VIDEOS) => [...list.filter((v) => v.intro), ...list.filter((v) => !v.intro)];
export const introVideo = VIDEOS.find((v) => v.intro);

export const videosForBook = (id: string) => VIDEOS.filter((v) => v.books.includes(id));
export const videosForCollection = (id: string) => orderedVideos(VIDEOS.filter((v) => v.collections.includes(id)));
