function showCharSelect () {
    speakWithLipSync(charIdx)
    if (charIdx == 0) {
        basic.showString("KONATA (A:NEXT B:CHOOSE)")
    } else if (charIdx == 1) {
        basic.showString("KAGAMI (A:NEXT B:CHOOSE)")
    } else if (charIdx == 2) {
        basic.showString("TSUKASA (A:NEXT B:CHOOSE)")
    } else {
        basic.showString("MIYUKI (A:NEXT B:CHOOSE)")
    }
}
function startDay1Scene () {
    state = 1
    speakWithLipSync(charIdx)
    if (charIdx == 0) {
        basic.showString("DAY 1: A:COSTUMES B:NAP AB:GAMES")
    } else if (charIdx == 1) {
        basic.showString("DAY 1: A:SCRIPT B:JOKE AB:STUDY")
    } else if (charIdx == 2) {
        basic.showString("DAY 1: A:BAKE B:REST AB:TIDY UP")
    } else {
        basic.showString("DAY 1: A:BOOKS B:TEA AB:GLASSES")
    }
}
function speakWithLipSync (who: number) {
    let tones: number[]
if (who == 0) {
        tones = [
        620,
        770,
        695,
        920
        ]
    } else if (who == 1) {
        tones = [
        780,
        660,
        720,
        540
        ]
    } else if (who == 2) {
        tones = [
        523,
        654,
        588,
        784
        ]
    } else {
        tones = [
        659,
        820,
        740,
        988
        ]
    }
    for (let i = 0; i <= tones.length - 1; i++) {
        renderPortraitFrame(who, i % 2 == 0)
        music.playTone(tones[i], 90)
        basic.pause(35)
    }
    renderPortraitFrame(who, false)
    basic.pause(350)
}
function renderPortraitFrame (who: number, mouthOpen: boolean) {
    basic.clearScreen()
    let grid: string[]
if (who == 0) {
        grid = mouthOpen ? pKonataOpen : pKonataClosed
    } else if (who == 1) {
        grid = mouthOpen ? pKagamiOpen : pKagamiClosed
    } else if (who == 2) {
        grid = mouthOpen ? pTsukasaOpen : pTsukasaClosed
    } else {
        grid = mouthOpen ? pMiyukiOpen : pMiyukiClosed
    }
    for (let y = 0; y <= 4; y++) {
        for (let x = 0; x <= 4; x++) {
            ch = grid[y].charAt(x)
            if (ch == "1") {
                led.plotBrightness(x, y, 80)
            } else if (ch == "2") {
                led.plotBrightness(x, y, 150)
            } else if (ch == "3") {
                led.plotBrightness(x, y, 255)
            }
        }
    }
}
input.onButtonPressed(Button.A, function () {
    if (state == -1) {
        sylIdx = (sylIdx + 1) % syllableChart.length
        music.playTone(523, 50)
        basic.showString("" + (syllableChart[sylIdx]))
    } else if (state == 0) {
        charIdx = (charIdx + 1) % 4
        showCharSelect()
    } else if (state == 1 || state == 2) {
        handleChoice(1)
    } else if (state == 3 && noteActive) {
        checkHit(0)
    }
})
function checkHit (pressedLane: number) {
    if (noteLane == pressedLane && noteY >= 3) {
        score += 100
        noteActive = false
        music.playTone(988, 80)
        basic.showIcon(IconNames.Yes)
        basic.pause(120)
    } else {
        noteActive = false
        music.playTone(220, 80)
        basic.showIcon(IconNames.No)
        basic.pause(120)
    }
}
function startDay2Scene () {
    state = 2
    speakWithLipSync(charIdx)
    if (charIdx == 0) {
        basic.showString("DAY 2: A:CARTOONS B:PASTRY AB:GAME SHOP")
    } else if (charIdx == 1) {
        basic.showString("DAY 2: A:CHEER ON B:SLACK OFF AB:SNACKS")
    } else if (charIdx == 2) {
        basic.showString("DAY 2: A:HELP OUT B:HURRY AB:DECORATE")
    } else {
        basic.showString("DAY 2: A:READ B:CHAT AB:REHEARSE")
    }
}
function startFestivalStage () {
    state = 3
    score = 0
    speakWithLipSync(charIdx)
    basic.showString("DAY 3 SHOW! HIT AT BOTTOM: A / AB / B")
    lanes = [0, 4, 2]
    for (let index = 0; index < 10; index++) {
        noteLane = lanes[randint(0, 2)]
        noteY = 0
        noteActive = true
        while (noteY <= 4 && noteActive) {
            basic.clearScreen()
            led.plotBrightness(0, 0, 35)
            led.plotBrightness(4, 0, 35)
            led.plotBrightness(0, 4, 65)
            led.plotBrightness(2, 4, 65)
            led.plotBrightness(4, 4, 65)
            if (noteY > 0) {
                led.plotBrightness(noteLane, noteY - 1, 90)
            }
            led.plotBrightness(noteLane, noteY, 255)
            music.playTone(noteLane == 0 ? 523 : (noteLane == 2 ? 659 : 784), 55)
            basic.pause(320)
            noteY += 1
        }
        noteActive = false
        basic.pause(150)
    }
    showEnding()
}
function handleChoice (choiceNum: number) {
    let pts = choiceNum == 3 ? 3 : (choiceNum == 1 ? 2 : 1)
affection += pts
    speakWithLipSync(charIdx)
    if (choiceNum == 3) {
        basic.showIcon(IconNames.Heart)
        basic.showString("BEST FRIENDS WITH " + playerName + "!")
    } else if (choiceNum == 1) {
        basic.showIcon(IconNames.SmallHeart)
    } else {
        basic.showIcon(IconNames.Happy)
    }
    basic.pause(300)
    if (state == 1) {
        startDay2Scene()
    } else {
        startFestivalStage()
    }
}
input.onButtonPressed(Button.AB, function () {
    if (state == -1) {
        playerName = "LEO"
        music.playTone(784, 90)
        basic.showString("NICE TO MEET YOU, LEO!")
        state = 0
        showCharSelect()
    } else if (state == 1 || state == 2) {
        handleChoice(3)
    } else if (state == 3 && noteActive) {
        checkHit(2)
    } else if (state == 4) {
        state = 0
        score = 0
        affection = 0
        showCharSelect()
    }
})
input.onButtonPressed(Button.B, function () {
    if (state == -1) {
        playerName = "" + playerName + syllableChart[sylIdx]
        sylSlot += 1
        music.playTone(784, 90)
        if (sylSlot < 3) {
            sylIdx = 0
            basic.showString("" + (syllableChart[sylIdx]))
        } else {
            basic.showString("NICE TO MEET YOU, " + playerName + "!")
            state = 0
            showCharSelect()
        }
    } else if (state == 0) {
        affection = 1
        startDay1Scene()
    } else if (state == 1 || state == 2) {
        handleChoice(2)
    } else if (state == 3 && noteActive) {
        checkHit(4)
    }
})
function showEnding () {
    state = 4
    total = score + affection * 100
    basic.showString("FINAL SCORE:" + total)
    speakWithLipSync(charIdx)
    if (total >= 1100) {
        music.playTone(1046, 300)
        basic.showIcon(IconNames.Heart)
        basic.pause(400)
        if (charIdx == 0) {
            basic.showString("BEST ENDING: KONATA & " + playerName + " WIN THE SHOW!")
        } else if (charIdx == 1) {
            basic.showString("BEST ENDING: KAGAMI & " + playerName + " SHINE!")
        } else if (charIdx == 2) {
            basic.showString("BEST ENDING: TSUKASA & " + playerName + " CHEER!")
        } else {
            basic.showString("BEST ENDING: MIYUKI & " + playerName + " STAR!")
        }
    } else {
        basic.showString("GOOD ENDING! PRESS AB TO PLAY AGAIN")
    }
}
/**
 * 0 = Konata, 1 = Kagami, 2 = Tsukasa, 3 = Miyuki
 */
