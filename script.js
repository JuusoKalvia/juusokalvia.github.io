/* ========================================
   JK – Professional Portfolio
   Language Management & Functionality
   ======================================== */

"use strict";

const translations = {

    fi: {

        /* Navigation */

        navProjects: "Projektit",
        navExpertise: "Osaaminen",
        navAbout: "Minusta",
        navContact: "Yhteystiedot",

        /* Hero */

        heroLabel: "AMMATILLINEN PORTFOLIO",

        heroTitle:
            "Tekoälyratkaisut. Automaatio. Digitaalinen liiketoiminta.",

        heroDescription:
            "Yhdistän tekoälyn, käytännön työelämäkokemuksen ja liiketoiminnan ymmärtämisen kehittääkseni skaalautuvia ratkaisuja todellisiin toiminnallisiin haasteisiin.",

        viewProjects: "Tutustu projekteihin",

        /* Key metrics */

        metricExperience:
            "Vuotta työelämäkokemusta",

        metricRecords:
            "Yritystietuetta tutkimusaineistossa",

        metricLeads:
            "Tunnistettua potentiaalista myyjäliidiä",

        metricBusiness:
            "Kaupallinen ohjelmistoyritys",

        /* Projects */

        projectsLabel: "VALITUT TYÖNÄYTTEET",

        projectsTitle: "Kehitysprojektit",

        projectsIntro:
            "Käytännön liiketoimintaratkaisuja, itsenäistä tutkimusta ja jatkuvaa teknistä kehitystyötä.",

        operational: "Käytössä",

        liveProduction: "Tuotannossa",

        projectDocumentation:
            "Projektikuvaus ↗",

        businessWebsite:
            "Yrityksen verkkosivusto ↗",

        architectureDocumentation:
            "Arkkitehtuuri ja tekninen dokumentaatio ↗",

        /* Project 01 */

        project1Subtitle:
            "Tekoälyä hyödyntävä ohjelmistoliiketoiminta ja moniagenttiarkkitehtuuri",

        project1Description:
            "Perustamani ohjelmistoyritys yhdistää tekoälyavusteisen ohjelmistokehityksen, moniagenttijärjestelmien orkestroinnin tutkimuksen, hybridilaskennan ja kaupallisen toiminnan. Toteutin hankkeen arkkitehtuurin suunnittelusta kaupalliseen julkaisuun hyödyntämällä käytössäni olleita laskentaresursseja.",

        definedRoles: "Määriteltyä tekoälyagentin roolia",

        orchestrationTests: "Hyväksyttyä orkestrointitestiä",

        live: "Käytössä",

        infrastructure: "Kaupallinen infrastruktuuri",

        paid: "Maksettu",

        customerPilot: "Ensimmäinen asiakaspilotti",

        project1Note:
            "Kaupallinen ohjelmisto on julkaistu ja ensimmäinen maksullinen asiakaspilotti on alkanut. Maksujen käsittely ja digitaalinen toimitus toimivat tuotannossa. Autonomisen orkestroinnin tutkimus ja tuotekehitys jatkuvat.",

        /* Project 02 */

        project2Title:
            "Älykäs tiedonkeruu ja automatisoitu liidien hankinta",

        project2Description:
            "Python-pohjainen yritystietojen keruujärjestelmä, jossa yhdistyvät laajamittainen tiedonkeruu, tekoälyavusteinen validointi, asiakassegmentointi ja Brevo-integraatio. Ratkaisu tukee uuden markkinapaikan skaalautuvaa myyjähankintaa.",

        researchRecords: "Yritystietuetta",

        potentialLeads: "Potentiaalista liidiä",

        importedLeads: "Tuotua liidiä",

        confirmedSellers: "Vahvistettua uutta myyjää",

        project2Note:
            "Käyttöönoton alkuvaiheen tuloksia joulukuulta 2026. Alkuperäisen aineiston tutkiminen, liidien validointi ja vaiheittainen kampanjoiden toteuttaminen jatkuvat.",

        /* Project 03 */

        project3Title:
            "Tekoälypohjainen tutkimus- ja raportointijärjestelmä",

        project3Description:
            "Suomalaiselle verkkokauppamarkkinapaikalle kehitetty ajastettu tekoälypohjainen tutkimus- ja raportointijärjestelmä. Seitsemän erikoistunutta tekoälyroolia työskentelee koordinoidussa viikoittaisessa työnkulussa liiketoiminnan kehittämisen ja tiedolla johtamisen tukena.",

        aiRoles: "Erikoistunutta tekoälyroolia",

        weekly: "Viikoittain",

        execution: "Ajastettu suoritus",

        /* Expertise */

        expertiseLabel: "KESKEINEN OSAAMINEN",

        expertiseTitle: "Osaamisalueet",

        expertiseIntro:
            "Teknologian, liiketoimintatarpeiden ja käytännön toteutuksen yhdistäminen.",

        expertise1Title: "Tekoäly",

        expertise1Text:
            "Tekoälyagentit, suuret kielimallit, työnkulkujen orkestrointi ja tekoälyavusteinen kehitystyö.",

        expertise2Title: "Automaatio",

        expertise2Text:
            "Python-pohjainen automaatio, ajastetut työnkulut ja liiketoimintaprosessien optimointi.",

        expertise3Title: "Data ja analytiikka",

        expertise3Text:
            "Tiedonkeruu, validointi, aineistojen käsittely, Business Intelligence, SQL ja Power BI.",

        expertise4Title: "Järjestelmäarkkitehtuuri",

        expertise4Text:
            "Modulaariset järjestelmät, multi-agent-arkkitehtuurit sekä paikallisia ja pilvipalveluita yhdistävät laskentaympäristöt.",

        expertise5Title: "Tekoälyn hallintamallit",

        expertise5Text:
            "Ihmisen päätösvalta, käyttövaltuuksien määrittely, riskienhallinta ja laadunvarmistus.",

        expertise6Title: "Digitaalinen liiketoiminta",

        expertise6Text:
            "Liiketoiminnan kehittäminen, kaupallinen tutkimus, asiakashankinta ja digitaalinen strategia.",

        /* About */

        aboutLabel: "AMMATILLINEN TAUSTA",

        aboutTitle: "Minusta",

        aboutParagraph1:
            "Minulla on noin 15 vuoden monipuolinen työelämäkokemus logistiikasta, ympäristöpalveluista, teknisistä työtehtävistä ja myynnistä.",

        aboutParagraph2:
            "Viimeistelen digitaalisen liiketoiminnan tradenomitutkintoani Kaakkois-Suomen ammattikorkeakoulussa (Xamk).",

        aboutParagraph3:
            "Ammatillinen kiinnostukseni kohdistuu tekoälyn, liiketoiminnan ymmärtämisen ja käytännön ongelmanratkaisun yhdistämiseen ylläpidettävien ja resurssitehokkaiden ratkaisujen kehittämisessä.",

        aboutParagraph4:
            "Lähestyn teknologiaa selvittämällä ensin ratkaistavan ongelman ja sen taustalla olevat syyt. Vasta tämän jälkeen valitsen tarkoituksenmukaisimman ratkaisun.",

        /* Education */

        educationLabel: "KOULUTUS",

        degree: "Tradenomi (AMK)",

        graduation:
            "Arvioitu valmistuminen: tammi–helmikuu 2027",

        technologiesTitle:
            "Teknologiat ja työkalut",

        /* Professional philosophy */

        approachLabel: "KEHITTÄMISFILOSOFIA",

        philosophy:
            "Teknologian tehtävä on ratkaista todellisia ongelmia, ei luoda tarpeetonta monimutkaisuutta.",

        philosophyText:
            "Liiketoiminta-arvo. Vastuullinen automaatio. Resurssitehokkuus. Jatkuva kehittäminen.",

        /* Contact */

        contactLabel: "AMMATILLISET MAHDOLLISUUDET",

        contactTitle: "Otetaan yhteyttä.",

        contactText:
            "Olen avoin tekoälyn, automaation, konsultoinnin, analytiikan ja digitaalisen liiketoiminnan kehittämisen asiantuntijatehtäville.",

        location:
            "Etelä-Karjala, Suomi. Avoin paikallisille työmahdollisuuksille, hybridityölle ja kansainväliselle etätyölle.",

        /* Footer */

        footerNote:
            "Itsenäinen ammatillinen portfolio. Projektikuvauksia päivitetään kehitystyön edetessä."

    }

};


