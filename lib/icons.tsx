import { createElement, type ReactElement } from 'react';
import type { IconType } from 'react-icons';
import {
  MdApi,
  MdBugReport,
  MdDesktopWindows,
  MdDevices,
  MdAutoAwesome,
  MdBadge,
  MdBolt,
  MdBusiness,
  MdChecklist,
  MdCode,
  MdDashboard,
  MdDescription,
  MdDns,
  MdFolderOpen,
  MdGroup,
  MdGroups,
  MdHub,
  MdInsights,
  MdLock,
  MdMenuBook,
  MdNewReleases,
  MdPhoneIphone,
  MdPolicy,
  MdRocketLaunch,
  MdRoute,
  MdSettings,
  MdShield,
  MdTerminal,
  MdTune,
  MdVerified,
  MdVerifiedUser,
  MdVolunteerActivism,
  MdVpnKey,
  MdWeb,
} from 'react-icons/md';
import { SiDocker, SiDotnet, SiNodedotjs, SiOpenjdk, SiPython } from 'react-icons/si';

/**
 * Icon registry for the docs.
 *
 * Flat Material glyphs for concepts, Simple Icons for the language brands —
 * the same family the landing page uses for its framework badges, so the two
 * surfaces read as one product.
 *
 * Referenced by name from `icon:` in MDX frontmatter and `meta.json`, and from
 * `<Card icon="…">`, so no MDX file has to import a component.
 */
export const docIcons = {
  // Sections
  Book: MdMenuBook,
  Rocket: MdRocketLaunch,
  Concepts: MdHub,
  Code: MdCode,
  Dashboard: MdDashboard,
  Settings: MdSettings,
  Api: MdApi,

  // Getting started
  Bolt: MdBolt,
  Server: MdDns,
  Tune: MdTune,
  Docker: SiDocker,

  // Concepts
  Key: MdVpnKey,
  Shield: MdVerifiedUser,
  Clients: MdGroups,
  Route: MdRoute,
  Workspace: MdBusiness,

  // Languages
  Python: SiPython,
  Node: SiNodedotjs,
  Java: SiOpenjdk,
  Dotnet: SiDotnet,

  // Platform
  Portal: MdBadge,
  Spec: MdDescription,
  Analytics: MdInsights,
  Ai: MdAutoAwesome,

  // Administration
  Checklist: MdChecklist,
  Lock: MdLock,
  Team: MdGroup,

  // API
  Verified: MdVerified,
  Project: MdFolderOpen,

  // Apps
  Apps: MdDevices,
  Web: MdWeb,
  Desktop: MdDesktopWindows,
  Mobile: MdPhoneIphone,

  // Security & community
  Policy: MdPolicy,
  Bug: MdBugReport,
  Community: MdVolunteerActivism,
  Release: MdNewReleases,

  // Misc
  Terminal: MdTerminal,
  Secure: MdShield,
} satisfies Record<string, IconType>;

export type DocIconName = keyof typeof docIcons;

/**
 * Official brand colours, so the SDK pages are scannable by logo alone.
 * Everything else inherits `currentColor` and follows the theme.
 */
const brandColors: Partial<Record<DocIconName, string>> = {
  // Lightened from the official values where the original would sit too close
  // to the dark theme's navy background.
  Python: '#4B8BBE',
  Node: '#6FBF4F',
  Java: '#F89820',
  Dotnet: '#8B6FF0',
  Docker: '#2496ED',
};

/** Resolves a registry name to an element. Unknown names render nothing. */
export function renderIcon(name: string | undefined): ReactElement | undefined {
  if (!name) return undefined;
  const Icon = docIcons[name as DocIconName];
  if (!Icon) return undefined;

  const color = brandColors[name as DocIconName];
  return createElement(Icon, color ? { style: { color } } : undefined);
}