let total = 0
let sylSlot = 0
let playerName = ""
let affection = 0
let lanes: number[] = []
let score = 0
let noteY = 0
let noteActive = false
let ch = ""
let charIdx = 0
let sylIdx = 0
let syllableChart: string[] = []
let state = 0
let noteLane = 0
// Lucky Star: RGO Portable - Friendly Localized Edition (Lip-Sync & 3-Choice VN)
// -1 = Name Entry, 0 = Char Select, 1 = Day 1, 2 = Day 2, 3 = Stage, 4 = Ending
state = -1
syllableChart = [
"A",
"I",
"U",
"E",
"O",
"KA",
"KI",
"KU",
"KE",
"KO",
"SA",
"SHI",
"SU",
"SE",
"SO",
"TA",
"CHI",
"TSU",
"TE",
"TO",
"NA",
"NI",
"NU",
"NE",
"NO",
"HA",
"HI",
"FU",
"HE",
"HO",
"MA",
"MI",
"MU",
"ME",
"MO",
"YA",
"YU",
"YO",
"RA",
"RI",
"RU",
"RE",
"RO",
"WA",
"WO",
"N"
]
music.setTempo(105)
// Shaded Portraits: Closed Mouth & Open Mouth Lip-Sync
let pKonataClosed = [
"00300",
"01210",
"13131",
"11111",
"10001"
]
let pKonataOpen = [
"00300",
"01210",
"13131",
"11311",
"10001"
]
let pKagamiClosed = [
"31113",
"21212",
"13131",
"21112",
"20002"
]
let pKagamiOpen = [
"31113",
"21212",
"13131",
"21312",
"20002"
]
let pTsukasaClosed = [
"03330",
"12321",
"13131",
"01110",
"00000"
]
let pTsukasaOpen = [
"03330",
"12321",
"13131",
"01310",
"00000"
]
let pMiyukiClosed = [
"01110",
"11111",
"33133",
"33133",
"01110"
]
let pMiyukiOpen = [
"01110",
"11111",
"33133",
"33333",
"01110"
]
// Startup Boot Jingle & Friendly English Name Screen
let intro = [
523,
659,
784,
659,
784,
1046
]
for (let n of intro) {
    music.playTone(n, music.beat(BeatFraction.Quarter))
    basic.pause(35)
}
basic.showString("LUCKY STAR FESTIVAL")
basic.showString("YOUR NAME (A:NEXT B:PICK AB:LEO)")
basic.showString("" + (syllableChart[sylIdx]))
