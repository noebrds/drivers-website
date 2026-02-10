// Creation des tableaux par défaut au depart
let table_champ = [] ;
let table_win = [] ;
let table_team = [] ;

// La premiere fonction est commentee les deux suivantes sont identiques seuls les id changent
function add_championship() {
    const title = document.getElementById("championship") ;
    const year = document.getElementById("championship-year") ;
    const points = document.getElementById("championship-points") ;
    // On verifie que les inputs sont tous remplis (en fonction des required)
    if (title.value !== "" && year.value !== "" && points.value !== "") {

        const li_table_values = document.createElement("li") ;
        const div_delete = document.createElement("div") ;
        const button = document.createElement("button") ;
        const i_icon = document.createElement("i")
        const div_p = document.createElement("div") ;
        const p_title = document.createElement("p") ;
        const p_year = document.createElement("p") ;
        const p_points = document.createElement("p") ;

        // Suppression de la donnée inscrite dans le tableau à l'index i d'où l'utilité de préciser le nombre attribué a la donnee
        button.onclick = function () {
            if (table_champ.length > 1) {
                let new_tab = [] ;
                for (let i = 0; i < table_champ.length; i++) {
                    if (table_champ.length > 9) {
                        if (i !== Number(button.id[4] + button.id[5])) {
                            new_tab.push(table_champ[i])
                        }
                    }
                    else {
                        if (i !== Number(button.id[4])) {
                            new_tab.push(table_champ[i])
                        }
                    }
                }
                table_champ = new_tab ;
                // Une fois le nouveau tableau attribue on supprime la donnee
                button.parentElement.parentElement.remove() ;
            }
            else {
                table_champ = [] ;
                button.parentElement.parentElement.remove() ;
            }
        } ;
        // Ajout des donnees dans le tableau sous forme de dictionnaire pour pouvoir reutiliser les informations plus facilement
        table_champ.push({"title" : title.value, "year" : year.value, "points" : points.value}) ;
        const ul_table_champ = document.getElementById("championship-datas") ;
        // Ajout des donnees sous forme de texte aux balises p
        p_title.appendChild(document.createTextNode(table_champ[0]["title"])) ;
        p_year.appendChild(document.createTextNode(table_champ[0]["year"])) ;
        p_points.appendChild(document.createTextNode(table_champ[0]["points"])) ;

        li_table_values.className = "champ-data" ;
        li_table_values.id = "1" + (table_champ.length - 1) ;
        // On donne l'index de la donnee comme id afin de pouvoir la supprimer grace au onclick
        button.id = "del1" + (table_champ.length - 1) ;
        button.type = "button" ;
        button.className = "delete" ;
        i_icon.className = "fa fa-trash" ;
        i_icon.ariaHidden = "true" ;

        li_table_values.style.border = "1px solid #222222A0" ;
        li_table_values.style.borderRadius = "1.8vh" ;

        // Ajout des enfants aux parents
        button.appendChild(i_icon) ;
        div_delete.appendChild(button) ;
        div_p.appendChild(p_title) ;
        div_p.appendChild(p_year) ;
        div_p.appendChild(p_points) ;
        li_table_values.appendChild(div_delete) ;
        li_table_values.appendChild(div_p) ;
        ul_table_champ.appendChild(li_table_values) ;

        // Reinitialisation des valeurs dans les inputs
        title.value = "" ;
        year.value = "" ;
        points.value = ""
    }
}

function add_win() {
    const grand_prix = document.getElementById("win") ;
    const win_year = document.getElementById("win-year") ;
    const win_track = document.getElementById("win-track") ;

    if (grand_prix.value !== "" && win_year.value !== "" && win_track.value !== "") {

        const li_table_values = document.createElement("li") ;
        const div_delete = document.createElement("div") ;
        const button = document.createElement("button") ;
        const i_icon = document.createElement("i")
        const div_p = document.createElement("div") ;
        const p_grand_prix = document.createElement("p") ;
        const p_win_year = document.createElement("p") ;
        const p_win_track = document.createElement("p") ;

        button.onclick = function () {
            if (table_win.length > 1) {
                let new_tab = [] ;
                for (let i = 0; i < table_win.length; i++) {
                    if (table_win.length > 9) {
                        if (i !== Number(button.id[4] + button.id[5])) {
                            new_tab.push(table_win[i])
                        }
                    }
                    else {
                        if (i !== Number(button.id[4])) {
                            new_tab.push(table_win[i])
                        }
                    }
                }
                table_win = new_tab ;
                button.parentElement.parentElement.remove() ;
            }
            else {
                table_win = [] ;
                button.parentElement.parentElement.remove() ;
            }
        } ;

        table_win.push({"grand_prix" : grand_prix.value, "year" : win_year.value, "track" : win_track.value}) ;
        const ul_table_win = document.getElementById("win-datas") ;

        p_grand_prix.appendChild(document.createTextNode(table_win[0]["grand_prix"])) ;
        p_win_year.appendChild(document.createTextNode(table_win[0]["year"])) ;
        p_win_track.appendChild(document.createTextNode(table_win[0]["track"])) ;

        li_table_values.className = "win-data" ;
        li_table_values.id = "2" + (table_win.length - 1) ;

        button.id = "del2" + (table_win.length - 1) ;
        button.type = "button" ;
        button.className = "delete" ;
        i_icon.className = "fa fa-trash" ;
        i_icon.ariaHidden = "true" ;

        li_table_values.style.border = "1px solid #222222A0" ;
        li_table_values.style.borderRadius = "1.8vh" ;

        button.appendChild(i_icon) ;
        div_delete.appendChild(button) ;
        div_p.appendChild(p_grand_prix) ;
        div_p.appendChild(p_win_year) ;
        div_p.appendChild(p_win_track) ;
        li_table_values.appendChild(div_delete) ;
        li_table_values.appendChild(div_p) ;
        ul_table_win.appendChild(li_table_values) ;

        grand_prix.value = "" ;
        win_year.value = "" ;
        win_track.value = ""
    }
}

