/** News articles and photo albums, newest first. Edited by BAPN at /admin. */
import { getCollection, type CollectionEntry } from 'astro:content';

export type NewsEntry = CollectionEntry<'news'>;
export type Album = CollectionEntry<'gallery'>;

const monthYear = new Intl.DateTimeFormat('en-NZ', { month: 'long', year: 'numeric', timeZone: 'UTC' });

/** "September 2026" */
export const dateLabel = (d: Date) => monthYear.format(d);

/** The folder name is the address: /news/<slug> */
export const slugOf = (entry: { id: string }) => entry.id.replace(/\/index$/, '');

const newestFirst = <T extends { data: { date: Date } }>(a: T, b: T) =>
  b.data.date.valueOf() - a.data.date.valueOf();

export const getNews = async () => (await getCollection('news')).sort(newestFirst);
export const getAlbums = async () =>
  (await getCollection('gallery')).filter((a) => a.data.photos.length > 0).sort(newestFirst);
