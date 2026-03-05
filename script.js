const concepts = [
  {
    id: 'maatschappelijke-kosten',
    title: 'Maatschappelijke kosten',
    img: 'https://images.openai.com/static-rsc-3/KXKHdIiQMTv9XSYu3LKO57P2pf5mnqxy8LV3gDbUchWC_nEbjrYTDxJhsmG6Pn9WGdleEvn58m2HJgLq5uWFXtLnwS53SibgvEjk-k7rEEw?purpose=fullsize&v=1',
    alt: 'Industrie en vervuiling',
    explain: 'Maatschappelijke kosten zijn kosten die niet alleen voor een bedrijf zijn, maar voor de hele samenleving. Bijvoorbeeld als een fabriek veel vervuilt. Het bedrijf verdient geld, maar mensen kunnen ziek worden of de natuur wordt beschadigd.',
    links: 'Dit heeft te maken met duurzaamheid en groene energie. Als bedrijven minder vervuilen of groene energie gebruiken, worden de maatschappelijke kosten lager.',
    economy: 'Voor de economie is dit belangrijk omdat de overheid soms regels of belastingen maakt om vervuiling te verminderen.'
  },
  {
    id: 'duurzaamheid',
    title: 'Duurzaamheid',
    img: 'https://images.openai.com/static-rsc-3/N1rJ03In6ya98cF7j_x3p75wFVDCqAWzvc8T9_ApCp8-1yg8YQATdL1si2Dwq_KQ-CGcBqS0Bo4lng-U2GMQONUigJrz1FjiYpKMPOEFKYI?purpose=fullsize&v=1',
    alt: 'Natuur en duurzaamheid',
    explain: 'Duurzaamheid betekent dat we goed omgaan met de aarde en grondstoffen zodat toekomstige generaties er ook nog gebruik van kunnen maken.',
    links: 'Duurzaamheid hangt samen met recycling, hergebruik en groene energie omdat al deze dingen helpen om minder afval en vervuiling te maken.',
    economy: 'Voor bedrijven kan duurzaam werken soms duurder zijn in het begin, maar op lange termijn kan het geld besparen en nieuwe kansen geven.'
  },
  {
    id: 'recycling',
    title: 'Recycling',
    img: 'https://images.openai.com/static-rsc-3/buZHtm8Ho8zTSrr6AfLoS0VLoDLjYsZdLrCwH8odnvjF9MPCtrASGdUIjHuCy4mHNZ1Nk3J9Vw3NGf-RMaLBlWbqgss6BIGks2GaWDXKK2o?purpose=fullsize&v=1',
    alt: 'Recycling afvalbakken',
    explain: 'Recycling betekent dat afval opnieuw wordt verwerkt zodat het weer als grondstof gebruikt kan worden. Bijvoorbeeld plastic flessen die weer nieuwe producten worden.',
    links: 'Recycling helpt duurzaamheid omdat er minder nieuwe grondstoffen nodig zijn. Het heeft ook te maken met hergebruik.',
    economy: 'In de economie kan recycling banen creëren en bedrijven kunnen geld verdienen door afval opnieuw te verwerken.'
  },
  {
    id: 'hergebruik',
    title: 'Hergebruik',
    img: 'https://bedthreads.com/cdn/shop/articles/08c1a4eabc4866ed3d3b77a3f03fee395c0d5da5-2000x2800_56c28516-3d50-4e41-bf56-c2683722bb0d.png?v=1750921854',
    alt: 'Tweedehands spullen',
    explain: 'Hergebruik betekent dat producten opnieuw worden gebruikt zonder dat ze eerst helemaal verwerkt worden. Bijvoorbeeld tweedehands kleding of meubels.',
    links: 'Hergebruik lijkt op recycling, maar bij recycling wordt het materiaal opnieuw gemaakt. Beide helpen om minder afval te hebben.',
    economy: 'Door hergebruik ontstaan tweedehands winkels en online marktplaatsen waar mensen spullen kopen en verkopen.'
  },
  {
    id: 'groene-energie',
    title: 'Groene energie',
    img: 'https://images.openai.com/static-rsc-3/kAMIpLolcZlhTgG9UVpMDgPGjK9X_Aojt8uXYGizsE-zf8DZ5X9spSaVuYVOiIPZTVIrGSG480rPLxFc6hY9I96o67osgDiJNxPFcVxj61E?purpose=fullsize&v=1',
    alt: 'Zonnepanelen en windmolens',
    explain: 'Groene energie is energie uit bronnen die niet opraken, zoals zon, wind en waterkracht.',
    links: 'Groene energie helpt bij duurzaamheid en kan maatschappelijke kosten verlagen omdat er minder vervuiling is.',
    economy: 'Voor de economie zorgt groene energie voor nieuwe technologie en banen, bijvoorbeeld bij windmolens en zonnepanelen.'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('content-cards');

  concepts.forEach(c => {
    const art = document.createElement('article');
    art.className = 'card';
    art.id = c.id;

    art.innerHTML = `
      <img src="${c.img}" alt="${c.alt}" loading="lazy" />
      <div class="card-body">
        <h3>${c.title}</h3>
        <p><strong>Uitleg:</strong> ${c.explain}</p>
        <p><strong>Verband met andere begrippen:</strong> ${c.links}</p>
        <p><strong>Verband met economie:</strong> ${c.economy}</p>
      </div>
    `;

    container.appendChild(art);
  });

  const menuBtn = document.getElementById('menu-toggle');
  const nav = document.querySelector('.nav');

  menuBtn.addEventListener('click', () => {
    const open = nav.style.display === 'flex';

    if (open) {
      nav.style.display = '';
      menuBtn.setAttribute('aria-expanded', 'false');
    } else {
      nav.style.display = 'flex';
      nav.style.flexDirection = 'column';
      nav.style.position = 'absolute';
      nav.style.right = '20px';
      nav.style.top = '64px';
      nav.style.background = 'rgba(255,255,255,0.95)';
      nav.style.padding = '10px';
      nav.style.borderRadius = '10px';
      menuBtn.setAttribute('aria-expanded', 'true');
    }
  });
});