# 7.6 L16: Water pump over radio, OpenSciEd example (teacher setup)

## Before you start

This is OpenSciEd's **example program for Lesson 16**: the water pump + soil moisture code with radio added. Use it to check groups' work, or download it if a group needs a working version.

Each station uses its **own radio group**: its station number. If every station used the same group, a dry soil sensor at one station would run every pump in the room.

Download the **same program**, with the same station number, to the station's two micro:bits. One goes in a Breakout Board with the soil moisture sensor. The other goes in a Breakout Board with the water pump.

## Set the station number

In ``||basic:on start||``, change the 1 in ``station_number`` to the station's number (1 to 7). ``||radio:radio set group||`` then uses it as the radio group.

Use the same number on both of the station's micro:bits, and a different number at every station.

#### ~ tutorialhint

```blocks
let station_number = 0
let on = 0
let outputchoice = ""
station_number = 1
radio.setGroup(station_number)
outputchoice = "station"
on = 1
basic.showIcon(IconNames.Yes)
```

## The soil moisture micro:bit

Press **A** on the micro:bit with the soil moisture sensor. Each time it reads the soil, it shows a face and sends ``pump?`` over radio:

* 50% or wetter: happy face, sends 0 (``off``)
* between 20% and 50%: a straight face, sends 0
* 20% or less (dry): sad face, sends **1** (``on``)

**A+B** stops it and shows a check.

#### ~ tutorialhint

```blocks
let input2 = 0
let on = 0
let outputchoice = ""
let off = 0
input.onButtonPressed(Button.A, function () {
    outputchoice = "A"
    basic.clearScreen()
})
input.onButtonPressed(Button.AB, function () {
    outputchoice = "station"
    basic.showIcon(IconNames.Yes)
})
basic.forever(function () {
    input2 = opensciedModules.moisture1.moistureLevel()
    serial.writeValue("data from micro:bit", input2)
    if (outputchoice == "A") {
        if (input2 >= 50) {
            basic.showIcon(IconNames.Happy)
            radio.sendValue("pump?", off)
        } else if (input2 > 20 && input2 < 50) {
            basic.showLeds(`
                . . . . .
                . # . # .
                . . . . .
                . # # # .
                . . . . .
                `)
            radio.sendValue("pump?", off)
        } else {
            basic.showIcon(IconNames.Sad)
            radio.sendValue("pump?", on)
        }
    }
})
```

## The water pump micro:bit

``||radio:on radio received||`` runs when a value arrives. A 1 runs the pump for half a second. A 0 turns it off.

Do not press A on the pump micro:bit. It only needs to listen.

#### ~ tutorialhint

```blocks
let on = 0
radio.onReceivedValue(function (name, value) {
    if (value == on) {
        opensciedModules.pump.timedRun(500)
    } else {
        opensciedModules.pump.setOn(false)
    }
})
```

## Plug in the micro:bit

Plug the micro:bit into your computer with the USB cable. If the micro:bit is already in a Breakout Board, make sure the Breakout Board is turned on.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pluganim.webp" alt="Plug micro:bit into USB port on computer" style="display: block; width: 40%; margin:auto;">

## Pair the micro:bit

Click the three dots beside the ``|Download|`` button, then click on _Connect Device_.
Next, follow the steps to pair your micro:bit.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pairmicrobitGIF.webp"  alt="Pairing gif" style="display: block; width: 60%; margin:auto;">

## Download

1. Select ``|Download|`` to download the code to the micro:bit.
2. When the download finishes, the micro:bit shows a check.

Repeat for the station's second micro:bit, with the same station number. Then put one in the Breakout Board with the soil moisture sensor and one in the Breakout Board with the pump, and press A on the soil moisture micro:bit.

```template
// Lesson 16 example (teacher reference): OpenSciEd's program (S94472-96370-61571-20880) with one change: the radio
// group is the station number, so each station's pump only hears its own soil sensor. Put the same program, with the
// same station number, on both micro:bits of a station. After A, the one with the soil sensor sends "pump?" 1 (dry)
// or 0, and the one with the pump runs it for 0.5 s on a 1.

input.onButtonPressed(Button.A, function () {
    outputchoice = "A"
    basic.clearScreen()
})
input.onButtonPressed(Button.AB, function () {
    outputchoice = "station"
    basic.showIcon(IconNames.Yes)
})
radio.onReceivedValue(function (name, value) {
    if (value == on) {
        opensciedModules.pump.timedRun(500)
    } else {
        opensciedModules.pump.setOn(false)
    }
})
let input2 = 0
let station_number = 0
let on = 0
let outputchoice = ""
// Change 1 to your station number (1-7), the same on both micro:bits.
// Every station on one group would make every pump in the room respond to every soil sensor.
station_number = 1
radio.setGroup(station_number)
outputchoice = "station"
let off = 0
on = 1
basic.showIcon(IconNames.Yes)
basic.forever(function () {
    input2 = opensciedModules.moisture1.moistureLevel()
    serial.writeValue("data from micro:bit", input2)
    if (outputchoice == "A") {
        if (input2 >= 50) {
            basic.showIcon(IconNames.Happy)
            radio.sendValue("pump?", off)
        } else if (input2 > 20 && input2 < 50) {
            basic.showLeds(`
                . . . . .
                . # . # .
                . . . . .
                . # # # .
                . . . . .
                `)
            radio.sendValue("pump?", off)
        } else {
            basic.showIcon(IconNames.Sad)
            radio.sendValue("pump?", on)
        }
    }
})
```

```package
openscied=github:Forward-Education/pxt-openscied#v1.0.2
radio=radio
```