/* Store the original English content */

const originalEnglish = {};

document.querySelectorAll("[data-i18n]").forEach(element => {

    const key = element.dataset.i18n;

    originalEnglish[key] = element.textContent
        .trim()
        .replace(/\s+/g, " ");

});

translations.en = originalEnglish;


/* Language-specific page metadata */

const pageMetadata = {

    en: {

        title:
            "Juuso Kälviä | AI Solutions & Digital Business",

        description:
            "Professional portfolio of Juuso Kälviä. Artificial intelligence, automation, system architecture, business intelligence and digital business development."

    },

    fi: {

        title:
            "Juuso Kälviä | Tekoäly ja digitaalinen liiketoiminta",

        description:
            "Juuso Kälviän ammatillinen portfolio. Tekoäly, automaatio, järjestelmäarkkitehtuuri, analytiikka ja digitaalisen liiketoiminnan kehittäminen."

    }

};


/* Change website language */

function setLanguage(language) {

    if (!translations[language]) {

        language = "en";

    }

    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        if (translations[language][key]) {

            element.textContent = translations[language][key];

        }

    });

    document.querySelectorAll(".lang-button").forEach(button => {

        const active = button.dataset.lang === language;

        button.classList.toggle("active", active);

        button.setAttribute("aria-pressed", String(active));

    });

    document.title = pageMetadata[language].title;

    const metaDescription = document.querySelector(
        'meta[name="description"]'
    );

    if (metaDescription) {

        metaDescription.setAttribute(
            "content",
            pageMetadata[language].description
        );

    }

    try {

        localStorage.setItem("jk-portfolio-language", language);

    } catch (error) {

        // The website remains functional if browser storage is unavailable.

    }

}


/* Language switch buttons */

document.querySelectorAll(".lang-button").forEach(button => {

    button.addEventListener("click", () => {

        setLanguage(button.dataset.lang);

    });

});


/* Load previously selected language */

let savedLanguage = null;

try {

    savedLanguage = localStorage.getItem("jk-portfolio-language");

} catch (error) {

    // Default language is used if browser storage is unavailable.

}


/* English by default */

const initialLanguage = ["en", "fi"].includes(savedLanguage)
    ? savedLanguage
    : "en";

setLanguage(initialLanguage);


/* Automatic copyright year */

const currentYear = document.getElementById("current-year");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}
