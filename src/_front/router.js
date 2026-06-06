import { createRouter, createWebHistory } from 'vue-router';

import wwPage from './views/wwPage.vue';

import {
    initializeData,
    initializePlugins,
    initializeIntegrationInstances,
    onPageUnload,
} from '@/_common/helpers/data';
import { convertPathToRouterFormat } from '@/_common/helpers/urlParametersParsing';
import { getRuntimeEnvironment } from '@/helpers/frontEnv.js';
import { useBackAuthStore } from '@/pinia/backAuth.js';

/**
 * @typedef {import('vue-router').Router} Router
 * @typedef {import('vue-router').RouteRecordRaw} RouteRecordRaw
 * @typedef {import('vue-router').RouterOptions} RouterOptions
 * @typedef {import('vue-router').RouterScrollBehavior} RouterScrollBehavior
 */

/**
 * @typedef {Object} Lang
 * @property {string} lang
 * @property {boolean} [default]
 * @property {boolean} [isDefaultPath]
 */

/**
 * @typedef {Object} PageSecurity
 * @property {'authenticated' | string} [accessRule]
 * @property {string[]} [accessRoles]
 * @property {'AND' | 'OR'} [accessRolesCondition]
 */

/**
 * @typedef {Object} Page
 * @property {string} id
 * @property {Record<string, string> & { default: string }} paths
 * @property {string[]} langs
 * @property {PageSecurity} [security]
 * @property {{ userGroup: string }[]} [pageUserGroups]
 */

/**
 * @typedef {Object} DesignInfo
 * @property {string} homePageId
 * @property {Page[]} pages
 * @property {Lang[]} langs
 * @property {unknown} [auth]
 * @property {{ href?: string }} [baseTag]
 */

/** @type {Router} */
let router;
/** @type {RouteRecordRaw[]} */
const routes = [];

/** @type {RouterScrollBehavior} */
const scrollBehavior = to => {
    if (to.hash) {
        return {
            el: to.hash,
            behavior: 'smooth',
        };
    } else {
        return { top: 0 };
    }
};

 
/* wwFront:start */
import pluginsSettings from '../../plugins-settings.json';