function add_team() {
    const team = document.getElementById("team") ;
    const start_year = document.getElementById("team-start-year") ;
    const end_year = document.getElementById("team-end-year") ;

    if (team.value !== "" && start_year.value !== "") {

        const li_table_values = document.createElement("li") ;
        const div_delete = document.createElement("div") ;
        const button = document.createElement("button") ;
        const i_icon = document.createElement("i")
        const div_p = document.createElement("div") ;
        const p_team = document.createElement("p") ;
        const p_start_year = document.createElement("p") ;
        const p_end_year = document.createElement("p") ;

        button.onclick = function () {
            if (table_team.length > 1) {
                let new_tab = [] ;
                for (let i = 0; i < table_team.length; i++) {
                    if (table_team.length > 9) {
                        if (i !== Number(button.id[4] + button.id[5])) {
                            new_tab.push(table_team[i])
                        }
                    }
                    else {
                        if (i !== Number(button.id[4])) {
                            new_tab.push(table_team[i])
                        }
                    }
                }
                table_team = new_tab ;
                button.parentElement.parentElement.remove() ;
            }
            else {
                table_team = [] ;
                button.parentElement.parentElement.remove() ;
            }
        } ;


        table_team.push({"team" : team.value, "year" : start_year.value, "track" : end_year.value}) ;
        const ul_table_team = document.getElementById("team-datas") ;

        p_team.appendChild(document.createTextNode(table_team[0]["team"])) ;
        p_start_year.appendChild(document.createTextNode(table_team[0]["year"])) ;
        p_end_year.appendChild(document.createTextNode(table_team[0]["track"])) ;

        li_table_values.className = "team-data" ;
        li_table_values.id = "3" + (table_team.length - 1) ;

        button.id = "del3" + (table_team.length - 1) ;
        button.type = "button" ;
        button.className = "delete"
        i_icon.className = "fa fa-trash" ;
        i_icon.ariaHidden = "true" ;

        li_table_values.style.border = "1px solid black" ;
        li_table_values.style.borderRadius = "1.8vh" ;

        button.appendChild(i_icon) ;
        div_delete.appendChild(button) ;
        div_p.appendChild(p_team) ;
        div_p.appendChild(p_start_year) ;
        div_p.appendChild(p_end_year) ;
        li_table_values.appendChild(div_delete) ;
        li_table_values.appendChild(div_p) ;
        ul_table_team.appendChild(li_table_values) ;

        team.value = "" ;
        start_year.value = "" ;
        end_year.value = ""
    }
}

/*
    JSON est une librairie built-in a JS. La méthode stringify permet de transformer
    le tableau en string afin de pouvoir affectuer le tableau entier a l'input et le soumettre
*/
function getChampionships_data() {
    return JSON.stringify(table_champ)
}

function getWins_data() {
    return JSON.stringify(table_win)
}

function getTeams_data() {
    return JSON.stringify(table_team)
}

// Recupere et affecte la valeur userAgent de la fenêtre pour la procurer lors de la soumission du formulaire au serveur
function get_userAgent() {
    const input = document.getElementById("userAgentInformations") ;
    input.value = window.navigator.userAgent
}

// Soumission du formulaire une fois que les tableaux sont affectés au inputs sous forme de string.
function submitForm(){
    const form_driver = document.getElementById("form-driver")
    const champs_list = document.getElementById("championship-datas-submit") ;
    const wins_list = document.getElementById("win-datas-submit") ;
    const teams_list = document.getElementById("team-datas-submit") ;
    champs_list.value = getChampionships_data();
    wins_list.value = getWins_data();
    teams_list.value = getTeams_data();

    form_driver.submit()
}