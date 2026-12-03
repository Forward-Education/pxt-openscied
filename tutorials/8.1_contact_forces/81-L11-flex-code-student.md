# 8.1 L11: Flex sensor code

## Analyze blocks of computer code

**On your own**

This is the computer code used on the micro:bit for the Flex Sensor System. Look at the ``||basic:on start||`` block.

* What output does this computer code produce? (You can check your ideas with the micro:bit.)
* What parts of this code work together to produce this output?

#### ~ tutorialhint

```blocks
let output = ""
let station_name = ""
station_name = "F"
output = "station"
basic.showString(station_name)
```

## The letter F and the color blocks

**With your class**

* When did the letter "F" show up for the flex sensor?
* What do the different color blocks mean?

## Consider variables

**With your class**

"F" is a value assigned to a variable called ``station_name``.

* Have you ever worked with variables in computer programming in this way before?

## Interpret additional blocks of code

**With a partner**

Complete Part 2 of your handout.

To annotate the code, right-click a block, choose **Add Comment**, and type your note in the comment box.

## Pink boxes

**With your class**

The pink/solid boxes are the ``||basic:on start||`` block and the ``||input:on button A+B pressed||`` block.

* How would we describe what is happening in the two related blocks of code (for the two pink/solid boxes)?

#### ~ tutorialhint

```blocks
let output = ""
let station_name = ""
station_name = "F"
output = "station"
basic.showString(station_name)
input.onButtonPressed(Button.AB, function () {
    output = "station"
    basic.showString(station_name)
})
```

## Blue boxes

**With your class**

The blue/dotted boxes are the ``||input:on button A pressed||`` block and the ``||logic:if output = "A"||`` part of ``||basic:forever||``.

* How would we describe what is happening in the two related blocks of code (for the two blue/dotted boxes)?

#### ~ tutorialhint

```blocks
let output = ""
input.onButtonPressed(Button.A, function () {
    output = "A"
})
basic.forever(function () {
    if (output == "A") {
        basic.showNumber(opensciedModules.flex1.flex())
    }
})
```

## Yellow boxes

**With your class**

The yellow/dashed boxes are the ``||input:on button B pressed||`` block and the ``||logic:if output = "B"||`` part of ``||basic:forever||``.

* How would we describe what is happening in the two related blocks of code (for the two yellow/dashed boxes)?

#### ~ tutorialhint

```blocks
let output = ""
input.onButtonPressed(Button.B, function () {
    output = "B"
})
basic.forever(function () {
    if (output == "B") {
        if (opensciedModules.flex1.isPastThreshold(8, opensciedEnums.OverUnder.Under)) {
            basic.showIcon(IconNames.Happy)
        }
        if (opensciedModules.flex1.isPastThreshold(8, opensciedEnums.OverUnder.Over) && opensciedModules.flex1.isPastThreshold(15, opensciedEnums.OverUnder.Under)) {
            basic.showIcon(IconNames.Asleep)
        }
        if (opensciedModules.flex1.isPastThreshold(15, opensciedEnums.OverUnder.Over)) {
            basic.showIcon(IconNames.Sad)
        }
    }
})
```

## A and B

**With your class**

* What is happening in the code that tells the micro:bit to do something different when B is pushed, compared to A?

## What have we explained?

**With your class**

* What have (and have not) we explained from this Flex Sensor system code?
* Look for the blocks that are not in the pink, blue or yellow boxes. What might they be for?

## Edit the flex sensor code

**With a partner**

Choose an output to change on the Flex Sensor code.

## Plug in the micro:bit

Plug the micro:bit into your computer with the USB cable. If the micro:bit is already in a Breakout Board, make sure the Breakout Board is turned on.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pluganim.webp" alt="Plug micro:bit into USB port on computer" style="display: block; width: 40%; margin:auto;">

## Pair the micro:bit

Click the three dots beside the ``|Download|`` button, then click on _Connect Device_.
Next, follow the steps to pair your micro:bit.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pairmicrobitGIF.webp"  alt="Pairing gif" style="display: block; width: 60%; margin:auto;">

## Download

1. Select ``|Download|`` to download the code to the micro:bit.
2. When the download finishes, the micro:bit shows the station name.

## Try out your changes

1. Insert the micro:bit into the Breakout Board with the flex sensor attached (you may need to wait your turn).
2. Turn on the Breakout Board (the on/off switch is on the side).
3. Flex the sensor to try out your changes.

If the change does not work, debug your code and try again.


```template
input.onButtonPressed(Button.A, function () {
    output = "A"
})
input.onButtonPressed(Button.AB, function () {
    output = "station"
    basic.showString(station_name)
})
input.onButtonPressed(Button.B, function () {
    output = "B"
})
let output = ""
let station_name = ""
station_name = "F"
output = "station"
basic.showString(station_name)
basic.forever(function () {
    // Sends the bend to the computer, to graph with Show data.
    serial.writeValue("data from micro:bit", opensciedModules.flex1.flex())
    if (output == "A") {
        basic.showNumber(opensciedModules.flex1.flex())
    }
    if (output == "B") {
        if (opensciedModules.flex1.isPastThreshold(8, opensciedEnums.OverUnder.Under)) {
            basic.showIcon(IconNames.Happy)
        }
        if (opensciedModules.flex1.isPastThreshold(8, opensciedEnums.OverUnder.Over) && opensciedModules.flex1.isPastThreshold(15, opensciedEnums.OverUnder.Under)) {
            basic.showIcon(IconNames.Asleep)
        }
        if (opensciedModules.flex1.isPastThreshold(15, opensciedEnums.OverUnder.Over)) {
            basic.showIcon(IconNames.Sad)
        }
    }
    basic.pause(100)
})
```

```package
openscied=github:Forward-Education/pxt-openscied#v1.0.2
```
