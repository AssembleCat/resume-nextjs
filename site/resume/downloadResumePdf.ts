import type { Content, ContentText, Style, TDocumentDefinitions } from 'pdfmake/interfaces';

const textStyles: Record<string, Style> = {
  'resume-role': { fontSize: 9, color: '#515965', characterSpacing: 1 },
  'resume-headline': { fontSize: 12, bold: true, margin: [0, 0, 0, 4] },
  'resume-skills': { fontSize: 9, color: '#515965', margin: [0, 8, 0, 0] },
  'resume-project-summary': { bold: true, margin: [0, 4, 0, 0] },
  'resume-outcomes': { fontSize: 8.5, color: '#4a5461', margin: [0, 4, 0, 0] },
  'resume-tech': { fontSize: 8.5, color: '#515965', margin: [0, 5, 0, 0] },
  'resume-source': { fontSize: 8.5, color: '#515965', margin: [0, 5, 0, 0] },
};

function inlineText(node: Node, inherited: Style = {}): ContentText[] {
  if (node.nodeType === Node.TEXT_NODE) {
    return [{ text: node.textContent || '', ...inherited }];
  }
  if (!(node instanceof HTMLElement)) return [];
  const style = { ...inherited };
  if (['STRONG', 'B'].includes(node.tagName)) style.bold = true;
  const fragments = Array.from(node.childNodes).flatMap((child) => inlineText(child, style));
  if (node instanceof HTMLAnchorElement) {
    return fragments.map((fragment) => ({ ...fragment, link: node.href }));
  }
  return fragments;
}

function toPdfContent(element: HTMLElement): Content {
  const children = () => Array.from(element.children).map((child) => toPdfContent(child as HTMLElement));
  const text = () => inlineText(element);
  const hasClass = (name: string) => element.classList.contains(name);

  if (hasClass('resume-company')) {
    const [heading, ...entries] = children();
    return {
      // Repeat the company heading on continuation pages and keep it with an entry.
      table: {
        widths: ['*'],
        headerRows: 1,
        keepWithHeaderRows: 1,
        dontBreakRows: true,
        body: [[heading], ...entries.map((entry) => [entry])],
      },
      layout: {
        hLineWidth: () => 0,
        vLineWidth: () => 0,
        paddingLeft: () => 0,
        paddingRight: () => 0,
        paddingTop: () => 0,
        paddingBottom: () => 0,
      },
      margin: [0, 10, 0, 0],
    };
  }
  if (hasClass('resume-entry-heading')) {
    const [label, period] = Array.from(element.children);
    return {
      columns: [
        { text: inlineText(label), bold: true, width: '*' },
        { text: inlineText(period), fontSize: 8.5, color: '#515965', width: 'auto', alignment: 'right' },
      ],
      columnGap: 12,
      unbreakable: true,
    };
  }
  if (hasClass('resume-contacts')) {
    return {
      text: Array.from(element.children).flatMap((child, index) => [
        ...(index ? [{ text: '    ' }] : []),
        ...inlineText(child),
      ]),
      fontSize: 9,
      margin: [0, 6, 0, 0],
    };
  }
  if (hasClass('resume-header')) {
    return {
      table: { widths: ['*'], body: [[{ stack: children(), margin: [0, 0, 0, 12] }]] },
      layout: {
        hLineWidth: (index) => (index === 1 ? 1.5 : 0),
        hLineColor: () => '#20242b',
        vLineWidth: () => 0,
        paddingLeft: () => 0,
        paddingRight: () => 0,
      },
    };
  }
  if (hasClass('resume-project')) {
    return {
      table: { widths: ['*'], body: [[{ stack: children() }]], dontBreakRows: true },
      layout: {
        hLineWidth: () => 0,
        vLineWidth: (index) => (index === 0 ? 1 : 0),
        vLineColor: () => '#d7dbe0',
        paddingLeft: () => 9,
        paddingRight: () => 0,
        paddingTop: () => 0,
        paddingBottom: () => 0,
      },
      margin: [0, 10, 0, 0],
    };
  }
  if (element.tagName === 'UL') return { ul: children(), margin: [0, 4, 0, 0] };
  if (element.tagName === 'LI') {
    const nestedLists = Array.from(element.children).filter((child) => child.tagName === 'UL');
    const content = Array.from(element.childNodes)
      .filter((child) => !(child instanceof HTMLElement && child.tagName === 'UL'))
      .flatMap((child) => inlineText(child));
    return {
      stack: [{ text: content }, ...nestedLists.map((child) => toPdfContent(child as HTMLElement))],
      margin: [0, 0, 0, 2],
    };
  }
  if (element.tagName === 'H1') {
    return { text: text(), fontSize: 24, bold: true, margin: [0, 3, 0, 8] };
  }
  if (element.tagName === 'H2') {
    return {
      table: { widths: ['*'], body: [[{ text: text(), fontSize: 13, bold: true }]] },
      layout: {
        hLineWidth: (index) => (index === 1 ? 0.5 : 0),
        hLineColor: () => '#cdd1d7',
        vLineWidth: () => 0,
        paddingLeft: () => 0,
        paddingRight: () => 0,
        paddingBottom: () => 5,
      },
      headlineLevel: 1,
      margin: [0, 14, 0, 8],
    };
  }
  if (element.tagName === 'H3') {
    return { text: text(), fontSize: 11.5, bold: true, headlineLevel: 2 };
  }
  if (['P', 'A'].includes(element.tagName)) {
    const style = Object.keys(textStyles).find((name) => hasClass(name));
    return { text: text(), ...(style ? textStyles[style] : {}) };
  }
  return {
    stack: children(),
    ...(hasClass('resume-position') ? { margin: [0, 5, 0, 0], unbreakable: true } : {}),
    ...(hasClass('resume-record') ? { margin: [0, 8, 0, 0], unbreakable: true } : {}),
    ...(hasClass('resume-records') ? { unbreakable: true } : {}),
  };
}

