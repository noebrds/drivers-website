// La premiere fonction est commentee les fonctions suivantes sont similaires à celle-ci
function add_content(button) {
    const parent = button.parentElement.parentElement ;
    // Creation elements + texte
    const ul_global = document.createElement("ul") ;
    const li_global1 = document.createElement("li") ;
    const li_global2 = document.createElement("li") ;
    const p1 = document.createElement("p") ;
    const p2 = document.createElement("p") ;
    const button1 = document.createElement("button") ;
    const button2 = document.createElement("button") ;
    const i1 = document.createElement("i") ;
    const i2 = document.createElement("i") ;
    const p1_text = document.createTextNode("> Forms ") ;
    const p2_text = document.createTextNode("> Miscellaneous ") ;

    ul_global.id = "content-files" ;
    button1.id = "forms" ;
    // On donne l'evenement onclick avec l'id qu'on lui a attribue juste avant
    button1.onclick = function () {
        more(button1.id)
    } ;
    button2.id = "miscellaneous" ;
    button2.onclick = function () {
        more(button2.id)
    } ;
    // On donne le type d'icon de font-awesome-4.7.0
    i1.className = "fa fa-chevron-circle-down" ;
    i1.ariaHidden = "true" ;
    i2.className = "fa fa-chevron-circle-down" ;
    i2.ariaHidden = "true" ;

    // Assemblage des enfants aux parents
    if (parent.childElementCount === 1) {
        p1.appendChild(p1_text) ;
        button1.appendChild(i1) ;
        p1.appendChild(button1) ;
        li_global1.appendChild(p1) ;

        p2.appendChild(p2_text) ;
        button2.appendChild(i2) ;
        p2.appendChild(button2) ;
        li_global2.appendChild(p2) ;

        ul_global.appendChild(li_global1) ;
        ul_global.appendChild(li_global2) ;
        parent.appendChild(ul_global)
    }
}

function add_forms(button) {
    const parent = button.parentElement.parentElement ;

    const ul_files = document.createElement("ul") ;
    const li_file1 = document.createElement("li") ;
    const li_file2 = document.createElement("li") ;
    const a1 = document.createElement("a") ;
    const a2 = document.createElement("a") ;
    const text1 = document.createTextNode("form.xhtml") ;
    const text2 = document.createTextNode("quizz.xhtml") ;

    ul_files.id = "forms-files" ;
    a1.href = "../Forms/form.xhtml" ;
    a2.href = "../Forms/quizz.xhtml" ;

    if (parent.childElementCount === 1) {
        a1.appendChild(text1) ;
        a2.appendChild(text2) ;
        li_file1.appendChild(a1) ;
        li_file2.appendChild(a2) ;
        ul_files.appendChild(li_file1) ;
        ul_files.appendChild(li_file2) ;
        parent.appendChild(ul_files)
    }
}

function  add_miscellaneous(button) {
    const parent = button.parentElement.parentElement ;

    const ul_files = document.createElement("ul") ;
    const li_file1 = document.createElement("li") ;
    const li_file2 = document.createElement("li") ;
    const a1 = document.createElement("a") ;
    const a2 = document.createElement("a") ;
    const text1 = document.createTextNode("sitemap.xhtml") ;
    const text2 = document.createTextNode("synoptic.xhtml") ;

    ul_files.id = "miscellaneous-files" ;
    a1.href = "../Forms/sitemap.xhtml" ;
    a2.href = "../Forms/synoptic.xhtml" ;

    if (parent.childElementCount === 1) {
        a1.appendChild(text1) ;
        a2.appendChild(text2) ;
        li_file1.appendChild(a1) ;
        li_file2.appendChild(a2) ;
        ul_files.appendChild(li_file1) ;
        ul_files.appendChild(li_file2) ;
        parent.appendChild(ul_files)
    }
}

