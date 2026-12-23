/**
 * Address of a book file or cover kept in public/files.
 * The site carries its own files, so it works on any host, including under a sub-folder.
 */
export function fileUrl(name: string): string {
  return `${import.meta.env.BASE_URL}files/${name}`;
}
