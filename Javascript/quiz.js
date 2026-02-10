
// Un condensé des informations des pilotes afin de construire le quiz
driversInfos = {
	"drivers" :  [
		{"driver": {
			"name" : "Alexander Albon",
			"image": {
				"src": "../../Images/albon.jpg",
				"alt": "Photo de Albon"
			}
		}},
		{"driver": {
			"name" : "Fernando Alonso",
			"image": {
				"src": "../../Images/alonso.jpg",
				"alt": "Photo de Alonso"
			}
		}},
		{"driver": {
			"name" : "Valteri Bottas",
			"image": {
				"src": "../../Images/bottas.jpg",
				"alt": "Photo de Bottas"
			}
		}},
		{"driver": {
			"name" : "Pierre Gasly",
			"image": {
				"src": "../../Images/gasly.jpg",
				"alt": "Photo de Gasly"
			}
		}},
		{"driver": {
			"name" : "Zhou Guanyu",
			"image": {
				"src": "../../Images/guanyu.jpg",
				"alt": "Photo de guanyu"
			}
		}},
		{"driver": {
			"name" : "Lewis Hamilton",
			"image": {
				"src": "../../Images/hamilton.jpg",
				"alt": "Photo de Hamilton"
			}
		}},
		{"driver": {
			"name" : "Nico Hülkenberg",
			"image": {
				"src": "../../Images/hulkenberg.jpg",
				"alt": "Photo de Hülkenberg"
			}
		}},
		{"driver": {
			"name" : "Charles Leclerc",
			"image": {
				"src": "../../Images/leclerc.jpg",
				"alt": "Photo de Leclerc"
			}
		}},
		{"driver": {
			"name" : "Kevin Magnussen",
			"image": {
				"src": "../../Images/magnussen.jpg",
				"alt": "Photo de Magnussen"
			}
		}},
		{"driver": {
			"name" : "Lando Norris",
			"image": {
				"src": "../../Images/norris.jpg",
				"alt": "Photo de Norris"
			}
		}},
		{"driver": {
			"name" : "Esteban Ocon",
			"image": {
				"src": "../../Images/ocon.jpg",
				"alt": "Photo de ocon"
			}
		}},
		{"driver": {
			"name" : "Sergio Pérez",
			"image": {
				"src": "../../Images/perez.jpg",
				"alt": "Photo de Perez"
			}
		}},
		{"driver": {
			"name" : "Oscar Piastri",
			"image": {
				"src": "../../Images/piastri.jpg",
				"alt": "Photo de Piastri"
			}
		}},
		{"driver": {
			"name" : "Daniel Ricciardo",
			"image": {
				"src": "../../Images/ricciardo.jpg",
				"alt": "Photo de Ricciardo"
			}
		}},
		{"driver": {
			"name" : "Alexander Russell",
			"image": {
				"src": "../../Images/russell.jpg",
				"alt": "Photo de Russell"
			}
		}},
		{"driver": {
			"name" : "Carlos Sainz",
			"image": {
				"src": "../../Images/sainz.jpg",
				"alt": "Photo de sainz"
			}
		}},
		{"driver": {
			"name" : "Logan Sargeant",
			"image": {
				"src": "../../Images/sargeant.jpg",
				"alt": "Photo de Sargeant"
			}
		}},
		{"driver": {
			"name" : "Lance Stroll",
			"image": {
				"src": "../../Images/stroll.jpg",
				"alt": "Photo de Stroll"
			}
		}},
		{"driver": {
			"name" : "Yuki Tsunoda",
			"image": {
				"src": "../../Images/tsunoda.jpg",
				"alt": "Photo de Tsunoda"
			}
		}},
		{"driver": {
			"name" : "Max Verstappen",
			"image": {
				"src": "../../Images/verstappen.jpg",
				"alt": "Photo de Verstappen"
			}
		}},
	]
};

//Une fonction qui renvoie un nombre entier positif aléatoire inférieur au max
function getRandomInt(max) {
    return Math.floor(Math.random() * max);
};

//Génère une question
function createQuestion () {
    const question = questions[getRandomInt(questions.length)];
    generatedDrivers = question.drivers();
    return {
        drivers : generatedDrivers,
        title : question.title(generatedDrivers[0], generatedDrivers[1])  
    };
};

// génère une liste de 10 questions
function create10Questions () {
	let questions = []
	for(i = 0 ; i < 10 ; i++){
		let question = createQuestion();
		while (questions.includes(question)) {
			question = createQuestion();
		}
		questions.push(question)
	}
	return questions
}

