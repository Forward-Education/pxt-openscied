# 8.1 L11: Digital load cell code

## Code for the digital load cell

**With your class**

This is the code for the digital load cell from Lesson 10.

* Which parts of this code look familiar?

## On start

* What is the first thing that happens when you turn on the digital load cell?

#### ~ tutorialhint

```blocks
opensciedModules.initializeLcd()
opensciedModules.lcd1.printLineString("Hello", 1)
opensciedModules.lcd1.printLineString("World", 2)
basic.pause(5000)
opensciedModules.lcd1.clearScreen()
```

## Buttons and logo

* Then what happens?
* What kinds of stuff does it do when you push different buttons?

#### ~ tutorialhint

```blocks
let Force = 0
input.onButtonPressed(Button.A, function () {
    opensciedModules.lcd1.printLineNumber(Math.round(opensciedModules.weight1.weight() * 1000), 1)
    opensciedModules.lcd1.printLineString("Weight", 2)
})
input.onButtonPressed(Button.B, function () {
    Force = opensciedModules.weight1.weight() * 1000 * 0.00981
    opensciedModules.lcd1.printLineNumber(opensciedModules.round(Force, 2), 1)
    opensciedModules.lcd1.printLineString("Force", 2)
})
input.onButtonPressed(Button.AB, function () {
    opensciedModules.weight1.tare()
    opensciedModules.lcd1.printLineNumber(Math.round(opensciedModules.weight1.weight() * 1000), 1)
    opensciedModules.lcd1.printLineString("Tare", 2)
})
input.onLogoEvent(TouchButtonEvent.LongPressed, function () {
    opensciedModules.weight1.calibrate(1000)
    opensciedModules.lcd1.printLineNumber(Math.round(opensciedModules.weight1.weight() * 1000), 1)
    opensciedModules.lcd1.printLineString("Calibration", 2)
})
```

## Force

Look at the block under ``||input:on button B pressed||``.

* What might "set Force to weight1 g x 1000 x 0.00981" mean?

#### ~ tutorialhint

```blocks
let Force = 0
input.onButtonPressed(Button.B, function () {
    Force = opensciedModules.weight1.weight() * 1000 * 0.00981
    opensciedModules.lcd1.printLineNumber(opensciedModules.round(Force, 2), 1)
    opensciedModules.lcd1.printLineString("Force", 2)
})
```

## Calibration and tare

Look at the blocks under ``||input:on logo long pressed||`` and ``||input:on button A+B pressed||``.

* What might calibration mean?
* What might tare mean?

#### ~ tutorialhint

```blocks
input.onButtonPressed(Button.AB, function () {
    opensciedModules.weight1.tare()
    opensciedModules.lcd1.printLineNumber(Math.round(opensciedModules.weight1.weight() * 1000), 1)
    opensciedModules.lcd1.printLineString("Tare", 2)
})
input.onLogoEvent(TouchButtonEvent.LongPressed, function () {
    opensciedModules.weight1.calibrate(1000)
    opensciedModules.lcd1.printLineNumber(Math.round(opensciedModules.weight1.weight() * 1000), 1)
    opensciedModules.lcd1.printLineString("Calibration", 2)
})
```

```template
input.onButtonPressed(Button.A, function () {
    opensciedModules.lcd1.printLineNumber(Math.round(opensciedModules.weight1.weight() * 1000), 1)
    opensciedModules.lcd1.printLineString("Weight", 2)
})
input.onButtonPressed(Button.AB, function () {
    opensciedModules.weight1.tare()
    opensciedModules.lcd1.printLineNumber(Math.round(opensciedModules.weight1.weight() * 1000), 1)
    opensciedModules.lcd1.printLineString("Tare", 2)
})
input.onButtonPressed(Button.B, function () {
    Force = opensciedModules.weight1.weight() * 1000 * 0.00981
    opensciedModules.lcd1.printLineNumber(opensciedModules.round(Force, 2), 1)
    opensciedModules.lcd1.printLineString("Force", 2)
})
input.onLogoEvent(TouchButtonEvent.LongPressed, function () {
    opensciedModules.weight1.calibrate(1000)
    opensciedModules.lcd1.printLineNumber(Math.round(opensciedModules.weight1.weight() * 1000), 1)
    opensciedModules.lcd1.printLineString("Calibration", 2)
})
let Force = 0
opensciedModules.initializeLcd()
opensciedModules.lcd1.printLineString("Hello", 1)
opensciedModules.lcd1.printLineString("World", 2)
basic.pause(5000)
opensciedModules.lcd1.clearScreen()
```

```package
openscied=github:Forward-Education/pxt-openscied#v1.0.2
```
