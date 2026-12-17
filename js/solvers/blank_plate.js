(function() {
    const PATH_MODULES = {
        A: "__x_x_*__",
        B: "___",
        C: "__*_*__",
        D: "__*__",
        E: "_*__*_*__",
        F: "_*__",
        G: "__x_",
        H: "_*___xx_",
        I: "_xxx__*_",
        J: "xx___*_",
        K: "*___x__",
        L: "_*_",
        M: "_xxx_*__",
        N: "_xx_*__",
        O: "x_x_**_",
        P: "*__*__",
        Q: "_*__xx__",
        R: "xx___x__",
        S: "_**__*_",
        T: "_*_xx__",
        U: "xxx_",
        V: "_xx__*_",
        W: "**_x_x_",
        X: "__x__*_",
        Y: "___x__x__",
        Z: "__*__xx_",
        0: "__",
        1: "**__*_",
        2: "_x_x_x___",
        3: "_**_xx__",
        4: "_xx__x_x_",
        5: "_**__",
        6: "**_x____*_",
        7: "_xx_",
        8: "x_x_x_x_",
        9: "x___**__"
    };

    function setUpBlankPlateUI() {
        addTextInput("Numbers on plate (separate by spaces)", "voids");
        setResultCallback(getResult);
    }

    function getUnvoidedPath() {
        return [...edgework.serialNumber].map(x => PATH_MODULES[x]).join("");
    }

    function getPath() {
        let voids = solverFields.voids.trim().split(/\s+/).map(x => +x);
        return [...getUnvoidedPath()].filter((x, i) => !voids.includes(i + 1)).join("");
    }

    function findSolutionFrom(path, pos, prevSolutions) {
        let currentTile = pos === 0 ? "_" : path[pos - 1];
        let possibilities = [];
        if (currentTile === "_" && prevSolutions[pos + 1] !== null)
            possibilities.push(">" + prevSolutions[pos + 1]);
        if (currentTile !== "x" &&
            (pos + 2 >= path.length || (path[pos + 2] === "_" && prevSolutions[pos + 4] !== null))
        )
            possibilities.push("^" + prevSolutions[pos + 4]);
        if (currentTile !== "*" &&
            (pos + 1 >= path.length || (path[pos + 1] === "_" && prevSolutions[pos + 3] !== null))
        )
            possibilities.push("v" + prevSolutions[pos + 3]);
        if (possibilities.length) return possibilities.toSorted((a, b) => a.length - b.length)[0];
        return null;
    }

    function findShortestSolution(path) {
        let solutions = new Array(path.length + 1).fill(null).concat(["", "", "", ""]);
        for (let i = path.length; i >= 0; i--) {
            solutions[i] = findSolutionFrom(path, i, solutions);
        }
        return solutions[0];
    }

    function getResult() {
        let voids = solverFields.voids.trim();
        if (!voids) return "Input numbers first.";
        voids = voids.split(/\s+/);
        for (let void_ of voids) {
            if (isNaN(+void_)) return "Invalid number: " + void_;
        }
        if (voids.length !== 3 && voids.length !== 1) return "Invalid: Plate should have 1 or 3 numbers";
        return findShortestSolution(getPath()) + "\n(^ = top, > = middle, v = bottom)";
    }

    registerSolver("Blank Plate", setUpBlankPlateUI, [EDGEWORK_FIELD.SERIAL_NUMBER]);
})();