//renvoie un tableau de deux pilotes différents choisis aléatoirement
function getTwoDifferentDrivers(){
	const driver1 = getRandomInt(driversInfos.drivers.length);
	let driver2 = getRandomInt(driversInfos.drivers.length)
	while(driver1 == driver2){
		driver2 = getRandomInt(driversInfos.drivers.length)
	}
	return [driversInfos.drivers[driver1].driver, driversInfos.drivers[driver2].driver]
}

//une liste des questions possibles
const questions = [
    {
        drivers : function() {
            return [driversInfos.drivers[getRandomInt(driversInfos.drivers.length)].driver]
        },

        title : function(driver1, driver2) {
            return driver1.name + " a déjà été champion du monde de Formule 1"
        }

    },
	{
		drivers : function() {
			return getTwoDifferentDrivers ();
		},

		title : function (driver1, driver2) {
			return driver1.name + " et " + driver2.name + " ont déjà été dans la même équipe"
		}
	},
	{
		drivers : function() {
			return [driversInfos.drivers[getRandomInt(driversInfos.drivers.length)].driver];
		},

		title : function (driver1, driver2) {
			return driver1.name + " à déjà gagné un Grand Prix de Formule 1"
		},
		
	},
	{
		drivers : function() {
			return [driversInfos.drivers[getRandomInt(driversInfos.drivers.length)].driver];
		},

		title : function (driver1, driver2) {
			return driver1.name + " à déjà marqué des points en Formule 1"
		},
		
	}
];

//quand la page se charge on génère les questions
addEventListener("load", (event) => {});

onload = (event) => {
    generateQuestion()
};

//Fonction qui ajoute les questions générées au formulaire et crée les boutons de navigation
function generateQuestion() {
    const questions = create10Questions()
	const actionContainer = document.getElementById("actionContainer");

	let formElement = document.getElementById("driversQcm");

	formElement.replaceChildren();
	let i = 0;
	questions.forEach(question => {
		let fieldsetNode = document.createElement("fieldset");
		let legendNode = document.createElement("legend");
		let legendText = document.createTextNode(question.title);
		legendNode.appendChild(legendText)
	
		let trueInput = document.createElement("input");
		trueInput.setAttribute("id", "trueInput" + i);
		trueInput.setAttribute("type", "radio");
		trueInput.setAttribute("name", "awnser" + i);
		trueInput.setAttribute("value", "vrai");
		
		let trueLabel = document.createElement("label");
		trueLabel.setAttribute("for", "trueInput" + i);
		trueLabel.appendChild(document.createTextNode("Vrai"))
	
		let falseInput = document.createElement("input");
		falseInput.setAttribute("id", "falseInput" + i);
		falseInput.setAttribute("type", "radio");
		falseInput.setAttribute("name", "awnser" + i);
		falseInput.setAttribute("value", "faux");
		
		let falseLabel = document.createElement("label");
		falseLabel.setAttribute("for", "falseInput" +  i );
		falseLabel.appendChild(document.createTextNode("Faux"));
	
		let imagesDiv = document.createElement("div");
		imagesDiv.setAttribute("class", "imagesDiv");
		question.drivers.forEach(driver => {
			let image = document.createElement("img");
			image.setAttribute("src", driver.image.src);
			image.setAttribute("alt", driver.image.alt);
			imagesDiv.appendChild(image);
		});
	
		fieldsetNode.appendChild(legendNode);
		fieldsetNode.appendChild(trueInput);
		fieldsetNode.appendChild(trueLabel);
		fieldsetNode.appendChild(falseInput);
		fieldsetNode.appendChild(falseLabel);
		fieldsetNode.appendChild(imagesDiv)
		
		formElement.appendChild(fieldsetNode)

		i++;
	});

	let verifyDiv = document.createElement("div");
	verifyDiv.setAttribute("id", "verifyDiv");
	verifyDiv.style.display = "none";
	formElement.appendChild(verifyDiv);

	
	let fieldsets = document.getElementsByTagName("fieldset");
	fieldsets[0].style.display = "flex"; 
	for(i = 1 ; i < fieldsets.length ; i++){
		fieldsets[i].style.display = "none";
	}

	let previousButton = document.createElement("button");
	previousButton.setAttribute("type", "button");
	previousButton.setAttribute("class", "navButton");
	previousButton.appendChild(document.createTextNode("Précédent"));
	previousButton.onclick = (previousQuestion);
	previousButton.disabled = true;

	let nextButton = document.createElement("button");
	nextButton.setAttribute("type", "button");
	nextButton.setAttribute("class", "navButton");
	nextButton.appendChild(document.createTextNode("Suivant"));
	nextButton.onclick = (nextQuestion)

	actionContainer.appendChild(previousButton);
	actionContainer.appendChild(nextButton);
}

