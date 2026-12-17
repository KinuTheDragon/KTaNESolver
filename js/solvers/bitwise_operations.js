(function() {
    const BITWISE_OPS = {
        AND: (x, y) => x & y,
        OR:  (x, y) => x | y,
        XOR: (x, y) => x ^ y,
        NOT: (x, y) => ~x
    }

    function setUpBitwiseOpsUI() {
        addChoiceInput("Operation", "op", ["AND", "OR", "XOR", "NOT"]);
        addNumberInput("Number of modules", "numModules", {min: 1, step: 1});
        addNumberInput("Starting time (minutes)", "startTime", {min: 1, step: 1});
        setResultCallback(getResult);
    }

    function byteFrom(...bits) {
        return bits.map((x, i) => x << (7 - i)).reduce((a, b) => a + b);
    }

    function getByte1() {
        return byteFrom(
            edgework.batteriesAA === 0,
            edgework.portsParallel > 0,
            edgework.indicatorNSA === true,
            solverFields.numModules > solverFields.startTime,
            edgework.litIndicators.length > 1,
            solverFields.numModules % 3 === 0,
            edgework.batteriesD < 2,
            edgework.portsTotal < 4
        );
    }

    function getByte2() {
        return byteFrom(
            edgework.batteriesD >= 1,
            edgework.portsTotal >= 3,
            edgework.batteryHolders >= 2,
            edgework.indicatorBOB === true,
            edgework.unlitIndicators.length > 1,
            (+edgework.serialNumber[5]) % 2 === 1,
            solverFields.numModules % 2 === 0,
            edgework.batteriesTotal >= 2
        );
    }

    function getResult() {
        let [byte1, byte2] = [getByte1(), getByte2()];
        let result = BITWISE_OPS[solverFields.op](byte1, byte2) & 255;
        return "Input " + result.toString(2).padStart(8, "0") + " to solve the module.";
    }

    registerSolver("Bitwise Operations", setUpBitwiseOpsUI, [
        EDGEWORK_FIELD.BATTERIES,
        EDGEWORK_FIELD.PORTS,
        EDGEWORK_FIELD.SERIAL_NUMBER,
        EDGEWORK_FIELD.INDICATORS
    ]);
})();