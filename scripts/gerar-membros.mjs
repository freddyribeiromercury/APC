// Gera membros/<slug>.html a partir de scripts/membros-dados.mjs.
// O cabeçalho, o menu e o rodapé vêm de conselho.html, para não haver cópias a divergir.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import membros from './membros-dados.mjs';

const raiz = new URL('../', import.meta.url);
const conselho = readFileSync(new URL('conselho.html', raiz), 'utf8');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const iHero = conselho.indexOf('<div style="background:#111820; padding:130px');
const iFooter = conselho.indexOf('<footer');
if (iHero < 0 || iFooter < 0) throw new Error('Estrutura de conselho.html mudou: cabeçalho ou rodapé não encontrado.');
const relativo = h => h.replace(/\b(href|src)="(?!https?:|mailto:|tel:|#|\/|\.\.\/)([^"]+)"/g, '$1="../$2"');
const topo = relativo(conselho.slice(0, iHero));
const fundo = relativo(conselho.slice(iFooter));

const css = `
    .membro-hero { display: flex; flex-direction: column; align-items: center; gap: 1.5rem; text-align: center; }
    .membro-foto { width: 132px; height: 132px; border-radius: 50%; object-fit: cover; border: 3px solid rgba(255,255,255,0.14); flex-shrink: 0; }
    .membro-resumo { color: rgba(255,255,255,0.65); font-size: 0.95rem; line-height: 1.6; margin-top: 0.75rem; max-width: 42rem; }
    .membro-grid { display: grid; gap: 3rem; }
    .membro-bio p { font-size: 1rem; line-height: 1.8; color: #33475a; max-width: 68ch; }
    .membro-bio p + p { margin-top: 1rem; }
    .membro-h2 { font-family: 'Cormorant Garamond', serif; font-size: 1.6rem; font-weight: 600; color: #1a2a36; margin: 2.75rem 0 1rem; line-height: 1.2; }
    .membro-datas > div { display: grid; gap: 0.15rem; padding: 0.8rem 0; border-top: 1px solid #dde6eb; }
    .membro-datas dt { font-size: 0.8rem; font-weight: 700; color: #a93226; }
    .membro-datas dd { font-size: 0.92rem; line-height: 1.6; color: #33475a; }
    .membro-obras li { font-size: 0.92rem; line-height: 1.6; color: #33475a; padding: 0.8rem 0; border-top: 1px solid #dde6eb; }
    .membro-aside h2 { font-size: 0.8rem; font-weight: 700; color: #1a2a36; margin-bottom: 0.75rem; }
    .membro-aside section + section { margin-top: 2rem; }
    .membro-aside li { font-size: 0.9rem; line-height: 1.5; color: #33475a; padding: 0.3rem 0; }
    .membro-aside a { color: #a93226; text-decoration: underline; text-underline-offset: 3px; }
    .membro-aside a:hover { color: #1a2a36; }
    .membro-voltar { display: inline-flex; align-items: center; gap: 6px; color: rgba(255,255,255,0.6); font-size: 0.8rem; font-weight: 600; transition: color 0.2s; }
    .membro-voltar:hover { color: #fff; }
    @media (min-width: 640px) { .membro-datas > div { grid-template-columns: 9rem 1fr; gap: 1rem; } }
    @media (min-width: 768px) { .membro-hero { flex-direction: row; text-align: left; gap: 2.25rem; } }
    @media (min-width: 1024px) { .membro-grid { grid-template-columns: minmax(0, 1fr) 17rem; gap: 5rem; } }
  </style>`;

const h2 = (pt, en) => `<h2 class="membro-h2" data-pt="${pt}" data-en="${en}">${pt}</h2>`;
const datas = (pt, en, l) => !l?.length ? '' : `
        ${h2(pt, en)}
        <dl class="membro-datas">
${l.map(([d, t]) => `          <div><dt>${esc(d)}</dt><dd>${esc(t)}</dd></div>`).join('\n')}
        </dl>`;

for (const m of membros) {
  if (!existsSync(new URL(`Conselho/${m.foto}`, raiz))) throw new Error(`Foto em falta: ${m.foto}`);
  const descricao = esc(`${m.nome}, membro do Conselho Consultivo da Associação Portuguesa de Criminologia. ${m.resumo}.`);
  const cabeca = topo
    .replace(/<title>.*?<\/title>/, () => `<title>${esc(m.nome)} — Conselho Consultivo — APC</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, () => `<meta name="description" content="${descricao}" />`)
    .replace('\n  </style>', () => css);
  const obras = !m.obras?.length ? '' : `
        ${h2('Publicações', 'Publications')}
        <ul class="membro-obras">
${m.obras.map(o => `          <li>${esc(o)}</li>`).join('\n')}
        </ul>`;
  const ligacoes = !m.links?.length ? '' : `
        <section>
          <h2 data-pt="Saber mais" data-en="Find out more">Saber mais</h2>
          <ul>
${m.links.map(l => `            <li><a href="${esc(l.u)}" target="_blank" rel="noopener">${esc(l.t)}</a></li>`).join('\n')}
          </ul>
        </section>`;
  const corpo = `<main>
<div style="background:#111820; padding:120px 0 56px; position:relative; overflow:hidden;">
  <div style="position:absolute; inset:0; background:linear-gradient(135deg,rgba(192,57,43,0.07) 0%,transparent 60%);"></div>
  <div class="max-w-7xl mx-auto px-6" style="position:relative; z-index:1;">
    <a href="../conselho.html" class="membro-voltar">
      <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
      <span data-pt="Conselho Consultivo" data-en="Advisory Board">Conselho Consultivo</span>
    </a>
    <div class="membro-hero mt-8">
      <img src="../Conselho/${m.foto}" alt="${esc(m.nome)}" class="membro-foto" width="132" height="132" />
      <div>
        <p class="section-label" style="color:#e57368">${esc(m.titulo)}</p>
        <h1 class="section-title text-white mt-2">${esc(m.nome)}</h1>
        <p class="membro-resumo">${esc(m.resumo)}</p>
      </div>
    </div>
  </div>
</div>
<section style="background:#f8f9fb; padding:64px 0 80px;">
  <div class="max-w-7xl mx-auto px-6">
    <div class="membro-grid">
      <div>
        <div class="membro-bio">
${m.bio.map(p => `          <p>${esc(p)}</p>`).join('\n')}
        </div>${datas('Percurso', 'Career', m.percurso)}${datas('Formação', 'Education', m.formacao)}${datas('Distinções', 'Honours', m.distincoes)}${obras}
      </div>
      <aside class="membro-aside">
        <section>
          <h2 data-pt="Áreas de trabalho" data-en="Areas of work">Áreas de trabalho</h2>
          <ul>
${m.areas.map(a => `            <li>${esc(a)}</li>`).join('\n')}
          </ul>
        </section>${ligacoes}
      </aside>
    </div>
  </div>
</section>
</main>
`;
  writeFileSync(new URL(`membros/${m.slug}.html`, raiz), cabeca + corpo + fundo);
}
console.log(`${membros.length} páginas geradas em membros/`);
