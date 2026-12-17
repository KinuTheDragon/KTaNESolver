(function() {
    const SOLUTIONS = `
√X 0
◊P ♣∩0 «L
♫X
☼X Q
☼P ♣1
₪L

◊Q ∩0 «L
♫0
◊Q ∩∩0
♫1
☼Q ♣5
₪L

◊P ♣∩0 «L
♫Q
◊Q ♣∩0
♫P
☼P ♣1
☼Q ♣1
₪L

√S 1
◊Q ∩0
S√ ♣1
√X 0
◊Q ∩∩0 «L
₪J
♫X
☼X S «J
☼Q S
₪L

√X 0
◊Q ♣∩0 «L
♫X
☼X Q
☼Q ♣1
₪L

√A 1
√B 1
√C 0
◊Q ♣∩2 «L
♫B
C√ A
☼C B
A√ B
B√ C
☼Q ♣1
₪L

√S 0
◊P ∩Q «L
₪J
♫P
S√ Q «J
☼P ♣1 «M
☼S ♣1
◊S ♣∩0
₪L
₪M

☼P Q
√X 0
◊P ♣∩0 «L
♫X
☼X 1
☼P ♣2
₪L

☼P P
◊Q ♣∩0 «L
♫P
☼Q ♣1
☼P ♣1
₪L

√H 0
√C Q
◊Q ♣∩1 «L
₪D
☼H 1
☼Q ♣2
₪L
◊Q ∩∩1 «D
♫H
☼Q C
☼Q C
☼Q C
♫Q

◊Q ♣∩9 «L
♫Q
☼Q ♣9
₪L

√P Q
√X 0
◊P ♣∩0 «L
♫X
☼X Q
☼P ♣1
₪L

√N ♣10
☼N P
☼N Q
☼N R
√X 0
◊N ∩0 «L
♫X
☼X 1
☼N 1
₪L

√X 0
◊Q ♣∩4 «L
♫X
☼Q ♣9
☼X 9
₪L

◊Q ∩P
₪L
◊Q ∩R
♫Q
◊P ∩R
♫R
♫P
◊R ∩Q «L
♫Q
◊P ∩R
♫P
♫R

√S 0
√T 0
◊P ∩Q «L
₪H
S√ P
☼Q ♣1 «M
☼S ♣1
◊S ♣∩0
₪L
₪M
◊P ♣∩Q «H
♫P
T√ P
P√ Q
Q√ T
₪L

√X 0
√H 0
◊Q ♣∩0 «M
♫X
◊Q ♣∩1 «L
₪H
☼Q ♣2
☼H 1
₪L
☼X Q «H
Q√ H
H√ 0
₪M

√X 0
◊Q ♣∩0 «L
₪D
☼X Q
☼Q ♣1
₪L
☼X X «D
♫X

√X 0
◊P ♣∩0 «L
₪H
☼X Q
☼P ♣1
₪L
√H 0 «H
◊X ♣∩0 «M
♫H
☼H 1
☼X ♣2
₪M

√S 0
◊P ∩Q «L
♫S
☼S P
☼P 2
₪L

√S 0
√C 101
◊Q ♣∩0 «L
♫S
☼C ♣2
☼S C
☼Q ♣1
₪L
`.trim().split("\n\n");

    const PROBLEM_NAMES = [
        "P times Q",
        "Divisible by 5",
        "Larger minus smaller",
        "Add to Q to get 0",
        "Triangular number",
        "Fibonacci number",
        "P modulo Q",
        "Average",
        "P times 2 minus Q",
        "Q/2 if even, 3Q + 1 if odd",
        "Digital root",
        "Q times itself",
        "Missing value 1-4",
        "Closest multiple of 9",
        "Middle value",
        "Greatest divisor",
        "Binary 1 count",
        "Sum of first Q even numbers",
        "Triangle area",
        "Sum of odd numbers between P and Q",
        "Sum of highest Q odd numbers below 100"
    ];

    function setUpMarkscriptUI() {
        addChoiceInput("Problem type", "problemType", PROBLEM_NAMES);
        setResultCallback(getResult);
    }

    function makeASCII(text) {
        return text
            .replaceAll("«", "!").replaceAll("√", "@").replaceAll("◊", "#")
            .replaceAll("∩", "$").replaceAll("₪", "%").replaceAll("☼", "^")
            .replaceAll("♣", "&").replaceAll("♫", "*");
    }

    function getResult() {
        let solution = SOLUTIONS[PROBLEM_NAMES.indexOf(solverFields.problemType)];
        const resultContainer = document.getElementById("result");
        let container = document.createElement("div");
        let left = document.createElement("div");
        left.style.width = "50%";
        left.style.display = "inline-block";
        let right = document.createElement("div");
        right.style.width = "50%";
        right.style.display = "inline-block";
        container.appendChild(left);
        container.appendChild(right);
        left.classList.add("code");
        right.classList.add("code");
        left.appendChild(document.createTextNode(solution));
        right.appendChild(document.createTextNode(makeASCII(solution)));
        setTimeout(() => {
            resultContainer.appendChild(container);
        });
        return "";
    }

    registerSolver("Markscript", setUpMarkscriptUI, []);
})();