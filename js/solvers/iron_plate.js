(function() {
    const POSSIBLE_VOIDS = [
        ["E2", () => edgework.batteriesAA > 0],
        ["C3", () => edgework.indicatorCAR !== null],
        ["B4", () => solverFields.hasEmptyPortPlate],
        ["G5", () => edgework.portsDVID > 0],
        ["E6", () => edgework.indicatorSND !== null],
        ["C7", () => edgework.indicatorBOB !== null],
        ["G8", () => edgework.portsParallel > 0]
    ];

    const DIRECTIONS = [[0, 1], [1, 1], [1, 0], [0, -1], [-1, -1], [-1, 0]];
    const START_FACING = {H: 0, L: 3, X: 5, Y: 4, O: 0, Z: 4};

    function setUpIronPlateUI() {
        addCheckbox("Has empty port plate", "hasEmptyPortPlate");
        for (let i = 1; i <= 4; i++) addTextInput("Line " + i, "line" + i);
        setResultCallback(getResult);
    }

    function parseCoords(coords) {
        let row = +coords[1] - 1;
        let col = coords[0].toUpperCase().charCodeAt(0) - 65;
        return [row, col];
    }

    function parseLines() {
        return [1, 2, 3, 4].map(x => {
            let line = solverFields["line" + x].toUpperCase().trim().replaceAll(/\s+/g, " ");
            if (!/^[A-I][1-9] [HLXYOZ] [A-I][1-9]$/.test(line)) return null;
            let [startCoords, movement, endCoords] = line.split(" ");
            return {start: parseCoords(startCoords), movement, end: parseCoords(endCoords)};
        });
    }

    function isEdgeTile(pos) {
        return pos[0] === 0 || pos[0] === 8 ||
               pos[1] === Math.max(0, pos[0] - 4) || pos[1] === Math.min(8, pos[0] + 4);
    }

    function generateCreature(data) {
        return {
            pos: data.start,
            movement: data.movement,
            facing: START_FACING[data.movement],
            goal: data.end,
            moveCounter: 0,
            shouldTurnClockwise: true
        };
    }

    function calculateVoids() {
        return POSSIBLE_VOIDS.filter(x => x[1]()).map(x => parseCoords(x[0]));
    }

    function stepCreature(creature, voids) {
        let direction = DIRECTIONS[creature.facing];
        creature.pos[0] += direction[0];
        creature.pos[1] += direction[1];
        if (voids.some(x => x[0] === creature.pos[0] && x[1] === creature.pos[1])) {
            creature.pos[0] += direction[0];
            creature.pos[1] += direction[1];
        }
        creature.moveCounter++;
        if (isEdgeTile(creature.pos)) {
            creature.facing = (creature.facing + 3) % 6;
            creature.moveCounter = 0;
        } else if (creature.moveCounter === 2) {
            creature.moveCounter = 0;
            switch (creature.movement) {
                case "L":
                    creature.facing = (creature.facing + 3) % 6;
                    break;
                case "O":
                    creature.facing = (creature.facing + 5) % 6;
                    break;
                case "Z":
                    creature.facing = (creature.facing + (creature.shouldTurnClockwise ? 1 : 5)) % 6;
                    creature.shouldTurnClockwise = !creature.shouldTurnClockwise;
                    break;
            }
        }
    }

    function findSolution(creatures, voids) {
        let steps = 0;
        while (!creatures.every(x => x.pos[0] === x.goal[0] && x.pos[1] === x.goal[1])) {
            creatures.forEach(x => stepCreature(x, voids));
            steps++;
            if (steps > 500) return null;
        }
        return steps;
    }

    function getResult() {
        let lines = parseLines();
        if (lines.includes(null)) return "Invalid line " + (lines.indexOf(null) + 1);
        let creatures = lines.map(x => generateCreature(x));
        let voids = calculateVoids();
        let solution = findSolution(creatures, voids);
        if (solution === null) return "Could not find solution within 500 seconds.";
        return "Press the plate, then again " + solution + " second" + (solution === 1 ? "" : "s") + " later.";
    }

    registerSolver("Iron Plate", setUpIronPlateUI, [
        EDGEWORK_FIELD.BATTERIES_AA,
        EDGEWORK_FIELD.INDICATOR_CAR,
        EDGEWORK_FIELD.INDICATOR_SND,
        EDGEWORK_FIELD.INDICATOR_BOB,
        EDGEWORK_FIELD.PORTS_PARALLEL,
        EDGEWORK_FIELD.PORTS_DVID
    ]);
})();