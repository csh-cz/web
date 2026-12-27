import type { Hodinar } from '../data/hodinari';
import { isPubliclyBuildable } from './workflow-visibility';

type Medailon = {
  data: { shrnuti?: string; workflow?: Parameters<typeof isPubliclyBuildable>[0] };
};

/**
 * Shrnutí hodináře pro web. Platí text z medailonu (content/hodinari/*.mdx),
 * protože ten se upravuje v administraci. Text v data/hodinari.ts je jen
 * záloha pro hodináře bez medailonu nebo s medailonem, který není veřejný.
 */
export function hodinarShrnuti(hodinar: Hodinar, medailon?: Medailon | null): string {
  const text =
    medailon && isPubliclyBuildable(medailon.data.workflow) ? medailon.data.shrnuti?.trim() : '';
  return text || hodinar.shrnuti;
}