window.wwg_designInfo = {"id":"02da921a-3def-4f25-9f11-ec5d6ef5955f","homePageId":"e1648670-62e8-4462-8294-cdf98ec78ab7","authPluginId":null,"baseTag":null,"defaultTheme":"light","langs":[{"lang":"en","default":true}],"background":{},"workflows":[],"back":{"isServerSetup":{"staging":false,"production":false}},"auth":null,"pages":[{"id":"a7ddd34a-186b-44d9-8ffd-f304501afdb9","linkId":"a7ddd34a-186b-44d9-8ffd-f304501afdb9","name":"Page","folder":null,"paths":{"en":"page/{{group_id|}}/{{page_id|}}","default":"page/{{group_id|}}/{{page_id|}}"},"langs":["en"],"cmsDataSetPath":null,"sections":[{"uid":"7ea5ba1e-baa9-479c-817d-96dd863f000d","sectionTitle":"Navbar","linkId":"b21ceacd-14fc-4790-bf07-cd21b52fbb35"},{"uid":"4c5b71a0-8fa2-4a62-86e0-68573af89d74","sectionTitle":"TopBar","linkId":"42b03c76-32e9-410b-84bf-8ba7127ad861"},{"uid":"186df23b-81dd-406d-921d-e4604e114bd9","sectionTitle":"Content","linkId":"68e0a9f5-ac2b-494a-9db0-de33fb9f6faa"},{"uid":"59ccb4a7-edfe-412a-b32b-f1e813709f0b","sectionTitle":"Footer","linkId":"f61d97c7-84bd-46d3-b339-9ad8b79117d1"}],"pageUserGroups":[],"title":{"en":"Qonti | Le référentiel de connaissances et d’outils pour l’officine","fr":"Vide | Commencer à partir de zéro"},"meta":{"desc":{"en":"Qonti aide les pharmaciens d’officine à centraliser leurs connaissances, partager les informations utiles à l’équipe et accéder à des ressources métier pour faciliter le travail au comptoir."},"keywords":{"en":"pharmacie officine pharmacien Qonti base de connaissances pharmacie ressources pharmacie gestion officine organisation pharmacie formation pharmacie fiches métier pharmacie protocoles officine gestion RH pharmacie contrats de travail pharmacie RFA pharmacie fournisseurs pharmacie groupements pharmacie"},"socialDesc":{},"socialTitle":{},"structuredData":{}},"metaImage":"","security":{}},{"id":"3ee0355c-96a3-41ba-8a00-14f182863c20","linkId":"3ee0355c-96a3-41ba-8a00-14f182863c20","name":"Groups","folder":null,"paths":{"en":"groups","default":"groups"},"langs":["en"],"cmsDataSetPath":null,"sections":[{"uid":"7ea5ba1e-baa9-479c-817d-96dd863f000d","sectionTitle":"Navbar","linkId":"b21ceacd-14fc-4790-bf07-cd21b52fbb35"},{"uid":"2c21991a-139f-4f6d-942c-d94eab826f63","sectionTitle":"Content","linkId":"24f4ea3f-a5fd-4f18-bbc4-b1e9248eedff"},{"uid":"59ccb4a7-edfe-412a-b32b-f1e813709f0b","sectionTitle":"Footer","linkId":"f61d97c7-84bd-46d3-b339-9ad8b79117d1"}],"pageUserGroups":[],"title":{"en":"Qonti | Le référentiel de connaissances et d’outils pour l’officine","fr":"Vide | Commencer à partir de zéro"},"meta":{"desc":{"en":"Qonti aide les pharmaciens d’officine à centraliser leurs connaissances, partager les informations utiles à l’équipe et accéder à des ressources métier pour faciliter le travail au comptoir."},"keywords":{"en":"pharmacie officine pharmacien Qonti base de connaissances pharmacie ressources pharmacie gestion officine organisation pharmacie formation pharmacie fiches métier pharmacie protocoles officine gestion RH pharmacie contrats de travail pharmacie RFA pharmacie fournisseurs pharmacie groupements pharmacie"},"socialDesc":{},"socialTitle":{},"structuredData":{}},"metaImage":"","security":{}},{"id":"c379a3ea-7885-4d29-ab3e-b22cbae67e0f","linkId":"c379a3ea-7885-4d29-ab3e-b22cbae67e0f","name":"Group","folder":null,"paths":{"en":"group/{{group_id|}}","default":"group/{{group_id|}}"},"langs":["en"],"cmsDataSetPath":null,"sections":[{"uid":"7ea5ba1e-baa9-479c-817d-96dd863f000d","sectionTitle":"Navbar","linkId":"b21ceacd-14fc-4790-bf07-cd21b52fbb35"},{"uid":"27034242-abf5-46d7-80aa-e9fd5616c380","sectionTitle":"Content","linkId":"cdc17b52-35a4-4c8c-aa29-37dd86b7b1f0"},{"uid":"59ccb4a7-edfe-412a-b32b-f1e813709f0b","sectionTitle":"Footer","linkId":"f61d97c7-84bd-46d3-b339-9ad8b79117d1"}],"pageUserGroups":[],"title":{"en":"Qonti | Le référentiel de connaissances et d’outils pour l’officine","fr":"Vide | Commencer à partir de zéro"},"meta":{"desc":{"en":"Qonti aide les pharmaciens d’officine à centraliser leurs connaissances, partager les informations utiles à l’équipe et accéder à des ressources métier pour faciliter le travail au comptoir."},"keywords":{"en":"pharmacie officine pharmacien Qonti base de connaissances pharmacie ressources pharmacie gestion officine organisation pharmacie formation pharmacie fiches métier pharmacie protocoles officine gestion RH pharmacie contrats de travail pharmacie RFA pharmacie fournisseurs pharmacie groupements pharmacie"},"socialDesc":{},"socialTitle":{},"structuredData":{}},"metaImage":"","security":{}},{"id":"69a55a57-aca8-4221-9654-332026f87ed7","linkId":"69a55a57-aca8-4221-9654-332026f87ed7","name":"Mentions légales","folder":null,"paths":{"en":"mentions-legales","default":"mentions-legales"},"langs":["en"],"cmsDataSetPath":null,"sections":[{"uid":"7ea5ba1e-baa9-479c-817d-96dd863f000d","sectionTitle":"Navbar","linkId":"b21ceacd-14fc-4790-bf07-cd21b52fbb35"},{"uid":"eb81213b-9ad7-4b51-8945-307ef362ff6a","sectionTitle":"Support Section","linkId":"7770f450-aeff-4c82-a847-3e2f765f8819"},{"uid":"59ccb4a7-edfe-412a-b32b-f1e813709f0b","sectionTitle":"Footer","linkId":"f61d97c7-84bd-46d3-b339-9ad8b79117d1"}],"pageUserGroups":[],"title":{"en":"Qonti | Le compagnon digital des pharmacies d'officine","fr":"Vide | Commencer à partir de zéro"},"meta":{"desc":{"en":"Qonti aide les pharmaciens d’officine à gagner du temps au quotidien grâce à des outils intuitifs, des modèles de documents, et une base de connaissances métier claire et à jour."},"keywords":{"en":"pharmacie, officine, pharmacien, Qonti, ressources pharmacie, gestion RH, contrats de travail pharmacie, fiches métier, base de connaissances, formation pharmacie, RFA, fournisseurs, groupements"},"socialDesc":{},"socialTitle":{},"structuredData":{}},"metaImage":"","security":{}},{"id":"0ff19169-9cb7-4b19-ba94-43fac0578223","linkId":"0ff19169-9cb7-4b19-ba94-43fac0578223","name":"Politique confidentialité","folder":null,"paths":{"en":"politique-confidentialite","default":"politique-confidentialite"},"langs":["en"],"cmsDataSetPath":null,"sections":[{"uid":"7ea5ba1e-baa9-479c-817d-96dd863f000d","sectionTitle":"Navbar","linkId":"b21ceacd-14fc-4790-bf07-cd21b52fbb35"},{"uid":"2b6287da-d87d-49a0-a2b7-8c9586513026","sectionTitle":"Support Section","linkId":"04af95b3-46ec-4bd9-8727-82e5fa40a4c5"},{"uid":"59ccb4a7-edfe-412a-b32b-f1e813709f0b","sectionTitle":"Footer","linkId":"f61d97c7-84bd-46d3-b339-9ad8b79117d1"}],"pageUserGroups":[],"title":{"en":"Qonti | Le compagnon digital des pharmacies d'officine","fr":"Vide | Commencer à partir de zéro"},"meta":{"desc":{"en":"Qonti aide les pharmaciens d’officine à gagner du temps au quotidien grâce à des outils intuitifs, des modèles de documents, et une base de connaissances métier claire et à jour."},"keywords":{"en":"pharmacie, officine, pharmacien, Qonti, ressources pharmacie, gestion RH, contrats de travail pharmacie, fiches métier, base de connaissances, formation pharmacie, RFA, fournisseurs, groupements"},"socialDesc":{},"socialTitle":{},"structuredData":{}},"metaImage":"","security":{}},{"id":"c68f934e-86ff-44c6-b74d-cf797042707b","linkId":"c68f934e-86ff-44c6-b74d-cf797042707b","name":"CGV","folder":null,"paths":{"en":"cgv","default":"cgv"},"langs":["en"],"cmsDataSetPath":null,"sections":[{"uid":"7ea5ba1e-baa9-479c-817d-96dd863f000d","sectionTitle":"Navbar","linkId":"b21ceacd-14fc-4790-bf07-cd21b52fbb35"},{"uid":"f1ff69e4-d916-4363-a9c0-11dbd417cb1e","sectionTitle":"Support Section","linkId":"8c06b100-2f70-4a9c-999f-e05d8b533a1e"},{"uid":"59ccb4a7-edfe-412a-b32b-f1e813709f0b","sectionTitle":"Footer","linkId":"f61d97c7-84bd-46d3-b339-9ad8b79117d1"}],"pageUserGroups":[],"title":{"en":"Qonti | Le compagnon digital des pharmacies d'officine","fr":"Vide | Commencer à partir de zéro"},"meta":{"desc":{"en":"Qonti aide les pharmaciens d’officine à gagner du temps au quotidien grâce à des outils intuitifs, des modèles de documents, et une base de connaissances métier claire et à jour."},"keywords":{"en":"pharmacie, officine, pharmacien, Qonti, ressources pharmacie, gestion RH, contrats de travail pharmacie, fiches métier, base de connaissances, formation pharmacie, RFA, fournisseurs, groupements"},"socialDesc":{},"socialTitle":{},"structuredData":{}},"metaImage":"","security":{}},{"id":"3b72690d-cde9-40ec-bbdf-03c60470c846","linkId":"3b72690d-cde9-40ec-bbdf-03c60470c846","name":"CGU","folder":null,"paths":{"en":"cgu","default":"cgu"},"langs":["en"],"cmsDataSetPath":null,"sections":[{"uid":"7ea5ba1e-baa9-479c-817d-96dd863f000d","sectionTitle":"Navbar","linkId":"b21ceacd-14fc-4790-bf07-cd21b52fbb35"},{"uid":"6bc28b40-582e-4bd9-a24a-2fb98f588e7c","sectionTitle":"Support Section","linkId":"717be1df-86c9-4b20-a998-1e1e0e096483"},{"uid":"59ccb4a7-edfe-412a-b32b-f1e813709f0b","sectionTitle":"Footer","linkId":"f61d97c7-84bd-46d3-b339-9ad8b79117d1"}],"pageUserGroups":[],"title":{"en":"Qonti | Le compagnon digital des pharmacies d'officine","fr":"Vide | Commencer à partir de zéro"},"meta":{"desc":{"en":"Qonti aide les pharmaciens d’officine à gagner du temps au quotidien grâce à des outils intuitifs, des modèles de documents, et une base de connaissances métier claire et à jour."},"keywords":{"en":"pharmacie, officine, pharmacien, Qonti, ressources pharmacie, gestion RH, contrats de travail pharmacie, fiches métier, base de connaissances, formation pharmacie, RFA, fournisseurs, groupements"},"socialDesc":{},"socialTitle":{},"structuredData":{}},"metaImage":"","security":{}},{"id":"e1648670-62e8-4462-8294-cdf98ec78ab7","linkId":"e1648670-62e8-4462-8294-cdf98ec78ab7","name":"Home","folder":null,"paths":{"en":"home","default":"home"},"langs":["en"],"cmsDataSetPath":null,"sections":[{"uid":"7ea5ba1e-baa9-479c-817d-96dd863f000d","sectionTitle":"Navbar","linkId":"b21ceacd-14fc-4790-bf07-cd21b52fbb35"},{"uid":"2fc1a181-5aa2-4912-ba4b-52bc14dd47da","sectionTitle":"Header","linkId":"c45601f8-7a5e-423d-a961-0a69320d2b55"},{"uid":"8c1dc925-9588-44d4-9be3-69eb7a6958b0","sectionTitle":"Qonti - Pb","linkId":"01e48a05-088f-4e72-b6ee-7e14931f5d38"},{"uid":"95467a86-7dbf-4e70-b378-cffb0a8b10ed","sectionTitle":"Qonti - Solution","linkId":"ae4286a7-2604-43b2-9fe9-d59c3c6e50b5"},{"uid":"f043d58d-cc30-4dca-a215-ce9885629ed5","sectionTitle":"Qonti - Creation","linkId":"b2d80d93-2752-41af-9e73-fa3d2befaaa9"},{"uid":"5724760d-226c-4dcb-bf29-2770038cb89a","sectionTitle":"Video Knowledge Section","linkId":"83083323-2b1d-489d-8e0a-8516180548f4"},{"uid":"6607ea8b-0862-43b6-9156-b6aba5369de4","sectionTitle":"Qonti Back Section","linkId":"d858b48b-5146-4347-bd36-019e48f8d4fa"},{"uid":"b303508b-2046-482f-894a-515db8ca482e","sectionTitle":"Section traçabilité","linkId":"2e95d1ba-c7e4-4c69-956e-bd33333605c1"},{"uid":"b78e66c7-d395-4390-8ff0-337afbc8664d","sectionTitle":"Support Section","linkId":"0e160082-4add-4803-ab87-ea8f46ec283f"},{"uid":"b8d36790-f592-4666-a78f-ca44845ae715","sectionTitle":"CTA Section","linkId":"c317901e-2e90-413f-a883-9c3b71d27f9e"},{"uid":"59ccb4a7-edfe-412a-b32b-f1e813709f0b","sectionTitle":"Footer","linkId":"f61d97c7-84bd-46d3-b339-9ad8b79117d1"}],"pageUserGroups":[],"title":{"en":"Qonti | Le référentiel de connaissances et d’outils pour l’officine","fr":"Vide | Commencer à partir de zéro"},"meta":{"desc":{"en":"Qonti aide les pharmaciens d’officine à centraliser leurs connaissances, partager les informations utiles à l’équipe et accéder à des ressources métier pour faciliter le travail au comptoir."},"keywords":{"en":"pharmacie officine pharmacien Qonti base de connaissances pharmacie ressources pharmacie gestion officine organisation pharmacie formation pharmacie fiches métier pharmacie protocoles officine gestion RH pharmacie contrats de travail pharmacie RFA pharmacie fournisseurs pharmacie groupements pharmacie"},"socialDesc":{},"socialTitle":{},"structuredData":{}},"metaImage":"","security":{}}],"plugins":[{"id":"cd33cf33-e29f-4e8c-ac26-b997fe507ce7","name":"Xano","namespace":"xano"}]};
window.wwg_cacheVersion = 16;
window.wwg_pluginsSettings = pluginsSettings;
window.wwg_disableManifest = false;