function add_javascript(button) {
    const parent = button.parentElement.parentElement ;

    const ul_files = document.createElement("ul") ;
    const li_file1 = document.createElement("li") ;
    const li_file2 = document.createElement("li") ;
    const li_file3 = document.createElement("li") ;
    const li_file4 = document.createElement("li") ;
    const a1 = document.createElement("a") ;
    const a2 = document.createElement("a") ;
    const a3 = document.createElement("a") ;
    const a4 = document.createElement("a") ;
    const text1 = document.createTextNode("index_js.js") ;
    const text2 = document.createTextNode("quiz.js") ;
    const text3 = document.createTextNode("sitemap_js.js") ;
    const text4 = document.createTextNode("submit_form.js") ;

    ul_files.id = "javascript-files" ;
    a1.href = "../../Javascript/submit_form.js" ;
    a2.href = "../../Javascript/quiz.js" ;
    a3.href = "../../Javascript/sitemap_js.js" ;
    a4.href = "../../Javascript/submit_form.js"

    if (parent.childElementCount === 1) {
        a1.appendChild(text1) ;
        a2.appendChild(text2) ;
        a3.appendChild(text3) ;
        a4.appendChild(text4) ;
        li_file1.appendChild(a1) ;
        li_file2.appendChild(a2) ;
        li_file3.appendChild(a3) ;
        li_file4.appendChild(a4) ;
        ul_files.appendChild(li_file1) ;
        ul_files.appendChild(li_file2) ;
        ul_files.appendChild(li_file3) ;
        ul_files.appendChild(li_file4) ;
        parent.appendChild(ul_files)
    }
}

function add_styles(button) {
    const parent = button.parentElement.parentElement ;

    const ul_global = document.createElement("ul") ;
    const li_global1 = document.createElement("li") ;
    const li_global2 = document.createElement("li") ;
    const li_global3 = document.createElement("li") ;
    const li_global4 = document.createElement("li") ;
    const li_global5 = document.createElement("li") ;
    const li_global6 = document.createElement("li") ;
    const li_global7 = document.createElement("li") ;
    const li_global8 = document.createElement("li") ;
    const p1 = document.createElement("p") ;
    const p2 = document.createElement("p") ;
    const p3 = document.createElement("p") ;
    const p4 = document.createElement("p") ;
    const p5 = document.createElement("p") ;
    const p6 = document.createElement("p") ;
    const p7 = document.createElement("p") ;
    const p8 = document.createElement("p") ;
    const button1 = document.createElement("button") ;
    const button2 = document.createElement("button") ;
    const button3 = document.createElement("button") ;
    const button4 = document.createElement("button") ;
    const button5 = document.createElement("button") ;
    const button6 = document.createElement("button") ;
    const button7 = document.createElement("button") ;
    const button8 = document.createElement("button") ;
    const i1 = document.createElement("i") ;
    const i2 = document.createElement("i") ;
    const i3 = document.createElement("i") ;
    const i4 = document.createElement("i") ;
    const i5 = document.createElement("i") ;
    const i6 = document.createElement("i") ;
    const i7 = document.createElement("i") ;
    const i8 = document.createElement("i") ;
    const p1_text = document.createTextNode("> driver ") ;
    const p2_text = document.createTextNode("> font ") ;
    const p3_text = document.createTextNode("> form ") ;
    const p4_text = document.createTextNode("> global ") ;
    const p5_text = document.createTextNode("> index ") ;
    const p6_text = document.createTextNode("> quiz ") ;
    const p7_text = document.createTextNode("> sitemap ") ;
    const p8_text = document.createTextNode("> synoptic ") ;

    ul_global.id = "styles-files" ;
    button1.id = "driver" ;
    button1.onclick = function () {
        more(button1.id)
    } ;
    button2.id = "font" ;
    button2.onclick = function () {
        more(button2.id)
    } ;
    button3.id = "form" ;
    button3.onclick = function () {
        more(button3.id)
    } ;
    button4.id = "global" ;
    button4.onclick = function () {
        more(button4.id)
    } ;
    button5.id = "index" ;
    button5.onclick = function () {
        more(button5.id)
    } ;
    button6.id = "quiz" ;
    button6.onclick = function () {
        more(button6.id)
    } ;
    button7.id = "sitemap" ;
    button7.onclick = function () {
        more(button7.id)
    } ;
    button8.id = "synoptic" ;
    button8.onclick = function () {
        more(button8.id)
    } ;
    i1.className = "fa fa-chevron-circle-down" ;
    i1.ariaHidden = "true" ;
    i2.className = "fa fa-chevron-circle-down" ;
    i2.ariaHidden = "true" ;
    i3.className = "fa fa-chevron-circle-down" ;
    i3.ariaHidden = "true" ;
    i4.className = "fa fa-chevron-circle-down" ;
    i4.ariaHidden = "true" ;
    i5.className = "fa fa-chevron-circle-down" ;
    i5.ariaHidden = "true" ;
    i6.className = "fa fa-chevron-circle-down" ;
    i6.ariaHidden = "true" ;
    i7.className = "fa fa-chevron-circle-down" ;
    i7.ariaHidden = "true" ;
    i8.className = "fa fa-chevron-circle-down" ;
    i8.ariaHidden = "true" ;

    if (parent.childElementCount === 1) {
        p1.appendChild(p1_text) ;
        button1.appendChild(i1) ;
        p1.appendChild(button1) ;
        li_global1.appendChild(p1) ;

        p2.appendChild(p2_text) ;
        button2.appendChild(i2) ;
        p2.appendChild(button2) ;
        li_global2.appendChild(p2) ;

        p3.appendChild(p3_text) ;
        button3.appendChild(i3) ;
        p3.appendChild(button3) ;
        li_global3.appendChild(p3) ;

        p4.appendChild(p4_text) ;
        button4.appendChild(i4) ;
        p4.appendChild(button4) ;
        li_global4.appendChild(p4) ;

        p5.appendChild(p5_text) ;
        button5.appendChild(i5) ;
        p5.appendChild(button5) ;
        li_global5.appendChild(p5) ;

        p6.appendChild(p6_text) ;
        button6.appendChild(i6) ;
        p6.appendChild(button6) ;
        li_global6.appendChild(p6) ;

        p7.appendChild(p7_text) ;
        button7.appendChild(i7) ;
        p7.appendChild(button7) ;
        li_global7.appendChild(p7) ;

        p8.appendChild(p8_text) ;
        button8.appendChild(i8) ;
        p8.appendChild(button8) ;
        li_global8.appendChild(p8) ;

        ul_global.appendChild(li_global1) ;
        ul_global.appendChild(li_global2) ;
        ul_global.appendChild(li_global3) ;
        ul_global.appendChild(li_global4) ;
        ul_global.appendChild(li_global5) ;
        ul_global.appendChild(li_global6) ;
        ul_global.appendChild(li_global7) ;
        ul_global.appendChild(li_global8) ;
        parent.appendChild(ul_global)
    }
}