//ajoute une div qui récapitule toutes les réponses données
function verifyQuestion () {
	let fieldsets = document.getElementsByTagName("fieldset");
	let verifyDiv = document.getElementById("verifyDiv");

	let awnserList = document.createElement("ul");

	for(i = 1 ; i < fieldsets.length ; i++){
		
		let questionTitle = "";
		let questionAwnser = "";
		fieldsets[i].childNodes.forEach(node =>{
			if (node.tagName == "legend"){
				questionTitle = node.textContent
			}else if (node.tagName == "input"){
				if(node.checked){
					questionAwnser = node.value;
				}
			}
		});

		let awnser = document.createElement("li");
		awnser.textContent = questionTitle + " : " + questionAwnser
		awnserList.append(awnser)

	}

	verifyDiv.replaceChildren();
	let dateTitle = document.createElement("h2");
	let date = document.createTextNode(Date());
	dateTitle.append(date);
	verifyDiv.append(dateTitle);
	verifyDiv.append(awnserList);

}

//Envoie le formulaire en rajoutant la date et les userAgent
function submitQuestion(event) {
	const form = document.getElementById("driversQcm");

	let userAgent = window.navigator.userAgent;
	let userAgentInput = document.createElement("input");
	userAgentInput.setAttribute("id", "userAgentInput");
	userAgentInput.setAttribute("type", "hidden");
	userAgentInput.setAttribute("name", "userAgent");
	userAgentInput.setAttribute("value", userAgent);

	let date = Date();
	let dateInput = document.createElement("input");
	dateInput.setAttribute("id", "dateInput");
	dateInput.setAttribute("type", "hidden");
	dateInput.setAttribute("name", "dateInput");
	dateInput.setAttribute("value", date);

	form.append(userAgentInput);
	form.append(dateInput);

	form.submit();
};

//Reviens à la question précédente. Si le formulaire est sur la première question, le bouton est désactivé
function previousQuestion () {
	let fieldsets = document.getElementsByTagName("fieldset");
	const actionContainer = document.getElementById("actionContainer");
	for(i = 1 ; i < fieldsets.length ; i++){
		if (fieldsets[i].style.display == "flex"){
			fieldsets[i].style.display = "none";
			fieldsets[i - 1].style.display = "flex";
			if (i - 1 == 0){
				actionContainer.firstChild.disabled = true;
			}
			actionContainer.lastChild.disabled = false;
			actionContainer.lastChild.textContent = "Suivant";
			actionContainer.lastChild.setAttribute("class", "navButton");
			return
		}
	}

	fieldsets[fieldsets.length - 1].style.display = "flex";
	let verifyDiv = document.getElementById("verifyDiv");
	verifyDiv.style.display = "none";
	actionContainer.lastChild.onclick = nextQuestion;
	actionContainer.lastChild.textContent = "Verifier"

}

//Va à la question suivante. Si le formulaire est sur la dernière question, affiche le récapitulatif des réponsess
function nextQuestion (){
	let fieldsets = document.getElementsByTagName("fieldset");
	const actionContainer = document.getElementById("actionContainer");
	for(i = 0 ; i < fieldsets.length - 1 ; i++){
		if (fieldsets[i].style.display == "flex"){

			let isValid = false;
			fieldsets[i].childNodes.forEach(child =>{
				if(child.tagName == "input"){
					if (child.checked){
						isValid = true;
					}
				}
			});

			if(!isValid){
				window.alert("Attention, vous devez choisir au moins une réponse");
				return;
			}

			fieldsets[i].style.display = "none";
			fieldsets[i + 1].style.display = "flex"
			if (i + 1 == fieldsets.length - 1){
				actionContainer.lastChild.textContent = "Verifier";
				actionContainer.lastChild.setAttribute("class", "verifyButton")
			}
			actionContainer.firstChild.disabled = false;
			return
		}
	}

	verifyQuestion();

	fieldsets[fieldsets.length - 1].style.display = "none";
	let verifyDiv = document.getElementById("verifyDiv");
	verifyDiv.style.display = "block";
	actionContainer.lastChild.onclick = submitQuestion;
	actionContainer.lastChild.textContent = "Envoyer";

}