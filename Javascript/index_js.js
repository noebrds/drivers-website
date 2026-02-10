

function date() {
    let y, d, mth, h, min , s;
    let today = new Date();

    let two_numbers = function (element) {
        if (element < 10) {
            return "0" + element; // Eviter un desequilibre de caractere
        } else {
            return element;
        }
    }
    /*
        La methode getDay() ne renvoie pas la même date qui est recuperee
        dans today. C'est pourquoi on va transformer la date en liste puis
        recuperer les informations qui nous interesse.
    */
    let new_date_td = today.toString() ;
    new_date_td = new_date_td.split(" ") ;
    y = today.getUTCFullYear() ;
    mth = two_numbers(today.getUTCMonth() + 1) ;
    d = two_numbers(new_date_td[2]) ;
    h = two_numbers(today.getHours());
    min = two_numbers(today.getMinutes());
    s = two_numbers(today.getSeconds());

    let div = document.getElementById("date") ;
    // Suppression des elements
    if (div.childElementCount > 1) {
        let old_span1 = document.getElementById("span-element1") ;
        let old_span2 = document.getElementById("span-element2") ;
        old_span1.remove() ;
        old_span2.remove()
    }
    // Creation elements et reexecution de la fonction toute les secondes
    let span1 = document.createElement("span") ;
    let span2 = document.createElement("span") ;
    let text1 = document.createTextNode(h + ":" + min + ":" + s) ;
    let text2 = document.createTextNode(d + "/" + mth + "/" + y) ;
    span1.id = "span-element1" ;
    span2.id = "span-element2" ;
    span1.appendChild(text1) ;
    span2.appendChild(text2) ;
    div.appendChild(span1) ;
    div.appendChild(span2) ;
    setTimeout(date, 1000);
}



function changeStyle() {
    const icon = document.getElementById("eye-icon") ;
    /* Changement de l'icon */
    if (icon.className === "fa fa-eye") {
        icon.className = "fa fa-eye-slash" ;
    }
    else {
        icon.className = "fa fa-eye"
    }
    // Echange de stylesheet
    const default_css = document.getElementById("default") ;
    const alternate_css = document.getElementById("alternate") ;
    let local_href = default_css.href ;
    default_css.href = alternate_css.href ;
    alternate_css.href = local_href ;
}


function changeImage() {
    let img = document.getElementById("change-image") ;
    // Reconstruction de la source de l'image car elle est reconstruite automatiquement jusqu'a la racine de l'utilisateur
    let tab_img = img.src.split("/") ;
    let img_src = tab_img[tab_img.length - 2] + "/" + tab_img[tab_img.length - 1] ;
    if (img_src === "Images/flag.png") {
        img.src = "Images/formule1.png"
    }
    else {
        img.src = "Images/flag.png"
    }
}


function getRandomInt(min, max) {
    // Generation d'un chiffre random selon une equation predefinie random.int n'est pas built-in dans js
    const minCeil = Math.ceil(min);
    const maxFloor = Math.floor(max);
    return Math.floor(Math.random() * (maxFloor - minCeil) + minCeil);
}



function getDriver() {
    let drivers = [
        "Content/Collection/Alexander_Albon.xhtml",
        "Content/Collection/Carlos_Sainz_Jr.xhtml",
        "Content/Collection/Charles_Leclerc.xhtml",
        "Content/Collection/Daniel_Ricciardo.xhtml",
        "Content/Collection/Esteban_Ocon.xhtml",
        "Content/Collection/Fernando_Alonso.xhtml",
        "Content/Collection/George_Russell.xhtml",
        "Content/Collection/Kevin_Magnussen.xhtml",
        "Content/Collection/Lance_Stroll.xhtml",
        "Content/Collection/Lando_Norris.xhtml",
        "Content/Collection/Lewis_Hamilton.xhtml",
        "Content/Collection/Logan_Sargeant.xhtml",
        "Content/Collection/Max_Verstappen.xhtml",
        "Content/Collection/Nico_Hulkenberg.xhtml",
        "Content/Collection/Oscar_Piastri.xhtml",
        "Content/Collection/Pierre_Gasly.xhtml",
        "Content/Collection/Sergio_Perez.xhtml",
        "Content/Collection/Valtteri_Bottas.xhtml",
        "Content/Collection/Yuki_Tsunoda.xhtml",
        "Content/Collection/Zhou_Guanyu.xhtml"
    ] ;
    let driver = drivers[getRandomInt(0, drivers.length)] ;
    // Creation d'un lien dans le bouton avec la source choisie aleatoirement
    const div = document.getElementById("get-driver") ;
    const span = document.getElementById("get") ;
    const new_span = document.createElement("a") ;
    const text = document.createTextNode("See pilot") ;
    new_span.className = "get" ;
    new_span.href = driver ;
    div.removeChild(span) ;
    new_span.appendChild(text) ;
    div.appendChild(new_span) ;
}