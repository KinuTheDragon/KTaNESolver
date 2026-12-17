(function() {
    const DREAD_TEXT = `
human existence is scary and confusing
a few hundred thousand years ago we became conscious and found ourselves in a strange place
it was filled with other beings
we could eat some some could eat us
there was liquid stuff we could drink things we could use to make more things
the daytime sky had a tiny yellow ball that warmed our skin
the night sky was filled with beautiful lights
this place was obviously made for us
something was watching over us
we were home
this made everything much less scary and confusing
but the older we got the more we learned about the world and ourselves
we learned that the twinkling lights are not shining beautifully for us they just are
we learned that were not at the center of what we now call the universe
    and that it is much much older than we thought
we learned that were made of many little dead things which make up bigger things
    that are not dead for some reason and that were just another temporary stage
    in a history going back over a billion years
we learned in awe that we live on a moist speck of dust moving around a medium sized star
    in a quiet region of one arm of an average galaxy
    which is part of a galaxy group that we will never leave
and this group is only one of a thousands that together make up a galaxy supercluster
but even out supercluster is only one in thousands that make up what we call the observable universe
the universe might be a million times bigger but we will never know
we could throw words around like two hundred million galaxies or trillions of stars or bazillions of planets
    but all of these numbers mean nothing
our brains cant comprehend these concepts
the universe is too big
there is too much of it
but size is not the most troubling concept we have to deal with
its time or more precisely the time we have
if youre lucky enough to live to one hundred you have five thousand two hundred weeks at your disposal
if youre twenty five now then you have three thousand nine hundred weeks left
if youre going to die at seventy then there are two thousand three hundred and forty weeks left
    a lot of time but also not really
and then what
your biological processes will break down and the dynamic pattern that is you will stop being dynamic
it will dissolve until there is no you left
some believe that there is a part of us we cant see or measure but we have no way to find out
    so this life might be it and we might end up dead forever
this is less scary than it sounds though
if you dont remember the thirteen point seven five billion years that went by before you existed
    then the trillions and trillions and trillions of years that come after will pass in no time once youre gone
close your eyes
count to one
thats how long forever feels
`.trim().split(/\s+/g);

    const CHAR_SEQUENCE_DATA = "@&@&&#&#!!%#%#@%@%&#&###!%";
                             // ABCDEFGHIJKLMNOPQRSTUVWXYZ

    function setUpDreadPlateUI() {
        addTextInput("Words on plate (no apostrophes)", "words");
        setResultCallback(getResult);
    }

    function getVoidedDreadText() {
        return DREAD_TEXT.filter(x => !solverFields.words.toLowerCase().split(/\s+/g).includes(x));
    }

    function getInitialCharSequence() {
        let voidedText = getVoidedDreadText();
        let offset = (+edgework.serialNumberDigits.join("")) % voidedText.length;
        let concatenated = voidedText[voidedText.length - offset - 1] + voidedText[offset];
        return [...concatenated].map(x => CHAR_SEQUENCE_DATA[x.charCodeAt(0) - 97]).join("");
    }

    function evolveCharSequenceStep(seq) {
        if (/(.)\1/.test(seq)) return seq.replace(/(.)\1/, "$1");
        if (/&@/.test(seq)) return seq.replace(/&@/, "%");
        if (/(!#|#!)/.test(seq)) return seq.replace(/(!#|#!)/, "#");
        if (seq.startsWith("@")) return seq.slice(1);
        if (seq.endsWith("@")) return seq.slice(0, -1);
        if (seq.includes("#")) return seq.replace("#", "");
        return seq;
    }

    function evolveCharSequence(seq) {
        while (true) {
            let old = seq;
            if (seq.length === 1) return seq;
            seq = evolveCharSequenceStep(seq);
            if (seq === old) return seq;
        }
    }

    function getResult() {
        let words = solverFields.words.toLowerCase().trim();
        if (!words) return "Input words first.";
        words = words.split(/\s+/g);
        for (let word of words) {
            if (!DREAD_TEXT.includes(word)) return "Invalid word: " + word.toUpperCase();
        }
        if (words.length !== 5) return "Invalid: Plate must have 5 words";
        return "Enter sequence: " + evolveCharSequence(getInitialCharSequence());
    }

    registerSolver("Dread Plate", setUpDreadPlateUI, [EDGEWORK_FIELD.SERIAL_NUMBER]);
})();