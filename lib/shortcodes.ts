/**
 * Pieces of WordPress shortcodes the migration left in the post text:
 *
 * - `[Contact us 844-340-6683′ description\_pos=](/contact/)`, in link labels
 * - `NavKey=property@11′ link_target=`, on the end of link addresses
 * - `\[gravityform id=”3″ …\]`, on a line of its own where a form used to be
 *
 * Taken out each time a post is rendered. The posts are not edited. The quote mark
 * before `description_pos` is the shortcode's own, so it goes too; a closing ” that
 * belongs to the sentence stays.
 */
const LEFTOVERS: RegExp[] = [
  /\s*[′‘]?\s*description\\?_pos=/g,
  /[′’]\s*link\\?_target=/g,
  /\\?\[gravityform\b[^\]\n]*\]/g,
];

export function stripShortcodes(markdown: string): string {
  return LEFTOVERS.reduce((text, re) => text.replace(re, ""), markdown);
}
