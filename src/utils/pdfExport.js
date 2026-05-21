import html2pdf from 'html2pdf.js';

/** Temporarily reveal ancestors hidden for layout (e.g. mobile form view). */
const revealHiddenAncestors = (element) => {
  const restored = [];
  let node = element.parentElement;

  while (node && node !== document.body) {
    const computed = window.getComputedStyle(node);
    const isHidden =
      computed.display === 'none' ||
      computed.visibility === 'hidden' ||
      node.classList.contains('hidden');

    if (isHidden) {
      restored.push({
        node,
        display: node.style.display,
        visibility: node.style.visibility,
        hadHiddenClass: node.classList.contains('hidden'),
      });
      node.style.display = 'block';
      node.style.visibility = 'visible';
      node.classList.remove('hidden');
    }
    node = node.parentElement;
  }

  return () => {
    restored.forEach(({ node, display, visibility, hadHiddenClass }) => {
      node.style.display = display;
      node.style.visibility = visibility;
      if (hadHiddenClass) node.classList.add('hidden');
    });
  };
};

export const downloadResumePDF = async (elementId, filename = 'resume') => {
  const element = document.getElementById(elementId);
  if (!element) {
    throw new Error('Resume preview element not found');
  }

  const scaler = element.closest('[data-preview-scaler]');
  const prevTransform = scaler?.style.transform;
  const restoreVisibility = revealHiddenAncestors(element);

  if (scaler) {
    scaler.style.transform = 'scale(1)';
  }

  const opt = {
    margin: [10, 10, 10, 10],
    filename: `${filename.replace(/\s+/g, '_')}.pdf`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      letterRendering: true,
      logging: false,
    },
    jsPDF: {
      unit: 'mm',
      format: 'a4',
      orientation: 'portrait',
    },
    pagebreak: { mode: ['avoid-all', 'css', 'legacy'] },
  };

  try {
    await html2pdf().set(opt).from(element).save();
  } finally {
    restoreVisibility();
    if (scaler) {
      scaler.style.transform = prevTransform ?? '';
    }
  }
};
