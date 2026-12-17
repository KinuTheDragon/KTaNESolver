(function() {
    const PLANTS = [
        {"name": "Aguav", "plantable": [false, true, true, false, false, false, false, true, true, false, false, false]},
        {"name": "Apicot", "plantable": [true, true, true, false, false, false, false, false, false, true, true, true]},
        {"name": "Aspear", "plantable": [true, true, true, false, false, false, false, false, false, true, true, true]},
        {"name": "Babiri", "plantable": [false, false, false, false, true, true, true, true, false, false, false, false]},
        {"name": "Belue", "plantable": [true, true, false, false, false, false, false, false, false, false, true, true]},
        {"name": "Bluk", "plantable": [true, true, true, true, false, false, false, false, false, false, true, true]},
        {"name": "Charti", "plantable": [false, false, true, true, true, false, false, false, false, false, false, false]},
        {"name": "Cheri", "plantable": [true, true, true, false, false, false, false, false, false, false, true, true]},
        {"name": "Chesto", "plantable": [true, true, true, false, false, false, false, false, false, false, true, true]},
        {"name": "Chilan", "plantable": [false, false, true, true, true, true, false, false, false, false, false, false]},
        {"name": "Chople", "plantable": [false, false, false, false, true, true, true, true, true, true, false, false]},
        {"name": "Coba", "plantable": [true, true, true, false, false, false, false, false, false, true, true, true]},
        {"name": "Colbur", "plantable": [false, false, false, false, false, false, false, true, true, true, true, false]},
        {"name": "Cornn", "plantable": [false, true, true, true, true, false, false, false, false, false, false, false]},
        {"name": "Custap", "plantable": [false, false, false, true, true, false, false, false, true, true, false, false]},
        {"name": "Drash", "plantable": [false, false, false, false, true, true, true, true, true, false, false, false]},
        {"name": "Durin", "plantable": [false, false, false, false, false, true, true, false, false, true, true, false]},
        {"name": "Eggant", "plantable": [false, false, false, false, true, true, false, false, false, false, false, false]},
        {"name": "Enigma", "plantable": [true, false, true, false, true, false, true, false, true, false, true, false]},
        {"name": "Figy", "plantable": [false, false, true, true, true, false, false, false, false, false, false, false]},
        {"name": "Ganlon", "plantable": [false, false, false, true, true, true, false, false, false, false, false, false]},
        {"name": "Ginema", "plantable": [false, true, true, true, true, false, false, false, false, false, false, false]},
        {"name": "Gracidea", "plantable": [false, true, true, true, true, false, false, false, false, false, false, false]},
        {"name": "Grepa", "plantable": [false, false, true, false, true, true, false, false, false, false, false, false]},
        {"name": "Haban", "plantable": [false, false, false, false, false, true, true, true, false, false, false, false]},
        {"name": "Hondew", "plantable": [false, false, false, true, true, true, false, false, false, false, false, false]},
        {"name": "Hopo", "plantable": [true, true, true, true, false, false, false, false, false, false, false, true]},
        {"name": "Iapapa", "plantable": [true, true, true, true, true, false, false, false, false, true, true, true]},
        {"name": "Jaboca", "plantable": [false, true, false, true, false, false, true, false, true, false, true, false]},
        {"name": "Kasib", "plantable": [false, false, false, true, true, false, false, false, true, true, false, false]},
        {"name": "Kebia", "plantable": [false, false, false, true, true, false, false, false, false, true, true, false]},
        {"name": "Kee", "plantable": [false, true, true, true, true, true, false, false, false, false, false, false]},
        {"name": "Kelpsy", "plantable": [false, false, true, false, false, true, true, true, false, false, true, false]},
        {"name": "Kuo", "plantable": [false, false, false, true, true, true, false, false, false, false, false, false]},
        {"name": "Lansat", "plantable": [false, false, false, false, true, true, false, false, true, true, false, false]},
        {"name": "Leppa", "plantable": [true, true, true, false, false, false, false, false, false, false, true, true]},
        {"name": "Liechi", "plantable": [false, false, false, true, true, false, false, true, true, true, false, false]},
        {"name": "Lum", "plantable": [true, true, true, false, false, false, false, false, false, false, false, true]},
        {"name": "Mago", "plantable": [false, false, true, true, true, true, false, false, false, false, false, false]},
        {"name": "Magost", "plantable": [false, false, false, false, true, true, false, true, false, false, false, false]},
        {"name": "Maranga", "plantable": [false, false, false, false, false, false, false, true, true, true, true, false]},
        {"name": "Micle", "plantable": [false, true, false, false, true, false, false, true, false, false, true, false]},
        {"name": "Nanab", "plantable": [false, true, true, true, true, false, false, false, true, true, false, false]},
        {"name": "Niniku", "plantable": [true, false, false, false, false, false, false, false, true, true, true, true]},
        {"name": "Nomel", "plantable": [true, true, false, false, true, true, false, false, false, false, false, false]},
        {"name": "Nutpea", "plantable": [false, false, false, false, false, true, true, false, false, false, false, false]},
        {"name": "Occa", "plantable": [false, true, false, true, false, false, false, false, true, false, false, true]},
        {"name": "Oran", "plantable": [true, true, true, false, false, false, false, false, false, false, true, true]},
        {"name": "Pamtre", "plantable": [false, false, false, false, false, true, true, true, true, false, false, false]},
        {"name": "Passho", "plantable": [false, false, true, true, true, false, false, false, false, false, false, false]},
        {"name": "Payapa", "plantable": [false, true, true, false, true, true, false, true, true, false, true, true]},
        {"name": "Pecha", "plantable": [true, true, true, false, false, false, false, false, false, false, false, true]},
        {"name": "Persim", "plantable": [true, true, true, true, true, false, false, false, false, false, false, false]},
        {"name": "Petaya", "plantable": [false, false, false, false, false, true, true, true, false, false, false, false]},
        {"name": "Pinap", "plantable": [false, false, false, false, true, true, true, false, false, false, false, false]},
        {"name": "Pomeg", "plantable": [true, false, true, false, false, false, false, false, false, false, false, true]},
        {"name": "Pumkin", "plantable": [false, false, false, false, false, true, true, true, false, false, false, false]},
        {"name": "Qualot", "plantable": [false, false, true, true, false, false, false, false, false, false, false, false]},
        {"name": "Rabuta", "plantable": [false, false, false, true, false, false, false, true, false, false, false, true]},
        {"name": "Rawst", "plantable": [false, false, false, false, false, false, false, true, true, true, false, false]},
        {"name": "Razz", "plantable": [true, false, false, false, false, false, false, false, false, true, true, true]},
        {"name": "Rindo", "plantable": [false, false, false, false, true, true, true, false, false, false, false, false]},
        {"name": "Roseli", "plantable": [false, false, true, true, false, true, false, true, false, true, true, false]},
        {"name": "Rowap", "plantable": [true, true, false, false, true, true, false, false, true, true, false, false]},
        {"name": "Salac", "plantable": [false, false, true, true, false, false, false, false, false, false, false, false]},
        {"name": "Shuca", "plantable": [false, false, true, false, false, true, false, false, true, false, false, true]},
        {"name": "Sitrus", "plantable": [false, false, true, true, true, true, true, false, false, true, true, false]},
        {"name": "Spelon", "plantable": [false, true, true, true, false, false, false, false, false, false, false, false]},
        {"name": "Starf", "plantable": [false, true, false, true, false, true, false, true, false, true, false, false]},
        {"name": "Strib", "plantable": [false, false, false, false, true, true, true, true, false, false, false, false]},
        {"name": "Tamato", "plantable": [false, false, false, true, true, true, false, false, false, false, false, false]},
        {"name": "Tanga", "plantable": [false, false, false, false, true, true, true, false, true, true, false, false]},
        {"name": "Topo", "plantable": [false, false, true, true, true, true, false, false, false, false, false, false]},
        {"name": "Touga", "plantable": [false, true, true, false, true, true, false, false, true, true, true, false]},
        {"name": "Wacan", "plantable": [false, false, false, false, false, true, true, false, false, false, false, true]},
        {"name": "Watmel", "plantable": [false, false, false, true, true, false, false, false, false, false, false, false]},
        {"name": "Wepear", "plantable": [true, true, true, false, false, false, false, false, false, true, true, true]},
        {"name": "Wiki", "plantable": [true, true, false, false, false, false, false, false, false, false, true, true]},
        {"name": "Yache", "plantable": [false, false, false, false, true, true, false, true, true, false, false, false]},
        {"name": "Yago", "plantable": [false, true, true, true, true, true, true, true, false, false, false, false]}
    ];

    function setUpMeadowPlateUI() {
        let plantNames = PLANTS.map(x => x.name);
        for (let i = 1; i <= 4; i++) addChoiceInput("Plant " + i, "plant" + i, plantNames);
        setResultCallback(getResult);
    }

    function getVoidedMonth() {
        return (edgework.serialNumberDigits.reduce((a, b) => a + b) + 11) % 12;
    }

    function isPlantableIn(plant, month, voidedMonth) {
        let plantable = PLANTS.find(x => x.name === plant).plantable.slice();
        if (plantable[voidedMonth]) {
            let index = voidedMonth;
            while (plantable[index]) index = (index + 1) % 12;
            plantable[index] = true;
        }
        return plantable[month];
    }

    function getResult() {
        let voidedMonth = getVoidedMonth();
        let plants = [1, 2, 3, 4].map(x => solverFields["plant" + x]);
        let validMonths = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
            .filter(x => plants.every(p => isPlantableIn(p, x, voidedMonth)));
        if (!validMonths.length) return "No solution";
        return "Input any of: " + validMonths.map(x => x + 1).join(", ");
    }

    registerSolver("Meadow Plate", setUpMeadowPlateUI, [EDGEWORK_FIELD.SERIAL_NUMBER]);
})();