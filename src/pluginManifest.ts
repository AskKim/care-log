/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the Care Log, Withdrawal Hold Poster & Vet Visit Packet Plugin package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/care-log`.
 */

export interface PluginPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly moduleId: string;
  readonly kind: 'route-cluster' | 'panel';
  readonly title: string;
  readonly defaultStatus: 'hidden';
  readonly hostDependencies: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const PLUGIN_MANIFEST: PluginPackageManifest = Object.freeze({
  packageName: '@askkim/care-log',
  version: '0.1.0-alpha.7',
  moduleId: 'care-log',
  kind: 'panel',
  title: 'Care Log, Withdrawal Hold Poster & Veterinary Visit Packet Plugin',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([
    '@app/ModuleHider',
    '@domain/models',
    '@domain/models/weightInput',
    '@utils/webFileActions',
    'WeightUnitSelect',
  ]),
  sourceFileCount: 8,
  sourceFiles: Object.freeze([
    'src/components/herd/HerdCareJournal.tsx',
    'src/components/herd/useHerdCareLogForm.ts',
    'src/components/herd/WeightTrendSvg.tsx',
    'src/components/WithdrawalPoster.tsx',
    'src/components/WithdrawalPosterPluginProps.ts',
    'src/components/VetPacketButton.tsx',
    'src/domain/withdrawalHoldPoster.ts',
    'src/domain/vetVisitPacket.ts',
  ]),
});
