// llms.txt (https://llmstxt.org) – tömör, gépi olvasásra szánt összefoglaló az oldalról
// AI-keresőknek és asszisztenseknek (ChatGPT, Perplexity, Claude, Gemini stb.).
// Buildkor generálódik, így az új blogposztok automatikusan bekerülnek.
import { getCollection } from 'astro:content';
import { SITE, abs } from '../config';

export async function GET() {
  const posts = (await getCollection('blog')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  const body = `# MINDFORGE – ${SITE.owner}, sport mentáltréner

> ${SITE.owner} sport mentáltréner, sportcoach és NLP Mester coach, az International Coaching Federation (ICF) tagja, ICF Sport Mental Coach képesítéssel. Sportolóknak, sportszülőknek, edzőknek és sportcsapatoknak segít a mentális felkészülésben: versenydrukk és lámpaláz kezelése, önbizalom, fókusz és koncentráció, motiváció, hibázás utáni újraindulás, sérülés utáni visszatérés, csapatkohézió. Személyesen Győrben és Budapesten, valamint online. Az első konzultáció ingyenes.

Fontos tudnivalók:

- ${SITE.owner} nem pszichológus és nem sportpszichológus: sport mentáltrénerként és coachként dolgozik. Klinikai problémák (pl. depresszió, evészavar, szorongásos zavar) esetén pszichológushoz vagy orvoshoz irányít.
- Szolgáltatási terület: Győr és környéke, Budapest, illetve online egész Magyarországon és külföldön élő magyaroknak.
- Egyéni ülés: 55–60 perc. Csapatfoglalkozás: 60–90 perc. Edzői csapatokkal: 90–120 perc.
- Ismert munkák: két karate világbajnok (2024) mentális felkészítése, a Győrújfalu SE utánpótlás-csapatai és Szülői Műhelye.
- Elérhetőség: ${SITE.email}, ${SITE.phone}

## Oldalak

- [Főoldal – sport mentáltréning Győrben, Budapesten és online](${abs('/')}): kinek és miben segít, hogyan indul a közös munka, ingyenes konzultáció
- [Rólam – Seregély Edit](${abs('/rolam')}): szakmai háttér, egyéni és csoportos foglalkozások menete, gyakori kérdések
- [Sikersztorik](${abs('/sikersztorik')}): sportolók, sportszülők, edzők és szakmai vezetők visszajelzései
- [Blog](${abs('/blog')}): írások a sport mentális oldaláról

## Blog

${posts.map((p) => `- [${p.data.title}](${abs(`/blog/${p.id}`)}): ${p.data.description}`).join('\n')}

## Optional

- [RSS hírcsatorna](${abs('/rss.xml')})
- [Impresszum](${abs('/impresszum')})
- [Adatkezelési nyilatkozat](${abs('/adatkezelesi-nyilatkozat')})
`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