/** @type {Lang} */
const defaultLang = window.wwg_designInfo.langs.find(({ default: isDefault }) => isDefault) || {
    lang: 'en',
    default: true,
};

/**
 * @param {Page} page
 * @param {Lang} lang
 * @param {string} [forcedPath]
 */
const registerRoute = (page, lang, forcedPath) => {
    const langSlug = !lang.default || lang.isDefaultPath ? `/${lang.lang}` : '';
    let path =
        forcedPath ||
        (page.id === window.wwg_designInfo.homePageId ? '/' : `/${page.paths[lang.lang] || page.paths.default}`);

    path = convertPathToRouterFormat(path);

    routes.push({
        path: langSlug + path,
        component: wwPage,
        name: `page-${page.id}-${lang.lang}`,
        meta: {
            pageId: page.id,
            lang,
            isPrivate: !!page.pageUserGroups?.length,
        },
        async beforeEnter(to, from) {
            if (to.name === from.name) return;
            //Set page lang
            wwLib.wwLang.defaultLang = defaultLang.lang;
            wwLib.$store.dispatch('front/setLang', lang.lang);

            const backAuthStore = useBackAuthStore(wwLib.$pinia);
            if (!wwLib.wwAuth.plugin) {
                if (!backAuthStore.projectAuth && window.wwg_designInfo.auth) {
                    backAuthStore.setProjectAuth(window.wwg_designInfo.auth);
                }
            }

            //Init plugins
            await initializePlugins();

            //Init integration instances
            await initializeIntegrationInstances();

            if (!wwLib.wwAuth.plugin) {
                await backAuthStore.refresh();
                const projectAuth = backAuthStore.projectAuth || {};

                //Check if private page
                if (page.security?.accessRule === 'authenticated') {
                    if (!backAuthStore.isAuthenticated) {
                        window.location.href = `${wwLib.wwPageHelper.getPagePath(
                            projectAuth.unauthenticatedPageId
                        )}?_source=${to.path}`;
                        return null;
                    } else if (page.security?.accessRoles?.length) {
                        const hasAccess =
                            page.security.accessRolesCondition === 'AND'
                                ? backAuthStore.matchAllRoles(page.security.accessRoles)
                                : backAuthStore.matchAnyRoles(page.security.accessRoles);
                        if (!hasAccess) {
                            window.location.href = `${wwLib.wwPageHelper.getPagePath(
                                projectAuth.unauthorizedPageId
                            )}?_source=${to.path}`;
                            return null;
                        }
                    }
                }
            } else {
                // Deprecated legacy auth plugins, to remove in the future
                if (page.pageUserGroups?.length) {
                    await wwLib.wwAuth.init();

                    // Redirect to not sign in page if not logged
                    if (!wwLib.wwAuth.getIsAuthenticated()) {
                        window.location.href = `${wwLib.wwPageHelper.getPagePath(
                            wwLib.wwAuth.getUnauthenticatedPageId()
                        )}?_source=${to.path}`;

                        return null;
                    }

                    //Check roles are required
                    if (
                        page.pageUserGroups.length > 1 &&
                        !wwLib.wwAuth.matchUserGroups(page.pageUserGroups.map(({ userGroup }) => userGroup))
                    ) {
                        window.location.href = `${wwLib.wwPageHelper.getPagePath(
                            wwLib.wwAuth.getUnauthorizedPageId()
                        )}?_source=${to.path}`;

                        return null;
                    }
                }
            }

            try {
                await import(`@/pages/${page.id.split('_')[0]}.js`);
                await wwLib.wwWebsiteData.fetchPage(page.id);

                //Scroll to section or on top after page change
                if (to.hash) {
                    const targetElement = document.getElementById(to.hash.replace('#', ''));
                    if (targetElement) targetElement.scrollIntoView();
                } else {
                    document.body.scrollTop = document.documentElement.scrollTop = 0;
                }

                return;
            } catch (err) {
                wwLib.$store.dispatch('front/showPageLoadProgress', false);

                if (err.redirectUrl) {
                    return { path: err.redirectUrl || '404' };
                } else {
                    //Any other error: go to target page using window.location
                    window.location = to.fullPath;
                }
            }
        },
    });
};

