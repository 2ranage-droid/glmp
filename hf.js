(function () {
    'use strict';

    if (window.soft_ui_loaded) return;
    window.soft_ui_loaded = true;

    var KEY_PRESET = 'soft_ui_preset';
    var KEY_BLUR = 'soft_ui_blur';
    var KEY_CARDS = 'soft_ui_cards';
    var CARD_MODES = ['flat', 'tilt', 'stack'];
    var COMPONENT = 'soft_ui';
    var PRESETS = ['crystal', 'mix', 'clay', 'glass', 'emerald', 'bento', 'off'];
    var KEY_MENU_SURFACE = 'soft_ui_menu_surface';
    var MENU_SURFACES = [
        { value: 'glass_clear', uk: 'Скло — прозоре', en: 'Glass — transparent', kind: 'glass', c1: 'rgba(255,255,255,.025)', c2: 'rgba(255,255,255,.01)', c3: 'rgba(255,255,255,.04)', blur: 0, ink: '#fff' },
        { value: 'glass_semi', uk: 'Скло — напівпрозоре', en: 'Glass — translucent', kind: 'glass', c1: 'rgba(255,255,255,.18)', c2: 'rgba(255,255,255,.1)', c3: 'rgba(255,255,255,.2)', blur: 5, ink: '#fff' },
        { value: 'glass_frosted', uk: 'Скло — матове', en: 'Glass — frosted', kind: 'glass', c1: 'rgba(255,255,255,.3)', c2: 'rgba(255,255,255,.17)', c3: 'rgba(255,255,255,.24)', blur: 22, ink: '#fff' },
        { value: 'glass_gloss', uk: 'Скло — глянець', en: 'Glass — glossy', kind: 'gloss', c1: 'rgba(255,255,255,.12)', c2: 'rgba(255,255,255,.04)', c3: 'rgba(255,255,255,.24)', blur: 8, ink: '#fff' },
        { value: 'wood_cherry', uk: 'Дерево — черешня', en: 'Wood — cherry', kind: 'wood', c1: 'rgba(76,31,27,.94)', c2: 'rgba(138,66,48,.92)', c3: 'rgba(48,20,20,.95)', blur: 3, ink: '#fff' },
        { value: 'wood_oak', uk: 'Дерево — дуб', en: 'Wood — oak', kind: 'wood', c1: 'rgba(161,111,55,.94)', c2: 'rgba(215,176,105,.92)', c3: 'rgba(105,68,34,.95)', blur: 2, ink: '#21180e' },
        { value: 'wood_ash', uk: 'Дерево — ясен', en: 'Wood — ash', kind: 'wood', c1: 'rgba(157,151,132,.94)', c2: 'rgba(218,210,185,.94)', c3: 'rgba(105,103,94,.95)', blur: 2, ink: '#171714' },
        { value: 'wood_walnut', uk: 'Дерево — горіх', en: 'Wood — walnut', kind: 'wood', c1: 'rgba(68,42,31,.95)', c2: 'rgba(130,83,52,.93)', c3: 'rgba(42,26,23,.96)', blur: 3, ink: '#fff' },
        { value: 'wood_parquet', uk: 'Дерево — паркет', en: 'Wood — parquet', kind: 'parquet', c1: 'rgba(128,78,39,.95)', c2: 'rgba(194,139,76,.94)', c3: 'rgba(78,45,30,.96)', blur: 2, ink: '#fff' },
        { value: 'wood_slats', uk: 'Дерево — ламелі', en: 'Wood — slats', kind: 'slats', c1: 'rgba(137,91,51,.95)', c2: 'rgba(198,151,91,.93)', c3: 'rgba(82,54,37,.96)', blur: 2, ink: '#fff' },
        { value: 'stone_ceramic', uk: 'Камінь — керамограніт', en: 'Stone — porcelain tile', kind: 'stone', c1: 'rgba(90,96,103,.96)', c2: 'rgba(190,193,190,.95)', c3: 'rgba(55,59,65,.97)', blur: 2, ink: '#fff' },
        { value: 'stone_granite', uk: 'Камінь — граніт', en: 'Stone — granite', kind: 'stone', c1: 'rgba(75,75,82,.97)', c2: 'rgba(164,130,115,.94)', c3: 'rgba(38,40,47,.98)', blur: 2, ink: '#fff' },
        { value: 'stone_marble', uk: 'Камінь — мармур', en: 'Stone — marble', kind: 'marble', c1: 'rgba(225,221,211,.96)', c2: 'rgba(105,119,124,.85)', c3: 'rgba(245,241,232,.96)', blur: 2, ink: '#202326' },
        { value: 'stone_emerald', uk: 'Камінь — смарагдовий кварцит', en: 'Stone — emerald quartzite', kind: 'marble', c1: 'rgba(8,74,61,.97)', c2: 'rgba(61,164,125,.88)', c3: 'rgba(12,43,45,.98)', blur: 2, ink: '#fff' },
        { value: 'stone_red_ukraine', uk: 'Камінь — червоний український граніт', en: 'Stone — Ukrainian red granite', kind: 'stone', c1: 'rgba(105,40,39,.97)', c2: 'rgba(194,104,82,.9)', c3: 'rgba(54,31,37,.98)', blur: 2, ink: '#fff' },
        { value: 'stone_labradorite', uk: 'Камінь — чорний лабрадорит', en: 'Stone — black labradorite', kind: 'stone', c1: 'rgba(20,27,39,.98)', c2: 'rgba(48,84,116,.92)', c3: 'rgba(12,16,25,.99)', blur: 2, ink: '#fff' },
        { value: 'metal_copper', uk: 'Метал — мідь', en: 'Metal — copper', kind: 'metal', c1: 'rgba(112,55,34,.97)', c2: 'rgba(218,131,76,.95)', c3: 'rgba(70,36,30,.98)', blur: 2, ink: '#fff' },
        { value: 'metal_steel', uk: 'Метал — сталь', en: 'Metal — steel', kind: 'metal', c1: 'rgba(49,60,70,.97)', c2: 'rgba(178,194,204,.94)', c3: 'rgba(56,65,75,.98)', blur: 2, ink: '#fff' },
        { value: 'metal_carbon', uk: 'Метал — карбон', en: 'Metal — carbon', kind: 'carbon', c1: 'rgba(17,19,22,.98)', c2: 'rgba(71,76,82,.94)', c3: 'rgba(9,10,12,.99)', blur: 1, ink: '#fff' },
        { value: 'metal_bronze', uk: 'Метал — бронза', en: 'Metal — bronze', kind: 'metal', c1: 'rgba(92,62,37,.97)', c2: 'rgba(189,139,77,.94)', c3: 'rgba(58,42,32,.98)', blur: 2, ink: '#fff' },
        { value: 'metal_gold', uk: 'Метал — золото', en: 'Metal — gold', kind: 'metal', c1: 'rgba(124,88,27,.97)', c2: 'rgba(245,207,91,.95)', c3: 'rgba(97,64,23,.98)', blur: 2, ink: '#21180a' },
        { value: 'metal_silver', uk: 'Метал — срібло', en: 'Metal — silver', kind: 'metal', c1: 'rgba(111,121,130,.96)', c2: 'rgba(230,235,238,.95)', c3: 'rgba(91,101,112,.98)', blur: 2, ink: '#1d2328' },
        { value: 'metal_white_gold', uk: 'Метал — біле золото', en: 'Metal — white gold', kind: 'metal', c1: 'rgba(135,132,119,.96)', c2: 'rgba(247,239,209,.95)', c3: 'rgba(107,104,99,.97)', blur: 2, ink: '#20201d' },
        { value: 'metal_platinum', uk: 'Метал — платина', en: 'Metal — platinum', kind: 'metal', c1: 'rgba(103,111,120,.96)', c2: 'rgba(218,224,228,.95)', c3: 'rgba(83,91,103,.98)', blur: 2, ink: '#1c2228' },
        { value: 'mineral_opal', uk: 'Мінерал — ефіопський опал', en: 'Mineral — Ethiopian opal', kind: 'opal', c1: 'rgba(27,64,83,.92)', c2: 'rgba(233,145,170,.84)', c3: 'rgba(83,151,161,.91)', blur: 5, ink: '#fff' },
        { value: 'mineral_tourmaline', uk: 'Мінерал — кавуновий турмалін', en: 'Mineral — watermelon tourmaline', kind: 'mineral', c1: 'rgba(30,116,87,.95)', c2: 'rgba(221,91,119,.92)', c3: 'rgba(25,71,70,.97)', blur: 3, ink: '#fff' },
        { value: 'mineral_malachite', uk: 'Мінерал — малахіт', en: 'Mineral — malachite', kind: 'mineral', c1: 'rgba(8,93,66,.97)', c2: 'rgba(59,178,121,.93)', c3: 'rgba(5,54,48,.98)', blur: 3, ink: '#fff' },
        { value: 'mineral_jade', uk: 'Мінерал — нефрит', en: 'Mineral — jade', kind: 'mineral', c1: 'rgba(16,91,75,.97)', c2: 'rgba(104,174,137,.93)', c3: 'rgba(13,53,52,.98)', blur: 3, ink: '#fff' },
        { value: 'mineral_amethyst', uk: 'Мінерал — аметист', en: 'Mineral — amethyst', kind: 'mineral', c1: 'rgba(62,43,111,.97)', c2: 'rgba(164,112,199,.93)', c3: 'rgba(34,27,73,.98)', blur: 3, ink: '#fff' },
        { value: 'mineral_bismuth', uk: 'Мінерал — кристали вісмуту', en: 'Mineral — bismuth crystals', kind: 'bismuth', c1: 'rgba(38,78,137,.97)', c2: 'rgba(207,85,142,.94)', c3: 'rgba(35,43,111,.98)', blur: 3, ink: '#fff' },
        { value: 'mineral_diamond', uk: 'Мінерал — діамант', en: 'Mineral — brilliant-cut diamond', kind: 'mineral', c1: 'rgba(74,104,129,.95)', c2: 'rgba(207,231,242,.94)', c3: 'rgba(47,70,103,.97)', blur: 3, ink: '#17232c' },
        { value: 'mineral_emerald', uk: 'Мінерал — смарагд', en: 'Mineral — emerald', kind: 'mineral', c1: 'rgba(4,91,55,.97)', c2: 'rgba(52,195,119,.91)', c3: 'rgba(5,53,51,.98)', blur: 3, ink: '#fff' },
        { value: 'mineral_almaz', uk: 'Мінерал — алмаз', en: 'Mineral — diamond', kind: 'mineral', c1: 'rgba(89,112,130,.96)', c2: 'rgba(224,238,244,.94)', c3: 'rgba(55,74,96,.98)', blur: 3, ink: '#17232c' },
        { value: 'mineral_ruby', uk: 'Мінерал — бірманський рубін', en: 'Mineral — Burmese ruby', kind: 'mineral', c1: 'rgba(105,14,43,.98)', c2: 'rgba(224,66,95,.93)', c3: 'rgba(52,10,32,.99)', blur: 3, ink: '#fff' },
        { value: 'mineral_jadeite', uk: 'Мінерал — імператорський жадеїт', en: 'Mineral — imperial jadeite', kind: 'mineral', c1: 'rgba(75,133,100,.95)', c2: 'rgba(203,227,178,.93)', c3: 'rgba(41,88,72,.98)', blur: 3, ink: '#16241b' },
        { value: 'mineral_painite', uk: 'Мінерал — пейніт', en: 'Mineral — painite', kind: 'mineral', c1: 'rgba(82,38,34,.98)', c2: 'rgba(179,92,63,.93)', c3: 'rgba(41,25,35,.99)', blur: 3, ink: '#fff' }
    ];

    function menuSurface(value) {
        for (var i = 0; i < MENU_SURFACES.length; i++) if (MENU_SURFACES[i].value === value) return MENU_SURFACES[i];
        return MENU_SURFACES[2];
    }

    function menuSurfaceBackground(surface) {
        var base = 'linear-gradient(135deg,' + surface.c1 + ',' + surface.c2 + ' 52%,' + surface.c3 + ')';
        if (surface.kind === 'glass') return 'linear-gradient(160deg,' + surface.c1 + ',' + surface.c2 + ' 60%,' + surface.c3 + ')';
        if (surface.kind === 'gloss') return 'linear-gradient(165deg,rgba(255,255,255,.52) 0%,rgba(255,255,255,.08) 22%,transparent 48%),linear-gradient(135deg,' + surface.c1 + ',' + surface.c2 + ' 55%,' + surface.c3 + ')';
        if (surface.kind === 'wood') return 'repeating-linear-gradient(94deg,rgba(20,12,8,.22) 0 2px,transparent 2px 13px,rgba(255,255,255,.09) 14px 16px,transparent 16px 31px),' + base;
        if (surface.kind === 'parquet') return 'repeating-linear-gradient(90deg,rgba(35,20,10,.24) 0 2px,transparent 2px 29px),repeating-linear-gradient(0deg,rgba(255,240,204,.14) 0 2px,transparent 2px 29px),' + base;
        if (surface.kind === 'slats') return 'repeating-linear-gradient(90deg,rgba(25,16,10,.36) 0 3px,transparent 3px 22px,rgba(255,236,201,.12) 23px 25px,transparent 25px 42px),' + base;
        if (surface.kind === 'marble') return 'repeating-linear-gradient(126deg,transparent 0 18px,rgba(255,255,255,.24) 19px,transparent 22px 42px),linear-gradient(135deg,' + surface.c1 + ',' + surface.c2 + ' 48%,' + surface.c3 + ')';
        if (surface.kind === 'stone') return 'radial-gradient(circle at 18% 28%,rgba(255,255,255,.38) 0 1px,transparent 2px),radial-gradient(circle at 76% 68%,rgba(0,0,0,.3) 0 1.4px,transparent 2.2px),radial-gradient(circle at 52% 18%,rgba(255,255,255,.22) 0 1px,transparent 1.8px),' + base;
        if (surface.kind === 'metal') return 'repeating-linear-gradient(0deg,rgba(255,255,255,.1) 0 1px,transparent 1px 4px),linear-gradient(105deg,' + surface.c1 + ',' + surface.c2 + ' 30%,' + surface.c3 + ' 54%,' + surface.c2 + ' 72%,' + surface.c1 + ')';
        if (surface.kind === 'carbon') return 'repeating-linear-gradient(45deg,rgba(255,255,255,.1) 0 2px,transparent 2px 7px),repeating-linear-gradient(-45deg,rgba(0,0,0,.3) 0 2px,transparent 2px 7px),' + base;
        if (surface.kind === 'bismuth') return 'repeating-linear-gradient(135deg,transparent 0 8px,rgba(255,214,113,.45) 9px 11px,transparent 12px 20px),linear-gradient(135deg,' + surface.c1 + ',' + surface.c2 + ' 47%,' + surface.c3 + ')';
        if (surface.kind === 'opal') return 'radial-gradient(ellipse at 18% 25%,rgba(124,221,225,.52),transparent 42%),radial-gradient(ellipse at 78% 70%,rgba(244,123,191,.48),transparent 43%),linear-gradient(135deg,' + surface.c1 + ',' + surface.c2 + ' 50%,' + surface.c3 + ')';
        return 'radial-gradient(ellipse at 24% 18%,rgba(255,255,255,.22),transparent 44%),radial-gradient(ellipse at 78% 82%,rgba(0,0,0,.2),transparent 48%),' + base;
    }

    function getMenuSurface() {
        var value = '';
        try { value = Lampa.Storage.get(KEY_MENU_SURFACE, 'glass_frosted'); } catch (e) {}
        return menuSurface(value);
    }

    var I18N = {
        uk: {
            title: 'Soft UI — стиль інтерфейсу',
            crystal: 'Crystal — матове скло',
            preset: 'Стиль',
            presetDesc: 'Оформлення меню, кнопок, карток і налаштувань',
            mix: 'Як на макетах (зелене скло + плити)',
            ws: 'Простір',
            wsSearch: 'Пошук',
            wsContinue: 'Продовжити перегляд',
            wsEmpty: 'Історія порожня',
            wsOpen: 'Відкрити',
            wsBook: 'Закладки',
            wsLike: 'Подобається',
            wsLater: 'Дивитись пізніше',
            wsMovies: 'Фільми',
            wsSeries: 'Серіали',
            wsCartoons: 'Мультфільми',
            wsAnime: 'Аніме',
            wsCatalog: 'Каталог',
            wsReleases: 'Релізи',
            clay: 'Clay — м’яка глина',
            glass: 'Liquid Glass — скло',
            emerald: 'Emerald — смарагд',
            bento: 'Bento — темні блоки',
            off: 'Вимкнено',
            cards: 'Розкладка карток',
            cardsDesc: 'Як розміщуються постери в рядках на головній',
            flat: 'Звичайна',
            tilt: 'Скляні плити (як зображення 7)',
            stack: 'Кольорові плити (як зображення 8)',
            blur: 'Розмиття скла',
            blurDesc: 'Красивіше, але на слабких приставках може гальмувати',
            menuMaterial: 'Матеріал панелі меню',
            menuMaterialDesc: 'Скло, дерево, камінь, метал або мінерал',
            on: 'Увімкнено',
            no: 'Вимкнено'
        },
        en: {
            title: 'Soft UI — interface style',
            crystal: 'Crystal — frosted glass',
            preset: 'Style',
            presetDesc: 'Look of the menu, buttons, cards and settings',
            mix: 'Like the mockups (green glass + slabs)',
            ws: 'Workspace',
            wsSearch: 'Search',
            wsContinue: 'Continue watching',
            wsEmpty: 'History is empty',
            wsOpen: 'Open',
            wsBook: 'Bookmarks',
            wsLike: 'Liked',
            wsLater: 'Watch later',
            wsMovies: 'Movies',
            wsSeries: 'Series',
            wsCartoons: 'Cartoons',
            wsAnime: 'Anime',
            wsCatalog: 'Catalog',
            wsReleases: 'Releases',
            clay: 'Clay — soft clay',
            glass: 'Liquid Glass',
            emerald: 'Emerald — green glass',
            bento: 'Bento — dark blocks',
            off: 'Off',
            cards: 'Card layout',
            cardsDesc: 'How posters are arranged in home rows',
            flat: 'Normal',
            tilt: 'Glass plates (like image 7)',
            stack: 'Colour slabs (like image 8)',
            blur: 'Glass blur',
            blurDesc: 'Prettier, but can lag on weak devices',
            menuMaterial: 'Menu panel material',
            menuMaterialDesc: 'Choose glass, wood, stone, metal or mineral',
            on: 'On',
            no: 'Off'
        }
    };

    function lang() {
        var l = '';
        try { l = String(Lampa.Storage.get('language', '') || '').toLowerCase(); } catch (e) {}
        return l.indexOf('uk') === 0 ? 'uk' : (l.indexOf('ru') === 0 ? 'uk' : 'en');
    }

    function t(k) {
        var d = I18N[lang()];
        return d[k] !== undefined ? d[k] : I18N.en[k];
    }

    function getPreset() {
        var v = '';
        try { v = Lampa.Storage.get(KEY_PRESET, 'crystal'); } catch (e) {}
        return PRESETS.indexOf(v) === -1 ? 'crystal' : v;
    }

    function getCards() {
        var v = 'tilt';
        try { v = Lampa.Storage.get(KEY_CARDS, 'tilt'); } catch (e) {}
        return CARD_MODES.indexOf(v) === -1 ? 'tilt' : v;
    }

    function getBlur() {
        var v = 'on';
        try { v = Lampa.Storage.get(KEY_BLUR, 'on'); } catch (e) {}
        return v !== 'off' && v !== false && v !== 'false';
    }

    /* ---------- значки меню ---------- */

    var FALLBACK_ICONS = {
        main: '<svg viewBox="0 0 24 24" fill="none"><path d="M4 11.5L12 4l8 7.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1v-8.5z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>',
        movie: '<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" stroke-width="1.9"/><path d="M10 9.5l5 2.5-5 2.5v-5z" fill="currentColor"/></svg>',
        tv: '<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="6" width="18" height="12" rx="2.5" stroke="currentColor" stroke-width="1.9"/><path d="M8 21h8M12 18v3" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
        cartoon: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.9"/><circle cx="9.2" cy="10.5" r="1.2" fill="currentColor"/><circle cx="14.8" cy="10.5" r="1.2" fill="currentColor"/><path d="M8.5 14.5c1 1.6 2.2 2.2 3.5 2.2s2.5-.6 3.5-2.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
        anime: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 3l2.5 5.5L20 11l-5.5 2.5L12 19l-2.5-5.5L4 11l5.5-2.5L12 3z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
        catalog: '<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="6.5" height="6.5" rx="1.5" stroke="currentColor" stroke-width="1.8"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" stroke="currentColor" stroke-width="1.8"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" stroke="currentColor" stroke-width="1.8"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" stroke="currentColor" stroke-width="1.8"/></svg>',
        relise: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 3v13m0 0l-4-4m4 4l4-4M5 20h14" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        search: '<svg viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="1.9"/><path d="M16 16l4.5 4.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
        favorite: '<svg viewBox="0 0 24 24" fill="none"><path d="M6 4h12a1 1 0 0 1 1 1v15l-7-4-7 4V5a1 1 0 0 1 1-1z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>',
        history: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.9"/><path d="M12 7.5V12l3 2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>',
        settings: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.9"/><path d="M12 3v2.2M12 18.8V21M3 12h2.2M18.8 12H21M5.6 5.6l1.6 1.6M16.8 16.8l1.6 1.6M18.4 5.6l-1.6 1.6M7.2 16.8l-1.6 1.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
    };

    function pickFallbackSymbol(item) {
        if (!item) return FALLBACK_ICONS.catalog;
        var act = String(item.getAttribute('data-action') || '').toLowerCase();
        var txt = String(item.textContent || '').trim().toLowerCase();

        if (act === 'main' || txt.indexOf('головн') === 0 || txt === 'home') return FALLBACK_ICONS.main;
        if (act === 'movie' || txt.indexOf('фільм') === 0 || txt === 'movies') return FALLBACK_ICONS.movie;
        if (act === 'tv' || txt.indexOf('серіал') === 0 || txt === 'series' || txt === 'tv') return FALLBACK_ICONS.tv;
        if (act === 'cartoon' || txt.indexOf('мультф') === 0 || txt === 'cartoons') return FALLBACK_ICONS.cartoon;
        if (act === 'anime' || txt.indexOf('аніме') === 0 || txt === 'anime') return FALLBACK_ICONS.anime;
        if (act === 'catalog' || txt.indexOf('каталог') === 0 || txt === 'catalog') return FALLBACK_ICONS.catalog;
        if (act === 'relise' || txt.indexOf('реліз') === 0 || txt === 'releases') return FALLBACK_ICONS.relise;
        if (act === 'search' || txt.indexOf('пошук') === 0 || txt === 'search') return FALLBACK_ICONS.search;
        if (act === 'favorite' || act === 'bookmarks' || txt.indexOf('заклад') === 0 || txt.indexOf('обране') === 0 || txt === 'favorites') return FALLBACK_ICONS.favorite;
        if (act === 'history' || txt.indexOf('істор') === 0 || txt === 'history') return FALLBACK_ICONS.history;
        if (act === 'settings' || txt.indexOf('налашт') === 0 || txt === 'settings') return FALLBACK_ICONS.settings;
        return FALLBACK_ICONS.catalog;
    }

    /* ---------- CSS ---------- */

    var CSS = [
        /* ===== palettes ===== */
        'body.softui-crystal{',
            '--su-bg:radial-gradient(40% 40% at 5% 15%,#7b4dff 0%,transparent 100%),radial-gradient(35% 45% at 25% 65%,#008b9c 0%,transparent 100%),radial-gradient(40% 45% at 0% 100%,#ff4d8d 0%,transparent 100%),radial-gradient(60% 60% at 80% 25%,#2450c8 0%,transparent 100%),#14171f;',
            '--su-panel:rgba(255,255,255,.12);--su-panel-2:rgba(255,255,255,.18);',
            '--su-line:rgba(255,255,255,.3);',
            '--su-focus-bg:linear-gradient(145deg,rgba(255,255,255,.4),rgba(46,155,240,.45) 45%,rgba(46,155,240,.25));--su-focus-fg:#fff;',
            '--su-accent:#8ccbff;--su-glow:rgba(46,155,240,.45);',
            '--su-radius:1.3em;--su-pill:2em;',
            '--su-shadow:0 .4em 1em rgba(0,0,0,.3),inset .1em .1em .35em rgba(255,255,255,.3);',
            '--su-shadow-focus:inset .12em .18em .35em rgba(255,255,255,.45),inset -.18em -.3em .6em rgba(10,40,120,.35),0 .5em 1.2em rgba(0,0,0,.3);',
        '}',
        'body.softui-clay{',
            '--su-bg:linear-gradient(160deg,#2c4549 0%,#33524f 55%,#2e4a44 100%);',
            '--su-panel:rgba(233,223,210,.11);--su-panel-2:rgba(233,223,210,.18);',
            '--su-line:rgba(255,255,255,.14);',
            '--su-focus-bg:#efe4d6;--su-focus-fg:#2b3a39;',
            '--su-accent:#f2c3a5;--su-glow:rgba(242,195,165,.48);',
            '--su-radius:1.25em;--su-pill:2em;',
            '--su-shadow:0 .45em 1.1em rgba(0,0,0,.28),inset 0 .08em 0 rgba(255,255,255,.20),inset 0 -.12em .3em rgba(0,0,0,.14);',
            '--su-shadow-focus:0 .7em 1.6em rgba(0,0,0,.35),0 0 0 .22em var(--su-glow),inset 0 .1em 0 rgba(255,255,255,.7);',
        '}',
        'body.softui-glass{',
            '--su-bg:radial-gradient(90% 70% at 15% 0%,#2a1f4d 0%,transparent 60%),radial-gradient(80% 60% at 95% 100%,#0d3b57 0%,transparent 60%),#0a0c12;',
            '--su-panel:rgba(255,255,255,.07);--su-panel-2:rgba(255,255,255,.13);',
            '--su-line:rgba(255,255,255,.22);',
            '--su-focus-bg:rgba(255,255,255,.94);--su-focus-fg:#111827;',
            '--su-accent:#6ad1ff;--su-glow:rgba(106,209,255,.58);',
            '--su-radius:1.3em;--su-pill:2em;',
            '--su-shadow:0 .5em 1.2em rgba(0,0,0,.35),inset 0 .08em 0 rgba(255,255,255,.35),inset 0 -.1em .4em rgba(106,209,255,.10);',
            '--su-shadow-focus:0 .8em 1.8em -.2em var(--su-glow),0 0 0 .12em rgba(255,255,255,.65),inset 0 .1em 0 rgba(255,255,255,.7);',
        '}',
        'body.softui-emerald{',
            '--su-bg:radial-gradient(120% 80% at 50% -10%,#10805f 0%,#08402f 45%,#020906 100%);',
            '--su-panel:rgba(255,255,255,.08);--su-panel-2:rgba(255,255,255,.15);',
            '--su-line:rgba(255,255,255,.20);',
            '--su-focus-bg:#fff;--su-focus-fg:#06251c;',
            '--su-accent:#2fe0a6;--su-glow:rgba(47,224,166,.52);',
            '--su-radius:1.3em;--su-pill:2em;',
            '--su-shadow:0 .4em 1em rgba(0,0,0,.35),inset 0 .08em 0 rgba(255,255,255,.22);',
            '--su-shadow-focus:0 .6em 1.5em rgba(0,0,0,.4),0 0 0 .2em var(--su-glow);',
        '}',
        'body.softui-bento{',
            '--su-bg:linear-gradient(180deg,#2b2b2d 0%,#1c1c1e 100%);',
            '--su-panel:rgba(120,120,125,.28);--su-panel-2:rgba(170,170,175,.34);',
            '--su-line:rgba(255,255,255,.10);',
            '--su-focus-bg:#dcdcdc;--su-focus-fg:#1d1d1f;',
            '--su-accent:#c9ff2f;--su-glow:rgba(201,255,47,.48);',
            '--su-radius:1.6em;--su-pill:1.6em;',
            '--su-shadow:inset 0 .06em 0 rgba(255,255,255,.12);',
            '--su-shadow-focus:0 0 0 .2em var(--su-accent),0 .6em 1.5em rgba(0,0,0,.4);',
        '}',
        'body.softui-mix{',
            '--su-bg:radial-gradient(130% 75% at 50% -12%,#12906b 0%,#0a4a38 38%,#031510 70%,#010403 100%);',
            '--su-panel:rgba(255,255,255,.07);--su-panel-2:rgba(255,255,255,.14);',
            '--su-line:rgba(255,255,255,.20);',
            '--su-focus-bg:#fff;--su-focus-fg:#06251c;',
            '--su-accent:#c9ff2f;--su-glow:rgba(201,255,47,.52);',
            '--su-radius:1.3em;--su-pill:2em;',
            '--su-shadow:0 .4em 1em rgba(0,0,0,.35),inset 0 .08em 0 rgba(255,255,255,.22);',
            '--su-shadow-focus:0 .6em 1.5em rgba(0,0,0,.4),0 0 0 .2em var(--su-glow);',
        '}',

        /* ===== background ===== */
        'body.softui{background:var(--su-bg) !important;background-attachment:fixed;}',

        /* ===== header ===== */
        'body.softui .head__action{border-radius:var(--su-pill);transition:background-color .22s ease,box-shadow .25s ease,transform .25s ease;}',
        'body.softui .head__action.focus,body.softui .head__action.hover{background:var(--su-focus-bg);color:var(--su-focus-fg);box-shadow:var(--su-shadow-focus);}',
        'body.softui .head__action.focus svg [stroke],body.softui .head__action.hover svg [stroke]{stroke:var(--su-focus-fg);}',
        'body.softui .head__action.focus svg [fill]:not([fill="none"]),body.softui .head__action.hover svg [fill]:not([fill="none"]){fill:var(--su-focus-fg);}',

        /* ===== buttons ===== */
        'body.softui .simple-button,body.softui .full-start__button,body.softui .full-start-new__button,body.softui .items-line__more{',
            'background:var(--su-panel);border:.07em solid var(--su-line);border-radius:var(--su-pill);box-shadow:var(--su-shadow);',
            'transition:background-color .22s ease,box-shadow .25s ease,transform .25s ease;',
        '}',
        'body.softui .simple-button.focus,body.softui .full-start__button.focus,body.softui .full-start-new__button.focus,body.softui .items-line__more.focus{',
            'background:var(--su-focus-bg);color:var(--su-focus-fg);border-color:transparent;box-shadow:var(--su-shadow-focus);transform:translateY(-.06em);',
        '}',
        'body.softui .full-start__button.focus svg [stroke],body.softui .simple-button.focus svg [stroke]{stroke:var(--su-focus-fg);}',
        'body.softui .full-start__button.focus svg [fill]:not([fill="none"]),body.softui .simple-button.focus svg [fill]:not([fill="none"]){fill:var(--su-focus-fg);}',

        /* ===== poster cards ===== */
        'body.softui .card__img{border-radius:var(--su-radius);box-shadow:0 .5em 1.2em rgba(0,0,0,.35);}',
        'body.softui .card__view{border-radius:var(--su-radius);}',
        'body.softui .card.focus .card__view::after,body.softui .card.hover .card__view::after{',
            'border:.28em solid var(--su-accent);border-radius:calc(var(--su-radius) + .45em);',
            'box-shadow:0 0 1.6em var(--su-glow);',
        '}',
        'body.softui .card__vote,body.softui .card__quality,body.softui .card__type,body.softui .card__marker > span{border-radius:.7em;}',
        'body.softui .card__quality{background:var(--su-accent);color:#101010;}',

        /* ===== settings ===== */
        'body.softui .settings__content{background:var(--su-bg);border-left:.07em solid var(--su-line);}',
        'body.softui .settings-folder,body.softui .settings-param{margin:.25em .8em;border-radius:var(--su-radius);transition:background-color .22s ease,box-shadow .25s ease;}',
        'body.softui .settings-folder.focus,body.softui .settings-param.focus{background:var(--su-focus-bg);color:var(--su-focus-fg);box-shadow:var(--su-shadow-focus);}',
        'body.softui .settings-folder.focus .settings-folder__icon svg [stroke],body.softui .settings-param.focus svg [stroke]{stroke:var(--su-focus-fg);}',
        'body.softui .settings-param__descr{opacity:.6;}',

        /* ===== select lists / modal ===== */
        'body.softui .selectbox__content,body.softui .modal__content{',
            'background:var(--su-panel-2);border:.07em solid var(--su-line);border-radius:calc(var(--su-radius) * 1.3);box-shadow:var(--su-shadow);',
        '}',
        'body.softui .selectbox-item{border-radius:var(--su-radius);margin:.15em .5em;}',
        'body.softui .selectbox-item.focus{background:var(--su-focus-bg);color:var(--su-focus-fg);box-shadow:var(--su-shadow-focus);}',
        'body.softui .selectbox-item.focus .selectbox-item__checkbox{border-color:var(--su-focus-fg);}',

        /* ===== torrents / online lists ===== */
        'body.softui .torrent-item,body.softui .online,body.softui .selector.online-prestige{border-radius:var(--su-radius);}',
        'body.softui .torrent-item.focus,body.softui .online.focus,body.softui .online-prestige.focus{box-shadow:var(--su-shadow-focus);}',

        /* ===== focus ring on misc selectors ===== */
        'body.softui .navigation-tabs__button{border-radius:var(--su-pill);}',
        'body.softui .navigation-tabs__button.focus{background:var(--su-focus-bg);color:var(--su-focus-fg);box-shadow:var(--su-shadow-focus);}',
        'body.softui .full-descr__tag.focus,body.softui .tag-count.focus,body.softui .full-person.focus{border-radius:var(--su-radius);box-shadow:var(--su-shadow-focus);}',
        'body.softui .items-line__title{letter-spacing:.01em;}'
    ].join('\n');

    var BLUR_CSS = [
        'body.softui.softui-blur .selectbox__content,',
        'body.softui.softui-blur .modal__content,',
        'body.softui.softui-blur .simple-button,',
        'body.softui.softui-blur .full-start__button,',
        'body.softui.softui-blur .full-start-new__button{',
            '-webkit-backdrop-filter:blur(1.1em) saturate(1.3);backdrop-filter:blur(1.1em) saturate(1.3);',
        '}',
        'body.softui-glass.softui-blur .head__action.focus{',
            '-webkit-backdrop-filter:blur(.8em);backdrop-filter:blur(.8em);',
        '}'
    ].join('\n');

    var CARDS_CSS = [
        'body.softui-cards-tilt .items-line .card{',
            'position:relative;z-index:1;margin-right:-6.2em;transform-origin:0% 50%;',
            'transform:perspective(900px) rotateY(-34deg) scale(.9);',
            'transition:transform .32s cubic-bezier(.22,1,.36,1),margin .32s cubic-bezier(.22,1,.36,1);',
            'will-change:transform;',
        '}',
        'body.softui-cards-tilt .items-line .card .card__body,',
        'body.softui-cards-tilt .items-line .card .card__title{',
            'opacity:0;pointer-events:none;transition:opacity .2s ease,transform .25s ease;',
        '}',
        'body.softui-cards-tilt .items-line .card__img{',
            'box-shadow:inset .12em .12em 0 rgba(235,200,245,.40),inset 0 0 0 .06em rgba(255,255,255,.12),0 .9em 1.5em rgba(0,0,0,.55);',
        '}',
        'body.softui-cards-tilt .items-line .card__view{filter:brightness(.58) saturate(.85);transition:filter .3s ease;}',
        'body.softui-cards-tilt .items-line .card.focus,body.softui-cards-tilt .items-line .card.hover{',
            'z-index:8;margin-right:1.6em;margin-left:.35em;',
            'transform:perspective(900px) rotateY(0deg) translateY(-.7em) scale(1.1);',
        '}',
        'body.softui-cards-tilt .items-line .card.focus .card__body,',
        'body.softui-cards-tilt .items-line .card.hover .card__body,',
        'body.softui-cards-tilt .items-line .card.focus .card__title,',
        'body.softui-cards-tilt .items-line .card.hover .card__title{',
            'position:relative;z-index:9;opacity:1;transform:translateY(.35em);',
        '}',
        'body.softui-cards-tilt .items-line .card.focus .card__view,body.softui-cards-tilt .items-line .card.hover .card__view{filter:none;}',
        'body.softui-cards-tilt .items-line .card.focus .card__img{box-shadow:inset .12em .12em 0 rgba(255,255,255,.65),0 0 2.6em var(--su-glow,rgba(201,255,47,.4));}',

        'body.softui-cards-stack .items-line .card{',
            '--slab:#ffe51f;position:relative;z-index:1;margin-right:-6.4em;transform-origin:0% 100%;',
            'transform:perspective(1100px) rotateY(-18deg) rotateZ(-1.5deg) translateY(.4em);',
            'transition:transform .32s cubic-bezier(.22,1,.36,1),margin .32s cubic-bezier(.22,1,.36,1);',
            'will-change:transform;',
        '}',
        'body.softui-cards-stack .items-line .card .card__body,',
        'body.softui-cards-stack .items-line .card .card__title{',
            'opacity:0;pointer-events:none;transition:opacity .2s ease,transform .25s ease;',
        '}',
        'body.softui-cards-stack .items-line .card:nth-child(4n+2){--slab:#ff7a00;}',
        'body.softui-cards-stack .items-line .card:nth-child(4n+3){--slab:#38c8ff;}',
        'body.softui-cards-stack .items-line .card:nth-child(4n+4){--slab:#c9ff2f;}',
        'body.softui-cards-stack .items-line .card__img{',
            'box-shadow:.1em .1em 0 var(--slab),.2em .2em 0 var(--slab),.3em .3em 0 var(--slab),.4em .4em 0 var(--slab),.5em .5em 0 var(--slab),.6em .6em 0 var(--slab),.7em .7em 0 var(--slab),1.2em 1.2em 1.6em rgba(0,0,0,.55);',
        '}',
        'body.softui-cards-stack .items-line .card.focus,body.softui-cards-stack .items-line .card.hover{',
            'z-index:8;margin-right:4.2em;margin-left:.65em;',
            'transform:perspective(1100px) rotateY(0deg) rotateZ(0deg) translateY(-.9em) scale(1.12);',
        '}',
        'body.softui-cards-stack .items-line .card.focus .card__body,',
        'body.softui-cards-stack .items-line .card.hover .card__body,',
        'body.softui-cards-stack .items-line .card.focus .card__title,',
        'body.softui-cards-stack .items-line .card.hover .card__title{',
            'position:relative;z-index:9;opacity:1;transform:translateY(.45em);',
        '}'
    ].join('\n');

    /* ---------- workspace page ---------- */

    var WS_CSS = [
        '.sw{box-sizing:border-box;height:calc(100vh - 6.2em);padding:.4em 2.4em 1.2em 1.6em;display:grid;gap:1.1em;',
            'grid-template-columns:minmax(0,1.9fr) minmax(0,.85fr);grid-template-rows:3.4em minmax(0,1fr) 11.5em;',
            'grid-template-areas:"hero search" "hero stack" "chips fan";}',
        '.sw .selector{outline:none;}',
        '.sw__tile{position:relative;overflow:hidden;background:#4b4b4e;color:#ececec;box-shadow:inset 0 .08em 0 rgba(255,255,255,.16),0 .6em 1.4em rgba(0,0,0,.35);transition:transform .3s cubic-bezier(.22,1,.36,1),box-shadow .3s ease,background-color .25s ease;}',
        '.sw__tile.focus{box-shadow:0 0 0 .22em var(--su-accent,#c9ff2f),0 0 1.8em var(--su-glow,rgba(201,255,47,.35)),0 .8em 1.8em rgba(0,0,0,.45);transform:scale(1.012);}',
        '.sw__hero{grid-area:hero;border-radius:2.4em;background:#3e3e41;}',
        '.sw__hero-img{position:absolute;top:0;left:0;right:0;bottom:0;background-size:cover;background-position:center;opacity:.9;}',
        '.sw__hero::after{content:"";position:absolute;top:0;left:0;right:0;bottom:0;background:linear-gradient(180deg,rgba(0,0,0,0) 35%,rgba(0,0,0,.72) 100%);}',
        '.sw__hero-meta{position:absolute;left:2em;right:2em;bottom:5.6em;z-index:2;}',
        '.sw__kicker{font-size:1.05em;opacity:.75;margin-bottom:.4em;letter-spacing:.04em;}',
        '.sw__title{font-size:2.3em;line-height:1.1;font-weight:600;}',
        '.sw__pill{position:absolute;z-index:2;left:1.4em;bottom:1.4em;height:3em;min-width:15em;padding:0 1.4em 0 .5em;border-radius:3em;background:#dcdcdc;color:#202022;display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;font-weight:600;}',
        '.sw__dot{width:2em;height:2em;border-radius:50%;background:#202022;color:#fff;margin-right:.8em;display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center;font-size:.9em;}',
        '.sw__search{grid-area:search;border-radius:3em;display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;padding:0 1.5em;font-size:1.15em;}',
        '.sw__search svg{width:1.3em;height:1.3em;-webkit-flex-shrink:0;flex-shrink:0;}',
        '.sw__search span{opacity:.6;margin-left:.7em;}',
        '.sw__stack{grid-area:stack;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;padding:.6em 0 .3em;}',
        '.sw__layer{border-radius:1.9em;height:7.4em;padding:1.1em 1.4em;margin-top:-3.3em;display:-webkit-flex;display:flex;-webkit-align-items:flex-start;align-items:flex-start;transition:transform .34s cubic-bezier(.22,1,.36,1),box-shadow .3s ease;}',
        '.sw__layer:first-child{margin-top:0;}',
        '.sw__layer:nth-child(1){background:#5d5d60;z-index:1;}',
        '.sw__layer:nth-child(2){background:#8b8b8e;z-index:2;color:#1c1c1e;}',
        '.sw__layer:nth-child(3){background:#d4d4d6;z-index:3;color:#1c1c1e;}',
        '.sw__layer.focus{-webkit-transform:translateX(-.9em);transform:translateX(-.9em);}',
        '.sw__layer-dot{width:1.5em;height:2.1em;border-radius:1em;border:.08em solid currentColor;opacity:.55;margin-right:1em;-webkit-flex-shrink:0;flex-shrink:0;}',
        '.sw__layer-name{font-size:1.2em;font-weight:600;}',
        '.sw__layer-count{opacity:.65;margin-top:.2em;}',
        '.sw__chips{grid-area:chips;border-radius:2em;background:#4b4b4e;padding:1em 1.2em;display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;-webkit-align-content:center;align-content:center;gap:.7em;box-shadow:inset 0 .08em 0 rgba(255,255,255,.16);}',
        '.sw__chip{padding:.55em 1.2em;border-radius:2em;border:.09em solid rgba(255,255,255,.35);font-size:1.1em;transition:background-color .22s ease,color .22s ease,box-shadow .28s ease;}',
        '.sw__chip:nth-child(3n+2){background:#dcdcdc;color:#202022;border-color:transparent;}',
        '.sw__chip.focus{background:var(--su-accent,#c9ff2f);color:#101010;border-color:transparent;box-shadow:0 0 1.2em var(--su-glow,rgba(201,255,47,.4));}',
        '.sw__fan{grid-area:fan;border-radius:2em;}',
        '.sw__fan-card{position:absolute;bottom:-1.6em;width:6.6em;height:9.6em;border-radius:1.3em;background-size:cover;background-position:center;box-shadow:-.4em .3em 1em rgba(0,0,0,.4);}',
        '.sw__fan-card:nth-of-type(1){right:7.6em;background-color:#a9a9ac;-webkit-transform:rotate(-14deg);transform:rotate(-14deg);}',
        '.sw__fan-card:nth-of-type(2){right:4.2em;background-color:#c4c4c6;-webkit-transform:rotate(-2deg);transform:rotate(-2deg);}',
        '.sw__fan-card:nth-of-type(3){right:.8em;background-color:#dedee0;-webkit-transform:rotate(10deg);transform:rotate(10deg);}',
        '.sw__fan-label{position:absolute;left:1.3em;top:1.1em;font-size:1.2em;font-weight:600;z-index:2;}'
    ].join('\n');

    // сторінка «Простір» у тому самому склі
    WS_CSS += '\n' + [
        'body.softui-crystal .sw__tile,body.softui-crystal .sw__chips{background:linear-gradient(160deg,rgba(255,255,255,.2),rgba(255,255,255,.08) 60%);color:#fff;border:1px solid rgba(255,255,255,.3);box-shadow:inset .1em .1em .4em rgba(255,255,255,.25),0 .6em 1.4em rgba(0,0,0,.35);}',
        'body.softui-crystal .sw__tile.focus{box-shadow:0 0 0 .18em var(--su-accent),inset .1em .1em .4em rgba(255,255,255,.4),0 .8em 1.8em rgba(0,0,0,.45);}',
        'body.softui-crystal .sw__chip,body.softui-crystal .sw__pill{background:rgba(255,255,255,.18);color:#fff;border-color:rgba(255,255,255,.35);}',
        'body.softui-crystal .sw__chip.focus{background:var(--su-focus-bg);color:#fff;box-shadow:var(--su-shadow-focus);}'
    ].join('\n');

    var WS_ICON = '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="11" height="12" rx="3" stroke="currentColor" stroke-width="2"/><rect x="16" y="3" width="5" height="5" rx="2" stroke="currentColor" stroke-width="2"/><rect x="16" y="10" width="5" height="11" rx="2" stroke="currentColor" stroke-width="2"/><rect x="3" y="17" width="11" height="4" rx="2" stroke="currentColor" stroke-width="2"/></svg>';

    function esc(x) { return String(x === undefined || x === null ? '' : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

    function WorkspaceComponent(object) {
        var html = $('<div class="sw"></div>');
        var last = false;

        function count(type) {
            try { return (Lampa.Favorite.get({ type: type }) || []).length; } catch (e) { return 0; }
        }

        function history() {
            try { return Lampa.Favorite.get({ type: 'history' }) || []; } catch (e) { return []; }
        }

        function image(card, size) {
            var path = card && (card.backdrop_path || card.poster_path);
            if (!path) return '';
            try { return Lampa.TMDB.image('t/p/' + size + path); } catch (e) { return ''; }
        }

        function poster(card) {
            var path = card && card.poster_path;
            if (!path) return '';
            try { return Lampa.TMDB.image('t/p/w300' + path); } catch (e) { return ''; }
        }

        function menuAction(action) {
            var el = $('.menu .menu__item[data-action="' + action + '"]');
            if (el.length) el.trigger('hover:enter');
        }

        function openCard(card) {
            Lampa.Activity.push({ url: '', component: 'full', id: card.id, method: card.name ? 'tv' : 'movie', card: card, source: card.source || 'tmdb' });
        }

        function openList(type, title) {
            Lampa.Activity.push({ url: '', title: title, component: 'favorite', type: type, page: 1 });
        }

        function openSearch() {
            try {
                if (Lampa.Search && typeof Lampa.Search.open === 'function') return Lampa.Search.open();
            } catch (e) {}
            $('.head .open--search').trigger('hover:enter');
        }

        this.create = function () {
            var hist = history();
            var recent = hist[0];
            var heroImg = image(recent, 'w1280');
            var fan = hist.slice(0, 3);

            var h = '';
            h += '<div class="sw__tile sw__hero selector" data-act="hero">' +
                '<div class="sw__hero-img"' + (heroImg ? ' style="background-image:url(\'' + esc(heroImg) + '\')"' : '') + '></div>' +
                '<div class="sw__hero-meta"><div class="sw__kicker">' + esc(t('wsContinue')) + '</div>' +
                '<div class="sw__title">' + esc(recent ? (recent.title || recent.name) : t('wsEmpty')) + '</div></div>' +
                '<div class="sw__pill"><span class="sw__dot">&#9733;</span>' + esc(t('wsOpen')) + '</div></div>';

            h += '<div class="sw__tile sw__search selector" data-act="search">' +
                '<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>' + esc(t('wsSearch')) + '</span></div>';

            h += '<div class="sw__stack">';
            [['book', 'wsBook'], ['like', 'wsLike'], ['wath', 'wsLater']].forEach(function (x) {
                h += '<div class="sw__tile sw__layer selector" data-act="list" data-type="' + x[0] + '" data-title="' + esc(t(x[1])) + '">' +
                    '<div class="sw__layer-dot"></div><div><div class="sw__layer-name">' + esc(t(x[1])) + '</div><div class="sw__layer-count">' + count(x[0]) + '</div></div></div>';
            });
            h += '</div>';

            h += '<div class="sw__chips">';
            [['movie', 'wsMovies'], ['tv', 'wsSeries'], ['cartoon', 'wsCartoons'], ['anime', 'wsAnime'], ['catalog', 'wsCatalog'], ['relise', 'wsReleases']].forEach(function (x) {
                h += '<div class="sw__chip selector" data-act="menu" data-action="' + x[0] + '">' + esc(t(x[1])) + '</div>';
            });
            h += '</div>';

            h += '<div class="sw__tile sw__fan selector" data-act="history"><span class="sw__fan-label">' + esc(lang() === 'uk' ? 'Історія' : 'History') + '</span>';
            for (var i = 0; i < 3; i++) {
                var src = fan[i] ? poster(fan[i]) : '';
                h += '<div class="sw__fan-card"' + (src ? ' style="background-image:url(\'' + esc(src) + '\')"' : '') + '></div>';
            }
            h += '</div>';

            html.append(h);

            html.find('.selector').on('hover:focus', function () {
                last = this;
            }).on('hover:hover hover:touch', function () {
                last = this;
                if (window.Navigator && Navigator.focused) Navigator.focused(this);
            }).on('hover:enter', function () {
                var el = $(this);
                var act = el.data('act');
                last = this;
                if (act === 'hero') { if (recent) openCard(recent); else menuAction('movie'); }
                else if (act === 'search') openSearch();
                else if (act === 'list') openList(el.data('type'), el.data('title'));
                else if (act === 'menu') menuAction(el.data('action'));
                else if (act === 'history') {
                    try { var ha = Lampa.Favorite.historyActivity(); ha.url = ''; ha.page = 1; Lampa.Activity.push(ha); } catch (e) { openList('history', 'History'); }
                }
            });

            this.activity.loader(false);
            this.activity.toggle();
            return this.render();
        };

        this.start = function () {
            Lampa.Controller.add('content', {
                toggle: function () {
                    Lampa.Controller.collectionSet(html);
                    Lampa.Controller.collectionFocus(last || false, html);
                },
                left: function () {
                    if (Navigator.canmove('left')) Navigator.move('left');
                    else Lampa.Controller.toggle('menu');
                },
                right: function () { Navigator.move('right'); },
                up: function () {
                    if (Navigator.canmove('up')) Navigator.move('up');
                    else Lampa.Controller.toggle('head');
                },
                down: function () { if (Navigator.canmove('down')) Navigator.move('down'); },
                back: function () { Lampa.Activity.backward(); }
            });
            Lampa.Controller.toggle('content');
        };

        this.pause = function () {};
        this.stop = function () {};
        this.render = function () { return html; };
        this.destroy = function () { html.remove(); };
    }

    var workspaceRegistered = false;

    function registerWorkspace() {
        if (workspaceRegistered || !window.Lampa || !Lampa.Component || !Lampa.Component.add) return;
        try {
            Lampa.Component.add('soft_workspace', WorkspaceComponent);

            var open = function () {
                Lampa.Activity.push({ url: '', title: t('ws'), component: 'soft_workspace', page: 1 });
            };

            if (Lampa.Menu && typeof Lampa.Menu.addButton === 'function') {
                Lampa.Menu.addButton(WS_ICON, t('ws'), open);
                workspaceRegistered = true;
            } else if ($('.menu .menu__list').length) {
                var li = $('<li class="menu__item selector" data-action="soft_workspace"><div class="menu__ico">' + WS_ICON + '</div><div class="menu__text">' + esc(t('ws')) + '</div></li>');
                li.on('hover:enter', open);
                $('.menu .menu__list').eq(0).append(li);
                workspaceRegistered = true;
            }
        } catch (e) {}
    }

    window.softUiOpenWorkspace = function () {
        Lampa.Activity.push({ url: '', title: t('ws'), component: 'soft_workspace', page: 1 });
    };

    /* ---------- ліва панель: скло, виріз і скляне коло ---------- */

    var GlassMenu = (function () {
        var KEY = 'glass_menu_collapsed';
        var clipOk = !!(window.CSS && CSS.supports && CSS.supports('clip-path', 'path("M0 0L1 1Z")'));

        var P = 'body.gm.gm ';                 // сильніший за стилі Soft UI та Lampa
        var U = 'var(--gm-u)';
        function u(n) { return 'calc(' + U + ' * ' + n + ')'; }

        var css = [
            'body:not(.gm) .gm-bg{display:none}',
            P + '.gm-overlay-host{position:relative !important;width:100% !important;height:100% !important;max-width:none !important;min-width:0 !important;overflow:visible !important}',
            P + '.wrap__content{position:absolute !important;z-index:1;left:0 !important;right:0 !important;top:0 !important;bottom:0 !important;transform:none !important;width:auto !important;height:100% !important;max-width:none !important;min-width:0 !important;flex:none !important;overflow:visible !important}',
            P + '.gm-overlay-host{position:relative !important;width:100vw !important;height:100% !important;max-width:none !important;min-width:0 !important;overflow:visible !important}',
            P + '.wrap__content{position:absolute !important;z-index:1;left:0 !important;right:auto !important;top:0 !important;bottom:0 !important;transform:none !important;width:100vw !important;height:100% !important;max-width:none !important;min-width:0 !important;flex:none !important;overflow:visible !important}',
            P + '.wrap__left{position:absolute;z-index:2147483647;left:0;top:0;bottom:0;height:100%;background:transparent !important;border:0 !important;box-shadow:none !important;-webkit-backdrop-filter:none !important;backdrop-filter:none !important;padding:0 !important;overflow:hidden;width:' + u(17) + ' !important;min-width:0 !important;flex:0 0 auto !important;transition:width .3s,flex-basis .3s}',
            P + '.wrap__left.gm-small{width:' + u(8.4) + ' !important}',
            'body.gm .items-line{width:100% !important;max-width:none !important}',
            'body.gm .items-line__body{width:100% !important;max-width:none !important}',
            'body.gm .items-line__body>.scroll{width:100% !important;max-width:none !important}',
            'body.gm .items-line__title{margin-left:var(--gm-menu-width,8.4em) !important}',
            'body.gm .items-line__body .scroll__content{padding-left:calc(var(--gm-menu-width,8.4em) + 0.5mm) !important;padding-right:0 !important;margin-right:0 !important}',
            'body.gm .items-line__body .scroll__content{padding-left:calc(var(--gm-menu-width,8.4em) + var(--gm-menu-gap,0px)) !important;padding-right:.1mm !important;margin-right:0 !important}',
            'body.gm .full-start__left{padding-left:calc(var(--gm-menu-width,8.4em) + 3em) !important}',
            'body.gm .full-start__background{left:0 !important}',
            '.gm-bg{position:absolute;z-index:0;left:0;top:0;width:100%;height:100%;pointer-events:none}',
            '.gm-glass,.gm-bg svg{position:absolute;left:0;top:0;width:100%;height:100%}',
            '.gm-glass{background:linear-gradient(160deg,rgba(255,255,255,.2),rgba(255,255,255,.09) 60%)}',
            'body.softui-blur .gm-glass,body:not(.softui) .gm-glass{-webkit-backdrop-filter:blur(22px) saturate(160%);backdrop-filter:blur(22px) saturate(160%)}',
            '.gm-bg svg{overflow:hidden;fill:none;stroke:none}',
            '.gm-bg svg.gm-fill{fill:var(--gm-shape-fill,rgba(255,255,255,.13))}',
            '.gm-bg svg .gm-shape{fill:var(--gm-shape-fill,rgba(255,255,255,.13));stroke:none}',
            '.gm-bg svg .gm-shadow{fill:none;stroke:rgba(0,0,0,.52);stroke-width:8;filter:blur(8px);opacity:.75}',
            '.gm-bg svg .gm-bevel-dark{fill:none;stroke:rgba(10,10,40,.35);stroke-width:9;filter:blur(4px)}',
            '.gm-bg svg .gm-bevel-light{fill:none;stroke:rgba(255,255,255,.55);stroke-width:7;filter:blur(3px)}',
            '.gm-bg svg .gm-rim{fill:none;stroke:url(#gm-rim-gradient);stroke-width:1.5}',
            '.gm-bubble{position:absolute;left:0;top:0;width:' + u(3.4) + ';height:' + u(3.4) + ';border-radius:50%;border:1px solid rgba(255,255,255,.45);background:linear-gradient(145deg,rgba(255,255,255,.4),rgba(46,155,240,.45) 45%,rgba(46,155,240,.25));-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);box-shadow:inset 2px 3px 6px rgba(255,255,255,.55),inset -3px -5px 10px rgba(10,40,120,.4),0 8px 20px rgba(0,0,0,.35)}',
            P + '.wrap__left>.scroll{position:relative;z-index:2;background:transparent}',
            P + '.wrap__left .menu{padding:' + u(2) + ' 0 ' + u(3) + '}',
            P + '.wrap__left .menu__item{height:' + u(3.6) + ';margin:0 !important;padding:0 !important;display:flex;align-items:center;background:transparent !important;box-shadow:none !important;outline:0;color:var(--gm-ink,#fff) !important;border-radius:0}',
            P + '.wrap__left .menu__ico{flex:0 0 ' + u(3) + ';width:' + u(3) + ';height:' + u(3) + ';margin:0 0 0 ' + u(2.25) + ' !important;padding:0 !important;display:flex !important;align-items:center;justify-content:center;background:transparent !important;border:0 !important;box-shadow:none !important;color:var(--gm-ink,#fff) !important;-webkit-backdrop-filter:none !important;backdrop-filter:none !important}',
            P + '.wrap__left .menu__ico svg,' + P + '.wrap__left .menu__ico img{width:' + u(1.5) + ';height:' + u(1.5) + '}',
            P + '.wrap__left .menu__text{opacity:1;color:var(--gm-ink,#fff) !important;background:transparent !important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 1em 0 ' + u(.7) + ';text-transform:uppercase;transition:opacity .2s}',
            P + '.wrap__left .gm-on .menu__text{font-weight:700}',
            P + '.wrap__left:not(.gm-small) .gm-on .menu__text{position:relative;isolation:isolate;text-shadow:0 0 .35em rgba(255,255,255,.55)}',
            P + '.wrap__left:not(.gm-small) .gm-on .menu__text::before{content:"";position:absolute;z-index:-1;left:0;right:.4em;top:.08em;bottom:.08em;border:1px solid rgba(255,255,255,.2);border-radius:.55em;background:rgba(255,255,255,.06);-webkit-backdrop-filter:blur(12px) saturate(145%);backdrop-filter:blur(12px) saturate(145%);box-shadow:0 0 .65em rgba(255,255,255,.18),inset 0 0 .45em rgba(255,255,255,.07);pointer-events:none}',
            P + '.wrap__left.gm-small .menu__text{opacity:0 !important}',
            P + '.wrap__left.gm-small .gm-on .menu__ico{transform:translateX(' + u(1.85) + ');transition:transform .3s cubic-bezier(.33,1,.68,1)}',
            P + '.gm-toggle .menu__ico{font-size:' + u(1.4) + '}',
            P + '.wrap__left .menu__split{width:' + u(2.4) + ';margin:.3em 0 .3em ' + u(2.55) + '}',
            'body.gm .items-line .card.gm-under-glass.focus .card__view::after,body.gm .items-line .card.gm-under-glass.hover .card__view::after{display:none !important}',
            'body.gm .items-line .card.gm-under-glass.focus .card__body,body.gm .items-line .card.gm-under-glass.focus .card__title,body.gm .items-line .card.gm-under-glass.hover .card__body,body.gm .items-line .card.gm-under-glass.hover .card__title{opacity:0 !important;visibility:hidden !important;pointer-events:none !important}',
            'body.gm.softui-cards-tilt .items-line .card.gm-under-glass.focus,body.gm.softui-cards-tilt .items-line .card.gm-under-glass.hover{z-index:1 !important;margin-right:-6.2em !important;margin-left:0 !important;transform:perspective(900px) rotateY(-34deg) scale(.9) !important}',
            'body.gm.softui-cards-tilt .items-line .card.gm-under-glass.focus .card__view,body.gm.softui-cards-tilt .items-line .card.gm-under-glass.hover .card__view{filter:brightness(.58) saturate(.85) !important}',
            'body.gm.softui-cards-tilt .items-line .card.gm-under-glass.focus .card__img,body.gm.softui-cards-tilt .items-line .card.gm-under-glass.hover .card__img{box-shadow:inset .12em .12em 0 rgba(235,200,245,.40),inset 0 0 0 .06em rgba(255,255,255,.12),0 .9em 1.5em rgba(0,0,0,.55) !important}',
            'body.gm.softui-cards-stack .items-line .card.gm-under-glass.focus,body.gm.softui-cards-stack .items-line .card.gm-under-glass.hover{z-index:1 !important;margin-right:-6.4em !important;margin-left:0 !important;transform:perspective(1100px) rotateY(-18deg) rotateZ(-1.5deg) translateY(.4em) !important}'
        ].join('\n');

        // той самий стиль для інших панелей інтерфейсу та чужих іконок
        var panels = ['.settings__content', '.selectbox__content', '.modal__content'];
        var focused = ['.head__action.focus', '.settings-folder.focus', '.settings-param.focus', '.selectbox-item.focus', '.simple-button.focus', '.full-start__button.focus'];
        function each(list, tail) { return list.map(function (x) { return P + x + (tail || ''); }).join(','); }

        css += '\n' + [
            each(panels) + '{background:linear-gradient(160deg,rgba(255,255,255,.18),rgba(30,30,60,.6) 60%) !important;-webkit-backdrop-filter:blur(22px) saturate(160%);backdrop-filter:blur(22px) saturate(160%);border:1px solid rgba(255,255,255,.35) !important;box-shadow:inset 2px 2px 8px rgba(255,255,255,.25),0 12px 30px rgba(0,0,0,.45) !important}',
            each(focused) + '{background:linear-gradient(145deg,rgba(255,255,255,.4),rgba(46,155,240,.45) 45%,rgba(46,155,240,.25)) !important;color:#fff !important;border-color:rgba(255,255,255,.45) !important;box-shadow:inset 2px 3px 6px rgba(255,255,255,.45),inset -3px -5px 10px rgba(10,40,120,.35),0 8px 20px rgba(0,0,0,.3) !important}',
            each(focused, ' svg [stroke]:not([stroke="none"])') + '{stroke:#fff !important}',
            each(focused, ' svg [fill]:not([fill="none"])') + '{fill:#fff !important}',
            // значки сторонніх плагінів робимо білими
            P + '.wrap__left .menu__ico svg:not([fill]){fill:currentColor}',
            P + '.wrap__left .menu__ico svg [fill]:not([fill="none"]){fill:currentColor !important}',
            P + '.wrap__left .menu__ico svg [stroke]:not([stroke="none"]){stroke:currentColor !important}',
            P + '.wrap__left .menu__ico img{filter:var(--gm-icon-filter,brightness(0) invert(1))}'
        ].join('\n');

        var S = { p: null, y: null, fp: 0, fy: 0, tp: 0, ty: 0, t0: 0, raf: 0, until: 0 };
        var panel, glass, svg, paths, bubble, focusedItem = null, lastAutoActionItem = null, small = false, lastToggle = 0;
        var AUTO_FOCUS_ACTIONS = { main: 1, movie: 1, tv: 1, cartoon: 1, anime: 1, relise: 1, releases: 1, favorite: 1, bookmarks: 1, history: 1, soft_workspace: 1 };

        function activateOnRemoteFocus(item) {
            var action = String(item.getAttribute('data-action') || '').toLowerCase();
            if (!AUTO_FOCUS_ACTIONS[action]) {
                lastAutoActionItem = null;
                return;
            }
            if (lastAutoActionItem === item) return;
            lastAutoActionItem = item;
            setTimeout(function () {
                if (!panel || !panel.contains(item) || focusedItem !== item) return;
                if (window.jQuery) window.jQuery(item).trigger('hover:enter');
                else item.click();
            }, 40);
        }

        function store(value) {
            try {
                if (value === undefined) return Lampa.Storage.get(KEY, 'false') + '' === 'true';
                Lampa.Storage.set(KEY, value ? 'true' : 'false');
            } catch (e) { return false; }
        }

        function toggle() {
            if (Date.now() - lastToggle < 300) return;   // клік і hover:enter не подвоюються
            lastToggle = Date.now();
            setSmall(!small);
        }

        function setSmall(value) {
            if (small === value) return;
            small = value;
            syncWorkspaceOffset();
            store(small);
            sync();
        }

        function syncWorkspaceOffset() {
            if (!panel || !panel.parentElement) return;
            var unit = parseFloat(panel.style.getPropertyValue('--gm-u')) || 16;
            panel.parentElement.style.setProperty('--gm-menu-width', ((small ? 8.4 : 17) * unit) + 'px');
            panel.parentElement.style.setProperty('--gm-menu-gap', small ? '0px' : '0.5mm');
        }

        function applySurface() {
            if (!panel || !glass || !svg) return;
            var surface = getMenuSurface();
            var blur = getBlur() ? surface.blur : 0;
            panel.style.setProperty('--gm-ink', surface.ink);
            panel.style.setProperty('--gm-icon-filter', surface.ink === '#fff' ? 'brightness(0) invert(1)' : 'none');
            panel.style.setProperty('--gm-shape-fill', clipOk ? (surface.kind === 'glass' ? 'rgba(255,255,255,.05)' : 'rgba(255,255,255,.025)') : surface.c1);
            panel.setAttribute('data-gm-surface', surface.value);
            var shapeLayer = svg.querySelector('.gm-shape');
            var patternBase = svg.querySelector('.gm-pattern-base');
            var patternLines = svg.querySelector('.gm-pattern-lines');
            if (patternBase) patternBase.setAttribute('fill', surface.c1);
            if (patternLines) {
                var pattern = 'M0 12 C12 4 24 20 48 10 M0 34 C12 26 28 42 48 30';
                if (surface.kind === 'parquet') pattern = 'M0 24H48 M24 0V48';
                else if (surface.kind === 'slats') pattern = 'M12 0V48 M24 0V48 M36 0V48';
                else if (surface.kind === 'stone') pattern = 'M5 8h1 M28 18h1 M15 39h1 M40 36h1 M37 7h1';
                else if (surface.kind === 'marble') pattern = 'M4 0L18 12 11 20 30 29 25 48 M38 0L31 10 42 18';
                else if (surface.kind === 'metal') pattern = 'M0 9H48 M0 18H48 M0 31H48 M0 40H48';
                else if (surface.kind === 'carbon') pattern = 'M0 0L48 48 M48 0L0 48';
                else if (surface.kind === 'bismuth') pattern = 'M0 10H26V0 M8 48V20H48 M22 0V36H48';
                else if (surface.kind === 'opal' || surface.kind === 'mineral') pattern = 'M0 0L18 24 0 48 M48 0L29 24 48 48 M18 24H29';
                patternLines.setAttribute('d', pattern);
                patternLines.setAttribute('stroke', surface.c2);
                patternLines.setAttribute('opacity', surface.kind === 'glass' ? '0' : '.5');
            }
            if (shapeLayer) shapeLayer.style.fill = clipOk ? '' : 'url(#gm-surface-pattern)';
            glass.style.background = menuSurfaceBackground(surface);
            glass.style.webkitBackdropFilter = 'blur(' + blur + 'px) saturate(160%)';
            glass.style.backdropFilter = 'blur(' + blur + 'px) saturate(160%)';
        }

        // Додає наші шари, кнопку ☰ та значки пунктам, доданим іншими плагінами
        function ensure() {
            if (!document.body.classList.contains('gm')) {       // стиль вимкнено
                var old = panel.querySelector('.gm-toggle');
                if (old) old.parentNode.removeChild(old);
                return;
            }
            var list = panel.querySelector('.menu__list') || panel.querySelector('.menu');
            if (!panel.querySelector('.gm-toggle')) {
                var btn = document.createElement('li');
                btn.className = 'menu__item selector gm-toggle';
                btn.innerHTML = '<div class="menu__ico"></div><div class="menu__text"></div>';
                btn.addEventListener('click', toggle);
                if (window.jQuery) window.jQuery(btn).on('hover:enter', toggle);
                list.insertBefore(btn, list.firstChild);
            }
            var ico = panel.querySelector('.gm-toggle .menu__ico');
            var sign = small ? '☰' : '✕';
            if (ico.textContent !== sign) ico.textContent = sign;

            [].forEach.call(panel.querySelectorAll('.menu__item:not(.gm-toggle)'), function (item) {
                if (!item._gmFocusBound) {
                    var rememberFocus = function () {
                        focusedItem = item;
                        sync();
                    };
                    if (window.jQuery) {
                        window.jQuery(item).on('hover:focus', function () {
                            rememberFocus();
                            activateOnRemoteFocus(item);
                        }).on('hover:enter', rememberFocus);
                    }
                    item.addEventListener('focus', rememberFocus);
                    item.addEventListener('mouseenter', rememberFocus);
                    item._gmFocusBound = true;
                }
                var box = item.querySelector('.menu__ico');
                if (!box) {
                    box = document.createElement('div');
                    box.className = 'menu__ico';
                    item.insertBefore(box, item.firstChild);
                }
                // стандартні розділи отримують єдиний набір значків
                var own = FALLBACK_ICONS[item.getAttribute('data-action')];
                if (own) {
                    if (!box.querySelector('[data-gm]')) box.innerHTML = own.replace('<svg ', '<svg data-gm="1" ');
                } else if (!box.firstElementChild) box.innerHTML = pickFallbackSymbol(item);
            });
        }

        function current() {
            return panel.querySelector('.menu__item.focus:not(.gm-toggle)') || panel.querySelector('.menu__item.traverse:not(.gm-toggle)') ||
                (focusedItem && panel.contains(focusedItem) ? focusedItem : null) ||
                panel.querySelector('.menu__item.active:not(.gm-toggle)') || panel.querySelector('.menu__item:not(.gm-toggle)');
        }

        function shape(W, H, y, p, k) {
            function m(a, b) { return (a + (b - a) * p) * k; }
            var r = 20 * k, x = W - 37 * k;
            function mx(open) { return x + (open - x) * p; }
            var a = m(62, 59), h = m(0, 39), notch = y > 0 && y < H;
            var d = ['M', r, 0, 'H', W - r, 'Q', W, 0, W, r];
            if (notch) d.push(
                'V', y - a,
                'C', W, y - m(30, 48), mx(W - 9 * k), y - m(38, 39), mx(W - 20 * k), y - h,
                'L', mx(60 * k), y - h,
                'C', mx(8 * k), y - h, mx(8 * k), y + h, mx(60 * k), y + h,
                'L', mx(W - 20 * k), y + h,
                'C', mx(W - 9 * k), y + m(38, 39), W, y + m(30, 48), W, y + a);
            d.push('V', H - r, 'Q', W, H, W - r, H, 'H', r, 'Q', 0, H, 0, H - r, 'V', r, 'Q', 0, 0, r, 0, 'Z');
            return d.join(' ');
        }

        function draw() {
            var k = parseFloat(panel.style.getPropertyValue('--gm-u')) / 16;
            var box = panel.clientWidth, H = panel.clientHeight;
            if (!box || !H || S.y === null) return;
            var narrow = 88 * k, W = narrow + (box - narrow) * S.p;
            // поки панель змінює ширину, скло не виходить за її межі
            W = Math.max(narrow, Math.min(W, box));
            var d = shape(W, H, S.y, S.p, k);
            [].forEach.call(paths, function (layer) { layer.setAttribute('d', d); });
            if (clipOk) glass.style.clipPath = 'path("' + d + '")';
            bubble.style.display = S.y > 0 && S.y < H ? '' : 'none';
            var active = current(), icon = active && active.querySelector('.menu__ico');
            var bubbleX = (90 - 30 * S.p - 27) * k;
            if (icon) {
                var ir = icon.getBoundingClientRect(), pr = panel.getBoundingClientRect();
                bubbleX = ir.left - pr.left + ir.width / 2 - bubble.offsetWidth / 2;
            }
            bubble.style.transform = 'translate3d(' + bubbleX + 'px,' + (S.y - bubble.offsetHeight / 2) + 'px,0)';
        }

        function updateCoveredCards() {
            if (!panel) return;
            var panelRect = panel.getBoundingClientRect();
            var cards = document.querySelectorAll('.items-line .card');
            [].forEach.call(cards, function (card) {
                var focused = card.classList.contains('focus') || card.classList.contains('hover');
                var rect = focused ? card.getBoundingClientRect() : null;
                var wasCovered = card.classList.contains('gm-under-glass');
                var threshold = panelRect.right + (wasCovered ? 48 : -24);
                var covered = !!(focused && rect && rect.left < threshold && rect.right > panelRect.left);
                if (wasCovered !== covered) card.classList.toggle('gm-under-glass', covered);
            });
        }

        function target() {
            var el = current();
            if (!el) return;
            var all = panel.querySelectorAll('.menu__item');
            for (var i = 0; i < all.length; i++) {
                if (all[i].classList.contains('gm-on') !== (all[i] === el)) all[i].classList.toggle('gm-on', all[i] === el);
            }
            var a = el.getBoundingClientRect(), b = panel.getBoundingClientRect();
            var y = a.top - b.top + a.height / 2, p = small ? 0 : 1;
            if (S.y === null) { S.y = y; S.p = p; }
            if (Math.abs(y - S.ty) > .5 || p !== S.tp) {
                S.fy = S.y; S.fp = S.p; S.ty = y; S.tp = p; S.t0 = performance.now();
            }
        }

        function frame(now) {
            S.raf = 0;
            target();                                  // Lampa прокручує меню плавно
            var t = Math.max(0, Math.min(1, (now - S.t0) / 300)), e = 1 - Math.pow(1 - t, 3);
            S.y = S.fy + (S.ty - S.fy) * e;
            S.p = S.fp + (S.tp - S.fp) * e;
            draw();
            updateCoveredCards();
            if (t < 1 || now < S.until) S.raf = requestAnimationFrame(frame);
        }

        function sync() {
            if (panel.classList.contains('gm-small') !== small) panel.classList.toggle('gm-small', small);
            ensure();
            updateCoveredCards();
            S.until = performance.now() + 600;
            if (!S.raf) S.raf = requestAnimationFrame(frame);
        }

        var started = false;

        function init(tries) {
            if (started) return;
            panel = document.querySelector('.wrap__left');
            if (!panel || !panel.querySelector('.menu')) {
                if (tries > 0) setTimeout(function () { init(tries - 1); }, 500);
                return;
            }
            started = true;
            if (panel.parentElement) panel.parentElement.classList.add('gm-overlay-host');
            var style = document.createElement('style');
            style.textContent = css;
            document.head.appendChild(style);
            panel.style.setProperty('--gm-u', (parseFloat(getComputedStyle(panel).fontSize) || 16) + 'px');

            var bg = document.createElement('div');
            bg.className = 'gm-bg';
            bg.innerHTML = '<div class="gm-glass"></div><svg xmlns="http://www.w3.org/2000/svg"' + (clipOk ? '' : ' class="gm-fill"') + '><defs><linearGradient id="gm-rim-gradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".5" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#fff" stop-opacity=".6"/></linearGradient><pattern id="gm-surface-pattern" patternUnits="userSpaceOnUse" width="48" height="48"><rect class="gm-pattern-base" width="48" height="48"/><path class="gm-pattern-lines" fill="none" stroke="#fff" stroke-width="1.2" opacity=".5"/></pattern></defs><path class="gm-shadow"></path><path class="gm-shape"></path><path class="gm-bevel-dark"></path><path class="gm-bevel-light"></path><path class="gm-rim"></path></svg><div class="gm-bubble"></div>';
            panel.insertBefore(bg, panel.firstChild);
            glass = bg.querySelector('.gm-glass');
            svg = bg.querySelector('svg');
            paths = bg.querySelectorAll('svg path');
            bubble = bg.querySelector('.gm-bubble');
            if (!clipOk) glass.style.display = 'none';   // старі телевізори: скло без розмиття

            small = store();
            syncWorkspaceOffset();
            applySurface();
            new MutationObserver(function (list) {
                for (var i = 0; i < list.length; i++) {
                    if (!bg.contains(list[i].target)) return sync();
                }
            }).observe(panel, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'style'] });
            new MutationObserver(sync).observe(document.body, { attributes: true, attributeFilter: ['class'] });
            new MutationObserver(function () { requestAnimationFrame(updateCoveredCards); }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] });
            window.addEventListener('resize', sync);
            panel.addEventListener('transitionend', sync);
            panel.addEventListener('scroll', sync, true);
            sync();
        }

        return {
            apply: function (on) {
                document.body.classList.toggle('gm', on);
                init(20);
                if (started) { applySurface(); sync(); }
            },
            applySurface: function () { applySurface(); if (started) sync(); }
        };
    })();

    function injectStyles() {
        var old = document.getElementById('soft-ui-style');
        if (old && old.parentNode) old.parentNode.removeChild(old);
        var s = document.createElement('style');
        s.id = 'soft-ui-style';
        s.appendChild(document.createTextNode(CSS + '\n' + BLUR_CSS + '\n' + CARDS_CSS + '\n' + WS_CSS));
        (document.head || document.documentElement).appendChild(s);
    }

    var settingsRegistered = false;
    var started = false;

    function apply() {
        var b = document.body;
        if (!b) return;

        var p = getPreset();
        for (var i = 0; i < PRESETS.length; i++) b.classList.remove('softui-' + PRESETS[i]);
        b.classList.remove('softui');
        b.classList.remove('softui-blur');
        for (var j = 0; j < CARD_MODES.length; j++) b.classList.remove('softui-cards-' + CARD_MODES[j]);

        GlassMenu.apply(p !== 'off');
        if (p === 'off') return;

        b.classList.add('softui');
        b.classList.add('softui-' + p);
        if (getBlur()) b.classList.add('softui-blur');
        if (getCards() !== 'flat') b.classList.add('softui-cards-' + getCards());
    }

    /* ---------- settings ---------- */

    var ICON = '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="3" y="3" width="8" height="10" rx="3" stroke="white" stroke-width="2"/>' +
        '<rect x="13" y="3" width="8" height="6" rx="3" stroke="white" stroke-width="2"/>' +
        '<rect x="13" y="11" width="8" height="10" rx="3" stroke="white" stroke-width="2"/>' +
        '<rect x="3" y="15" width="8" height="6" rx="3" stroke="white" stroke-width="2"/></svg>';

    function registerSettings() {
        if (settingsRegistered || !window.Lampa || !Lampa.SettingsApi) return;
        settingsRegistered = true;
        try {
            Lampa.SettingsApi.addComponent({ component: COMPONENT, name: t('title'), icon: ICON });

            var values = {};
            for (var i = 0; i < PRESETS.length; i++) values[PRESETS[i]] = t(PRESETS[i]);

            Lampa.SettingsApi.addParam({
                component: COMPONENT,
                param: { name: KEY_PRESET, type: 'select', values: values, 'default': getPreset() },
                field: { name: t('preset'), description: t('presetDesc') },
                onChange: function (value) {
                    try { Lampa.Storage.set(KEY_PRESET, value); } catch (e) {}
                    apply();
                }
            });

            var surfaceValues = {};
            for (var s = 0; s < MENU_SURFACES.length; s++) {
                surfaceValues[MENU_SURFACES[s].value] = lang() === 'uk' ? MENU_SURFACES[s].uk : MENU_SURFACES[s].en;
            }

            Lampa.SettingsApi.addParam({
                component: COMPONENT,
                param: { name: KEY_MENU_SURFACE, type: 'select', values: surfaceValues, 'default': getMenuSurface().value },
                field: { name: t('menuMaterial'), description: t('menuMaterialDesc') },
                onChange: function (value) {
                    try { Lampa.Storage.set(KEY_MENU_SURFACE, value); } catch (e) {}
                    GlassMenu.applySurface();
                }
            });

            Lampa.SettingsApi.addParam({
                component: COMPONENT,
                param: { name: KEY_CARDS, type: 'select', values: { flat: t('flat'), tilt: t('tilt'), stack: t('stack') }, 'default': getCards() },
                field: { name: t('cards'), description: t('cardsDesc') },
                onChange: function (value) {
                    try { Lampa.Storage.set(KEY_CARDS, value); } catch (e) {}
                    apply();
                }
            });

            Lampa.SettingsApi.addParam({
                component: COMPONENT,
                param: { name: KEY_BLUR, type: 'select', values: { on: t('on'), off: t('no') }, 'default': getBlur() ? 'on' : 'off' },
                field: { name: t('blur'), description: t('blurDesc') },
                onChange: function (value) {
                    try { Lampa.Storage.set(KEY_BLUR, value); } catch (e) {}
                    apply();
                }
            });
        } catch (e) {}
    }

    function start() {
        if (!document.body) return;
        injectStyles();
        registerSettings();
        registerWorkspace();
        apply();
        started = true;
    }

    window.softUiApply = apply;

    if (window.appready) start();
    else if (window.Lampa && Lampa.Listener) {
        Lampa.Listener.follow('app', function (e) { if (e && e.type === 'ready') start(); });
    } else if (document.readyState === 'complete' || document.readyState === 'interactive') start();
    else window.addEventListener('DOMContentLoaded', start);

    setTimeout(function () {
        if (!started || !workspaceRegistered) start();
    }, 1500);
})();
