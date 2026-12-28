const copyLabels = {
  en: { copied:'Copied', idle:'Copy code', select:'Select + copy' },
  it: { copied:'Copiato', idle:'Copia codice', select:'Seleziona e copia' },
  es: { copied:'Copiado', idle:'Copiar código', select:'Selecciona y copia' },
};
const labels = copyLabels[document.documentElement.lang] || copyLabels.en;
document.querySelectorAll('.copy').forEach(button => button.addEventListener('click', async () => {
  const code = button.closest('.codebox').querySelector('code');
  try {
    await navigator.clipboard.writeText(code.textContent);
    button.textContent = labels.copied;
  } catch {
    const range = document.createRange();
    range.selectNodeContents(code);
    const selection = window.getSelection();
    selection.removeAllRanges();selection.addRange(range);
    button.textContent = labels.select;
  }
  setTimeout(() => button.textContent = labels.idle, 1800);
}));
