import fs from 'fs';

const collectionPages = {};

for (const collectionName in collectionPages) {
    const template = fs.readFileSync(`./dist${collectionName}/index.html`, 'utf8');

    const collectionId = collectionName.split('/').pop().replace('path__', '');

    const titleRegex = new RegExp(`${collectionId}title__`, 'g');
    const descRegex = new RegExp(`${collectionId}desc__`, 'g');
    const imageRegex = new RegExp(`image" content="[^"]*${collectionId}image__`, 'g');
    const socialTitleRegex = new RegExp(`${collectionId}socialTitle__`, 'g');
    const socialDescRegex = new RegExp(`${collectionId}socialDesc__`, 'g');
    const keywordsRegex = new RegExp(`${collectionId}keywords__`, 'g');
    const pathRegex = new RegExp(`${collectionId}path__/"`, 'g');

    collectionPages[collectionName].forEach(collectionItem => {
        fs.mkdirSync(`./dist/${collectionItem.path}`, { recursive: true });

        const index = template
            .replace(titleRegex, collectionItem.title || '')
            .replace(descRegex, collectionItem.desc || '')
            .replace(imageRegex, `image" content="${collectionItem.image || ''}`)
            .replace(socialTitleRegex, collectionItem.socialTitle || '')
            .replace(socialDescRegex, collectionItem.socialDesc || '')
            .replace(keywordsRegex, collectionItem.keywords || '')
            .replace(pathRegex, `${collectionItem.path}/"`);

        fs.writeFileSync(`./dist/${collectionItem.path}/index.html`, index);
    });

    fs.rmSync(`./dist${collectionName}/index.html`);
    fs.rmdirSync(`./dist${collectionName}`);
}

// ---------------------------------------------------------------------------
// Landing V3 (direction « Apaisée ») : remplace la page d'accueil WeWeb.
// La page vit dans landing-v2/ (même fichier que la préprod preprod-landing.qonti.fr).
// Les autres pages WeWeb (CGU, CGV, mentions légales, confidentialité, groups…)
// restent générées par WeWeb comme avant.
// Retour arrière : supprimer ce bloc (ou annuler le commit) et redéployer.
// ---------------------------------------------------------------------------
{
    const src = './landing-v2';
    fs.copyFileSync(`${src}/index.html`, './dist/index.html');
    for (const file of ['favicon.svg', 'og-image.png', 'robots.txt']) {
        fs.copyFileSync(`${src}/${file}`, `./dist/${file}`);
    }
    // Pages de confirmation et de désinscription de la newsletter.
    fs.cpSync(`${src}/newsletter`, './dist/newsletter', { recursive: true });

    // Plan du site : l'accueil seulement (les textes légaux sont sur one.qonti.fr/legal).
    const today = new Date().toISOString().slice(0, 10);
    const urls = ['/'];
    fs.writeFileSync(
        './dist/sitemap.xml',
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
            urls.map(u => `  <url><loc>https://qonti.fr${u}</loc><lastmod>${today}</lastmod></url>`).join('\n') +
            '\n</urlset>\n'
    );

    // Sur les pages WeWeb, le routeur WeWeb afficherait l'ancien accueil sans recharger la page
    // quand on va vers « / » (logo, retour). On force alors un vrai chargement de la nouvelle page.
    const forceHome =
        '<script>(function(){function home(u){try{return new URL(u,location.href).pathname==="/"}catch(e){return false}}' +
        '["pushState","replaceState"].forEach(function(m){var o=history[m];history[m]=function(s,t,u){' +
        'if(u!=null&&home(u)&&location.pathname!=="/"){window.location.assign("/");return}return o.apply(this,arguments)}});' +
        'window.addEventListener("popstate",function(){if(location.pathname==="/")window.location.reload()});})();</script>';
    const walk = dir => {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            const p = `${dir}/${entry.name}`;
            if (entry.isDirectory()) walk(p);
            else if (entry.name === 'index.html' && p !== './dist/index.html') {
                const html = fs.readFileSync(p, 'utf8');
                if (!html.includes('forceHome')) {
                    fs.writeFileSync(p, html.replace('</head>', `<!-- forceHome -->${forceHome}</head>`));
                }
            }
        }
    };
    walk('./dist');

    // Anciens textes légaux (V1) : plus affichés. Pages retirées et adresses redirigées vers
    // les documents en vigueur de Qonti One.
    const anciensTextes = {
        '/mentions-legales': 'https://one.qonti.fr/legal/mentions_legales',
        '/cgu': 'https://one.qonti.fr/legal/cgu',
        '/cgv': 'https://one.qonti.fr/legal/cgv',
        '/politique-confidentialite': 'https://one.qonti.fr/legal/confidentialite',
    };
    const redirections = [];
    for (const [chemin, cible] of Object.entries(anciensTextes)) {
        fs.rmSync(`./dist${chemin}`, { recursive: true, force: true });
        redirections.push(`${chemin} ${cible} 301!`, `${chemin}/ ${cible} 301!`, `${chemin}/* ${cible} 301!`);
    }
    const fichier = './dist/_redirects';
    const avant = fs.existsSync(fichier) ? fs.readFileSync(fichier, 'utf8') : '';
    fs.writeFileSync(fichier, redirections.join('\n') + '\n' + avant);
}
