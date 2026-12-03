# 6.3 L12: Make sense of the pressure sensor code

## How does it work?

**Turn and Talk**

This is the code that the micro:bit uses with the digital pressure sensor.

* How do you think it works?

## Each part

**With your class**

What does each part, or block, do?

## Dropsondes

**With your class**

How could this computer program help a dropsonde collect the data it needs?

## Optional: show the change in pressure

The pressure reading is a big number, close to 1000. A small push on the syringe only changes it a little, and that is hard to spot.

With your class, change the program so it shows how much the pressure has **changed** since the start. A push on the syringe will then show up as a small number that is easy to read.

## Optional: remember the starting pressure

Make a variable called ``startPressure``.

* At the end of ``||basic:on start||``, set ``startPressure`` to the rounded pressure reading.
* Add ``||input:on button A pressed||``. Inside it, set ``startPressure`` to the rounded pressure reading again and show a tick.

Pressing **A** now sets a new starting point.

#### ~ tutorialhint

```blocks
let startPressure = 0
input.onButtonPressed(Button.A, function () {
    startPressure = Math.round(opensciedModules.bmeAirPressure.pressure())
    basic.showIcon(IconNames.Yes)
})
startPressure = Math.round(opensciedModules.bmeAirPressure.pressure())
```

## Optional: work out and send the change

Make a variable called ``change``.

* In ``||loops:every 1000 ms||``, after the pressure is read, set ``change`` to the reading minus ``startPressure``.
* Add a second ``||radio:radio send value||`` block that sends ``change`` with the name "change".
* In ``||basic:forever||``, show ``change`` instead of the reading.

#### ~ tutorialhint

```blocks
let sensorinput = 0
let radiogroupnumber = 12
let startPressure = 0
let change = 0
input.onButtonPressed(Button.A, function () {
    startPressure = Math.round(opensciedModules.bmeAirPressure.pressure())
    basic.showIcon(IconNames.Yes)
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(radiogroupnumber)
})
radio.setGroup(radiogroupnumber)
basic.showLeds(`
    . # # # .
    . # . # .
    . # # # .
    . # . . .
    . # . . .
    `)
startPressure = Math.round(opensciedModules.bmeAirPressure.pressure())
loops.everyInterval(1000, function () {
    sensorinput = Math.round(opensciedModules.bmeAirPressure.pressure())
    change = sensorinput - startPressure
    radio.sendValue("pressure", sensorinput)
    radio.sendValue("change", change)
})
basic.forever(function () {
    basic.showNumber(change)
})
```

## Optional: download and test

1. Connect the sensor micro:bit to the computer and select ``|Download|``.
2. Put the micro:bit back in the container. Press **A** to set the starting pressure, then seal the lid.
3. Push and pull the syringe. The sensor micro:bit and the receiver both show the change, and the graph on the computer now has two lines, one for "pressure" and one for "change".

```template
let sensorinput = 0
let radiogroupnumber = 12
input.onButtonPressed(Button.B, function () {
    basic.showNumber(radiogroupnumber)
})
radio.setGroup(radiogroupnumber)
basic.showLeds(`
    . # # # .
    . # . # .
    . # # # .
    . # . . .
    . # . . .
    `)
loops.everyInterval(1000, function () {
    sensorinput = Math.round(opensciedModules.bmeAirPressure.pressure())
    radio.sendValue("pressure", sensorinput)
})
basic.forever(function () {
    basic.showNumber(sensorinput)
})
```

```package
openscied=github:Forward-Education/pxt-openscied#v1.0.2
radio=radio
```
