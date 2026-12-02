// Your reading log. Add, edit or remove entries here — the Books page only displays them.
// status: 'reading' | 'read' | 'want'
// cover: optional image path (e.g. '/covers/my-book.jpg' in public/covers) or full URL.
//        Leave empty and a typeset cover in the site palette is generated.
// started / finished: optional dates as 'YYYY-MM-DD'.

export type BookStatus = 'reading' | 'read' | 'want';

export interface Book {
  title: string;
  author: string;
  status: BookStatus;
  cover?: string;
  started?: string;
  finished?: string;
}

export const books: Book[] = [
  { title: '[Book title]', author: '[Author]', status: 'reading', started: '2026-09-20' },
  { title: '[Book title]', author: '[Author]', status: 'read', started: '2026-07-02', finished: '2026-08-15' },
  { title: '[Another book]', author: '[Author]', status: 'read', finished: '2026-05-30' },
  { title: '[Book title]', author: '[Author]', status: 'read', finished: '2025-11-10' },
  { title: '[Next on the list]', author: '[Author]', status: 'want' },
  { title: '[Book title]', author: '[Author]', status: 'want' },
];