function add_driver(button) {
    const parent = button.parentElement.parentElement ;

    const ul_files = document.createElement("ul") ;
    const li_file1 = document.createElement("li") ;
    const li_file2 = document.createElement("li") ;
    const li_file3 = document.createElement("li") ;
    const a1 = document.createElement("a") ;
    const a2 = document.createElement("a") ;
    const a3 = document.createElement("a") ;
    const text1 = document.createTextNode("driverStyle.css") ;
    const text2 = document.createTextNode("driverStyleAlternate.css") ;
    const text3 = document.createTextNode("driverStyleDefault.css") ;

    ul_files.id = "driver-files" ;
    a1.href = "../../Styles/driver/driverStyle.css" ;
    a2.href = "../../Styles/driver/driverStyleAlternate.css" ;
    a3.href = "../../Styles/driver/driverStyleDefault.css" ;

    if (parent.childElementCount === 1) {
        a1.appendChild(text1) ;
        a2.appendChild(text2) ;
        a3.appendChild(text3) ;
        li_file1.appendChild(a1) ;
        li_file2.appendChild(a2) ;
        li_file3.appendChild(a3) ;
        ul_files.appendChild(li_file1) ;
        ul_files.appendChild(li_file2) ;
        ul_files.appendChild(li_file3) ;
        parent.appendChild(ul_files)
    }
}

function add_font(button) {
    const parent = button.parentElement.parentElement ;

    const ul_files = document.createElement("ul") ;
    const li_file1 = document.createElement("li") ;
    const li_file2 = document.createElement("li") ;
    const li_file3 = document.createElement("li") ;
    const p1 = document.createElement("p") ;
    const p2 = document.createElement("p") ;
    const p3 = document.createElement("p") ;
    const text1 = document.createTextNode("> font-awesome-4.7.0 ") ;
    const text2 = document.createTextNode("> Teko ") ;
    const text3 = document.createTextNode("> Titillium_Web") ;

    ul_files.id = "font-files" ;

    if (parent.childElementCount === 1) {
        p1.appendChild(text1) ;
        p2.appendChild(text2) ;
        p3.appendChild(text3) ;
        li_file1.appendChild(p1) ;
        li_file2.appendChild(p2) ;
        li_file3.appendChild(p3) ;
        ul_files.appendChild(li_file1) ;
        ul_files.appendChild(li_file2) ;
        ul_files.appendChild(li_file3) ;
        parent.appendChild(ul_files)
    }
}

