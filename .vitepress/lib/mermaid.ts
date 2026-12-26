import type { ExternalDiagramDefinition, MermaidConfig } from 'mermaid';

// Replaces vitepress-plugin-mermaid's `./mermaid`, whose static import ships mermaid with every page.
const load = async () => (await import('mermaid')).default;

export async function init(externalDiagrams: ExternalDiagramDefinition[]): Promise<void> {
  const mermaid = await load();
  await mermaid.registerExternalDiagrams(externalDiagrams);
}

let renders = 0;

export async function render(id: string, code: string, config: MermaidConfig): Promise<string> {
  const mermaid = await load();
  mermaid.initialize(config);
  // A reused ID would draw into the copy in the image viewer.
  const { svg } = await mermaid.render(`${id}-${++renders}`, code);
  return svg;
}
