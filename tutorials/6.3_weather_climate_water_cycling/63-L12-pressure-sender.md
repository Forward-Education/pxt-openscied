# 6.3 L12: Pressure sensor (teacher setup)

## Before you start

This is the program for the **pressure sensor micro:bit**. It is the one that goes inside the airtight container with the breakout board and the BME280 sensor.

It reads the air pressure once a second and sends it by radio to the receiver micro:bit that is plugged into your computer.

The next steps explain each part of the program. The last step downloads it to the micro:bit. You do not need to change any code.

Students make sense of this same program in class, using the student tutorial linked on Lesson 12 slide G.

## On start

``||basic:on start||`` runs once, when the micro:bit turns on.

* It stores the radio group number, 12, in a variable, then uses that variable to set the radio group. Keeping the number in a variable means it only has to be changed in one place.
* Any number from 0 to 255 works. The receiver micro:bit must use the same number, or the two will not hear each other.
* It shows a **P** on the display, for pressure.

#### ~ tutorialhint

```blocks
let radiogroupnumber = 12
radio.setGroup(radiogroupnumber)
basic.showLeds(`
    . # # # .
    . # . # .
    . # # # .
    . # . . .
    . # . . .
    `)
```

## Every second

``||loops:every 1000 ms||`` runs once a second for as long as the micro:bit is on.

* It reads the air pressure from the sensor, rounds it to a whole number and stores it in a variable. The reading is in hPa, which is the same number as millibars, the unit used in the lesson.
* It sends that number by radio with the name "pressure".

The same sensor can also measure humidity and temperature. Swapping the pressure block for one of those would send a different measurement.

#### ~ tutorialhint

```blocks
let sensorinput = 0
loops.everyInterval(1000, function () {
    sensorinput = Math.round(opensciedModules.bmeAirPressure.pressure())
    radio.sendValue("pressure", sensorinput)
})
```

## Forever

``||basic:forever||`` scrolls the latest reading across the display, again and again.

This runs separately from the sending. However long the number takes to scroll, a new reading still goes out every second, so the graph on your computer keeps up during the syringe demonstration.

#### ~ tutorialhint

```blocks
let sensorinput = 0
basic.forever(function () {
    basic.showNumber(sensorinput)
})
```

## Button B

Pressing **B** shows the radio group number.

If the two micro:bits do not seem to be communicating, press **B** on each one and check that both show the same number.

#### ~ tutorialhint

```blocks
let radiogroupnumber = 0
input.onButtonPressed(Button.B, function () {
    basic.showNumber(radiogroupnumber)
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
2. When the download finishes, the micro:bit shows a **P** and then starts scrolling the pressure reading.

Keep this micro:bit separate from the receiver micro:bit so you know which is which. Next, open the radio receiver tutorial and download that program to the second micro:bit.

```template
// Pressure sensor (BME280 sealed in the container with the syringe). Teacher demonstration.
// Shows "P" on start. Sends the air pressure (hPa, whole number) every second on its own timer, so the
// receiver's graph updates smoothly; the display scrolls the latest value. B = show the radio group.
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