function add_form(button) {
    const parent = button.parentElement.parentElement ;

    const ul_files = document.createElement("ul") ;
    const li_file1 = document.createElement("li") ;
    const li_file2 = document.createElement("li") ;
    const li_file3 = document.createElement("li") ;
    const a1 = document.createElement("a") ;
    const a2 = document.createElement("a") ;
    const text1 = document.createTextNode("formStyleAlternate.css") ;
    const text2 = document.createTextNode("formStyleDefault.css") ;

    ul_files.id = "form-files" ;
    a1.href = "../../Styles/form/formStyleAlternate.css" ;
    a2.href = "../../Styles/form/formStyleDefault.css" ;

    if (parent.childElementCount === 1) {
        a1.appendChild(text1) ;
        a2.appendChild(text2) ;
        li_file1.appendChild(a1) ;
        li_file2.appendChild(a2) ;
        ul_files.appendChild(li_file1) ;
        ul_files.appendChild(li_file2) ;
        ul_files.appendChild(li_file3) ;
        parent.appendChild(ul_files)
    }
}

function add_global(button) {
    const parent = button.parentElement.parentElement ;

    const ul_files = document.createElement("ul") ;
    const li_file1 = document.createElement("li") ;
    const li_file2 = document.createElement("li") ;
    const li_file3 = document.createElement("li") ;
    const a1 = document.createElement("a") ;
    const a2 = document.createElement("a") ;
    const text1 = document.createTextNode("globalStyleAlternate.css") ;
    const text2 = document.createTextNode("globalStyleDefault.css") ;

    ul_files.id = "global-files" ;
    a1.href = "../../Styles/global/globalStyleAlternate.css" ;
    a2.href = "../../Styles/global/globalStyleDefault.css" ;

    if (parent.childElementCount === 1) {
        a1.appendChild(text1) ;
        a2.appendChild(text2) ;
        li_file1.appendChild(a1) ;
        li_file2.appendChild(a2) ;
        ul_files.appendChild(li_file1) ;
        ul_files.appendChild(li_file2) ;
        ul_files.appendChild(li_file3) ;
        parent.appendChild(ul_files)
    }
}

function add_index(button) {
    const parent = button.parentElement.parentElement ;

    const ul_files = document.createElement("ul") ;
    const li_file1 = document.createElement("li") ;
    const li_file2 = document.createElement("li") ;
    const li_file3 = document.createElement("li") ;
    const a1 = document.createElement("a") ;
    const a2 = document.createElement("a") ;
    const a3 = document.createElement("a") ;
    const text1 = document.createTextNode("indexStyle.css") ;
    const text2 = document.createTextNode("indexStyleAlternate.css") ;
    const text3 = document.createTextNode("indexStyleDefault.css") ;

    ul_files.id = "index-files" ;
    a1.href = "../../Styles/index/indexStyle.css" ;
    a2.href = "../../Styles/index/indexStyleAlternate.css" ;
    a3.href = "../../Styles/index/indexStyleDefault.css" ;

    if (parent.childElementCount === 1) {
        a1.appendChild(text1) ;
        a2.appendChild(text2) ;
        a3.appendChild(text3) ;
        li_file1.appendChild(a1) ;
        li_file2.appendChild(a2) ;
        li_file3.appendChild(a3) ;
        ul_files.appendChild(li_file1) ;
        ul_files.appendChild(li_file2) ;
        ul_files.appendChild(li_file3) ;
        parent.appendChild(ul_files)
    }
}

function add_quiz(button) {
    const parent = button.parentElement.parentElement ;

    const ul_files = document.createElement("ul") ;
    const li_file1 = document.createElement("li") ;
    const li_file2 = document.createElement("li") ;
    const li_file3 = document.createElement("li") ;
    const a1 = document.createElement("a") ;
    const a2 = document.createElement("a") ;
    const a3 = document.createElement("a") ;
    const text1 = document.createTextNode("quizStyle.css") ;
    const text2 = document.createTextNode("quizStyleAlternate.css") ;
    const text3 = document.createTextNode("quizStyleDefault.css") ;

    ul_files.id = "quiz-files" ;
    a1.href = "../../Styles/quiz/quizStyle.css" ;
    a2.href = "../../Styles/quiz/quizStyleAlternate.css" ;
    a3.href = "../../Styles/quiz/quizStyleDefault.css" ;

    if (parent.childElementCount === 1) {
        a1.appendChild(text1) ;
        a2.appendChild(text2) ;
        a3.appendChild(text3) ;
        li_file1.appendChild(a1) ;
        li_file2.appendChild(a2) ;
        li_file3.appendChild(a3) ;
        ul_files.appendChild(li_file1) ;
        ul_files.appendChild(li_file2) ;
        ul_files.appendChild(li_file3) ;
        parent.appendChild(ul_files)
    }
}

