import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Card as FumaCard, Cards } from 'fumadocs-ui/components/card';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import type { MDXComponents } from 'mdx/types';
import type { ComponentProps } from 'react';
import { renderIcon } from '@/lib/icons';
import { PackageLinks } from '@/components/package-links';

/**
 * Card that accepts `icon="Name"` from the shared registry.
 *
 * Fumadocs' own Card takes a ReactNode, which would mean an import in every
 * MDX file. Resolving a string keeps the content files plain Markdown.
 */
function Card({
  icon,
  ...props
}: Omit<ComponentProps<typeof FumaCard>, 'icon'> & { icon?: string }) {
  return <FumaCard {...props} icon={renderIcon(icon)} />;
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Card,
    Cards,
    Tab,
    Tabs,
    PackageLinks,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