/** Export the current document, including query filters and expanded sections. */
export function buildResumePdfDefinition(snapshot: HTMLElement, title: string): TDocumentDefinitions {
  snapshot
    .querySelectorAll('[hidden], .resume-toggle-label, .resume-side-projects[data-expanded="false"]')
    .forEach((element) => element.remove());
  return {
    info: { title },
    pageSize: 'A4',
    pageMargins: [40, 36, 40, 40],
    defaultStyle: { font: 'Paperlogy', fontSize: 10, color: '#20242b', lineHeight: 1.2 },
    footer: (currentPage, pageCount) => ({
      text: `${currentPage} / ${pageCount}`,
      alignment: 'center',
      fontSize: 8,
      color: '#727b88',
      margin: [0, 14, 0, 0],
    }),
    content: Array.from(snapshot.children).map((element) => toPdfContent(element as HTMLElement)),
    pageBreakBefore: (node, container) =>
      Boolean(node.headlineLevel && container.getFollowingNodesOnPage().length === 0),
  };
}

export async function downloadResumePdf(snapshot: HTMLElement, title: string, basePath: string) {
  const { default: pdfMake } = await import('pdfmake/build/pdfmake');
  const fontUrl = (file: string) => new URL(`${basePath}/fonts/paperlogy/${file}`, window.location.origin).href;
  pdfMake.addFonts({
    Paperlogy: {
      normal: fontUrl('Paperlogy-4Regular.ttf'),
      bold: fontUrl('Paperlogy-7Bold.ttf'),
      italics: fontUrl('Paperlogy-4Regular.ttf'),
      bolditalics: fontUrl('Paperlogy-7Bold.ttf'),
    },
  });
  const blob = await pdfMake.createPdf(buildResumePdfDefinition(snapshot, title)).getBlob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${title}.pdf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 60000);
}