for (const page of window.wwg_designInfo.pages) {
    for (const lang of window.wwg_designInfo.langs) {
        if (!page.langs.includes(lang.lang)) continue;
        registerRoute(page, lang);
    }
}

const page404 = window.wwg_designInfo.pages.find(page => page.paths.default === '404');
if (page404) {
    for (const lang of window.wwg_designInfo.langs) {
        // Create routes /:lang/:pathMatch(.*)* etc for all langs of the 404 page
        if (!page404.langs.includes(lang.lang)) continue;
        registerRoute(
            page404,
            {
                default: false,
                lang: lang.lang,
            },
            '/:pathMatch(.*)*'
        );
    }
    // Create route /:pathMatch(.*)* using default project lang
    registerRoute(page404, { default: true, isDefaultPath: false, lang: defaultLang.lang }, '/:pathMatch(.*)*');
} else {
    routes.push({
        path: '/:pathMatch(.*)*',
        redirect: null,
        async beforeEnter() {
            window.location.href = '/404';
        },
    });
}

/** @type {RouterOptions} */
let routerOptions;

const isProd = getRuntimeEnvironment() === 'production';

if (isProd && window.wwg_designInfo.baseTag?.href) {
    let baseTag = window.wwg_designInfo.baseTag.href;
    if (!baseTag.startsWith('/')) {
        baseTag = '/' + baseTag;
    }
    if (!baseTag.endsWith('/')) {
        baseTag += '/';
    }

    routerOptions = {
        history: createWebHistory(baseTag),
        routes,
    };
} else {
    routerOptions = {
        history: createWebHistory(),
        routes,
    };
}

router = createRouter({
    ...routerOptions,
    scrollBehavior,
});

//Trigger on page unload
let isFirstNavigation = true;
router.beforeEach(async (to, from) => {
    if (to.name === from.name) return;
    if (!isFirstNavigation) await onPageUnload();
    isFirstNavigation = false;
    wwLib.globalVariables._navigationId++;
    return;
});

//Init page
router.afterEach((to, from, failure) => {
    wwLib.$store.dispatch('front/showPageLoadProgress', false);
    let fromPath = from.path;
    let toPath = to.path;
    if (!fromPath.endsWith('/')) fromPath = fromPath + '/';
    if (!toPath.endsWith('/')) toPath = toPath + '/';
    if (failure || (from.name && toPath === fromPath)) return;
    initializeData(to);
});
/* wwFront:end */

export default router;