function add_sitemap(button) {
    const parent = button.parentElement.parentElement ;

    const ul_files = document.createElement("ul") ;
    const li_file1 = document.createElement("li") ;
    const li_file2 = document.createElement("li") ;
    const li_file3 = document.createElement("li") ;
    const a1 = document.createElement("a") ;
    const a2 = document.createElement("a") ;
    const a3 = document.createElement("a") ;
    const text1 = document.createTextNode("sitemapStyle.css") ;
    const text2 = document.createTextNode("sitemapStyleAlternate.css") ;
    const text3 = document.createTextNode("sitemapStyleDefault.css") ;

    ul_files.id = "sitemap-files" ;
    a1.href = "../../Styles/sitemap/sitemapStyle.css" ;
    a2.href = "../../Styles/sitemap/sitemapStyleAlternate.css" ;
    a3.href = "../../Styles/sitemap/sitemapStyleDefault.css" ;

    if (parent.childElementCount === 1) {
        a1.appendChild(text1) ;
        a2.appendChild(text2) ;
        a3.appendChild(text3) ;
        li_file1.appendChild(a1) ;
        li_file2.appendChild(a2) ;
        li_file3.appendChild(a3) ;
        ul_files.appendChild(li_file1) ;
        ul_files.appendChild(li_file2) ;
        ul_files.appendChild(li_file3) ;
        parent.appendChild(ul_files)
    }
}

function add_synoptic(button) {
    const parent = button.parentElement.parentElement ;

    const ul_files = document.createElement("ul") ;
    const li_file1 = document.createElement("li") ;
    const li_file2 = document.createElement("li") ;
    const li_file3 = document.createElement("li") ;
    const a1 = document.createElement("a") ;
    const a2 = document.createElement("a") ;
    const a3 = document.createElement("a") ;
    const text1 = document.createTextNode("synopticStyle.css") ;
    const text2 = document.createTextNode("synopticStyleAlternate.css") ;
    const text3 = document.createTextNode("synopticStyleDefault.css") ;

    ul_files.id = "synoptic-files" ;
    a1.href = "../../Styles/synoptic/synopticStyle.css" ;
    a2.href = "../../Styles/synoptic/synopticStyleAlternate.css" ;
    a3.href = "../../Styles/synoptic/synopticStyleDefault.css" ;

    if (parent.childElementCount === 1) {
        a1.appendChild(text1) ;
        a2.appendChild(text2) ;
        a3.appendChild(text3) ;
        li_file1.appendChild(a1) ;
        li_file2.appendChild(a2) ;
        li_file3.appendChild(a3) ;
        ul_files.appendChild(li_file1) ;
        ul_files.appendChild(li_file2) ;
        ul_files.appendChild(li_file3) ;
        parent.appendChild(ul_files)
    }
}

function more(button_id) {
    const button = document.getElementById(button_id) ;
    const button_parent = button.parentElement.parentElement ;
    // Suppression des elements
    if (button_parent.childElementCount > 1) {
        const adjacent_element = document.getElementById(button_id + "-files") ;
        // Rotation vers la droite (retrecissement de l'arborescence)
        button.style.transform = "rotate(-90deg)" ;
        button_parent.removeChild(adjacent_element) ;
    }
    else {
        // Appel d'une fonction qui va generer l'arborescence suivant l'id du bouton clique
        if (button_id === "content") {
            add_content(button)
        }
        if (button_id === "forms") {
            add_forms(button)
        }
        if (button_id === "miscellaneous") {
            add_miscellaneous(button)
        }
        if (button_id === "javascript") {
            add_javascript(button)
        }
        if (button_id === "styles") {
            add_styles(button)
        }
        if (button_id === "driver") {
            add_driver(button)
        }
        if (button_id === "font") {
            add_font(button)
        }
        if (button_id === "form") {
            add_form(button)
        }
        if (button_id === "global") {
            add_global(button)
        }
        if (button_id === "index") {
            add_index(button)
        }
        if (button_id === "quiz") {
            add_quiz(button)
        }
        if (button_id === "sitemap") {
            add_sitemap(button)
        }
        if (button_id === "synoptic") {
            add_synoptic(button)
        }
        // Rotation vers la gauchre (agrandissement de l'arborescence)
        button.style.transform = "rotate(0deg)"
    }

}