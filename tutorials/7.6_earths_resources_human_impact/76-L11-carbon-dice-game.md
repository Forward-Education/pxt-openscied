# 7.6 L11: Carbon Dice Game (teacher setup)

## Before you start

This is the **Carbon Dice Game** program. The micro:bit replaces the die. No sensor is needed.

A student joins a reservoir with a button: **A** = Atmosphere, **B** = Plants & Animals, **A+B** = Soil & Decomposers, **logo** = Fossil Fuels. Then they shake the micro:bit to roll.

## Joining a reservoir

Each button calls ``joinReservoir`` with its reservoir. ``showReservoir`` scrolls the reservoir's short name twice (At, PA, SD, FF) and leaves its first letter on the screen.

#### ~ tutorialhint

```blocks
let ATMOSPHERE = 0
let PLANTS_ANIMALS = 1
let SOIL = 2
let FOSSIL_FUELS = 3
let names = ["At", "PA", "SD", "FF"]
let reservoir = -1
let rolling = false
input.onButtonPressed(Button.A, function () {
    joinReservoir(ATMOSPHERE)
})
input.onButtonPressed(Button.B, function () {
    joinReservoir(PLANTS_ANIMALS)
})
input.onButtonPressed(Button.AB, function () {
    joinReservoir(SOIL)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    joinReservoir(FOSSIL_FUELS)
})
function joinReservoir (choice: number) {
    if (!(rolling)) {
        reservoir = choice
        showReservoir()
    }
}
function showReservoir () {
    for (let index = 0; index < 2; index++) {
        basic.showString(" " + names[reservoir])
    }
    basic.showString(names[reservoir].charAt(0))
}
```

## Rolling

A shake rolls a number from 1 to 6 and shows it.

* On 1 to 4, the carbon stays where it is.
* On 5 or 6, it moves: Atmosphere goes to Plants & Animals; Plants & Animals goes to the Atmosphere on 5 and to Soil on 6; Soil & Decomposers and Fossil Fuels go to the Atmosphere.
* When the carbon moves, an arrow appears before the new reservoir.

Shaking before joining a reservoir shows **?**.

#### ~ tutorialhint

```blocks
let ATMOSPHERE = 0
let PLANTS_ANIMALS = 1
let SOIL = 2
let names = ["At", "PA", "SD", "FF"]
let reservoir = -1
let roll = 0
let rolling = false
input.onGesture(Gesture.Shake, function () {
    if (reservoir < 0) {
        basic.showString("?")
    } else if (!(rolling)) {
        rolling = true
        roll = randint(1, 6)
        basic.showNumber(roll)
        basic.pause(500)
        if (roll > 4) {
            if (reservoir == ATMOSPHERE) {
                reservoir = PLANTS_ANIMALS
            } else if (reservoir == PLANTS_ANIMALS && roll == 6) {
                reservoir = SOIL
            } else {
                reservoir = ATMOSPHERE
            }
            basic.showArrow(ArrowNames.East)
            basic.pause(300)
        }
        showReservoir()
        rolling = false
    }
})
function showReservoir () {
    for (let index = 0; index < 2; index++) {
        basic.showString(" " + names[reservoir])
    }
    basic.showString(names[reservoir].charAt(0))
}
```

## Plug in the micro:bit

Plug the micro:bit into your computer with the USB cable.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pluganim.webp" alt="Plug micro:bit into USB port on computer" style="display: block; width: 40%; margin:auto;">

## Pair the micro:bit

Click the three dots beside the ``|Download|`` button, then click on _Connect Device_.
Next, follow the steps to pair your micro:bit.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pairmicrobitGIF.webp"  alt="Pairing gif" style="display: block; width: 60%; margin:auto;">

## Download

1. Select ``|Download|`` to download the code to the micro:bit.
2. When the download finishes, the micro:bit shows **?**.

Repeat for each micro:bit the class uses in the game.

```template
// Carbon Dice Game: the micro:bit replaces the die. No sensors needed.
// Join a reservoir: A = Atmosphere (At), B = Plants & Animals (PA), A+B = Soil & Decomposers (SD),
// logo = Fossil Fuels (FF). Shake to roll. The micro:bit shows the roll, an arrow if the carbon moves,
// then scrolls the reservoir name twice and leaves its first letter on the screen.
// Rules match the station cards: roll 1-4 = stay. Roll 5-6: Atmosphere -> Plants & Animals;
// Plants & Animals -> Atmosphere (5) or Soil (6); Soil and Fossil Fuels -> Atmosphere.
let ATMOSPHERE = 0
let PLANTS_ANIMALS = 1
let SOIL = 2
let FOSSIL_FUELS = 3
let names = ["At", "PA", "SD", "FF"]
let reservoir = -1
let roll = 0
let rolling = false
function showReservoir () {
    for (let index = 0; index < 2; index++) {
        basic.showString(" " + names[reservoir])
    }
    basic.showString(names[reservoir].charAt(0))
}
function joinReservoir (choice: number) {
    if (!(rolling)) {
        reservoir = choice
        showReservoir()
    }
}
input.onButtonPressed(Button.A, function () {
    joinReservoir(ATMOSPHERE)
})
input.onButtonPressed(Button.B, function () {
    joinReservoir(PLANTS_ANIMALS)
})
input.onButtonPressed(Button.AB, function () {
    joinReservoir(SOIL)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    joinReservoir(FOSSIL_FUELS)
})
input.onGesture(Gesture.Shake, function () {
    if (reservoir < 0) {
        basic.showString("?")
    } else if (!(rolling)) {
        rolling = true
        roll = randint(1, 6)
        basic.showNumber(roll)
        basic.pause(500)
        if (roll > 4) {
            if (reservoir == ATMOSPHERE) {
                reservoir = PLANTS_ANIMALS
            } else if (reservoir == PLANTS_ANIMALS && roll == 6) {
                reservoir = SOIL
            } else {
                reservoir = ATMOSPHERE
            }
            basic.showArrow(ArrowNames.East)
            basic.pause(300)
        }
        showReservoir()
        rolling = false
    }
})
basic.showString("?")
```
