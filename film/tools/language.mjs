const site = 'https://burakerdemci.com'

export function head(lang, quick, w) {
  const en = lang === 'en', suffix = quick ? 'sade/' : ''
  const tr = site + '/' + suffix, english = site + '/en/' + suffix, url = en ? english : tr
  const title = 'Burak Erdemci · ' + (quick ? w.plain : w.job)
  return `<title>${title}</title>
<meta name="description" content="${w.description}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="tr" href="${tr}">
<link rel="alternate" hreflang="en" href="${english}">
<link rel="alternate" hreflang="x-default" href="${english}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="${en ? 'en_US' : 'tr_TR'}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${w.sentence}">
<meta property="og:image" content="${site}/art/share${en ? '-en' : ''}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${w.alt.replace('%s', w.sentence.slice(0, -1))}">
<meta name="twitter:card" content="summary_large_image">`
}

// Runs before either entry module, including the no-WebGL fallback.
export function redirect(lang) {
  if (lang === 'en') return ''
  return `<script>
  {
    let choice
    try { choice = localStorage.getItem('site-language') } catch {}
    const first = navigator.languages?.[0] || navigator.language
    if (!new URLSearchParams(location.search).has('tr') && (choice === 'en' || (!choice && first && !/^tr(?:-|$)/i.test(first)))) {
      document.documentElement.dataset.redirect = ''
      location.replace('/en' + location.pathname + location.search + location.hash)
    }
  }
</script>`
}

export function key(lang, quick, w) {
  const target = (lang === 'en' ? '/' : '/en/') + (quick ? 'sade/' : '')
  const label = ['tr', 'en'].map(code => `<span lang="${code}"${lang === code ? ' aria-current="true"' : ''}>${code.toUpperCase()}</span>`).join(' / ')
  const attrs = `id="language" aria-label="${w.switchLanguage}" data-target="${target}"`
  return quick ? `<a class="key" ${attrs} href="${target}">${label}</a>` : `<button type="button" ${attrs}>${label}</button>`
}
