# 7.6 L10: Carbon dioxide sensor with radio (teacher setup)

## Before you start @showdialog

This is the **carbon dioxide sensor code with radio added**, for the sensor micro:bit in the Lesson 10 Burning Fuels Demonstration. It is the Lesson 9 code plus two kinds of radio block.

At the end of day 2, the class decides where the radio blocks go. Download the class's version if it works, or this one. Each receiver then shows the readings.

**The eCO2 sensor needs about five minutes to warm up** after you download the program.

## What the class adds

* ``||radio:radio set group 1||`` in on start, so the sensor sends on group 1. The receivers start on group 1.
* ``||radio:radio send value||`` after each reading, so the carbon dioxide or humidity reading is sent as well as shown.

The receivers need no changes.

```blocks
let OUTPUT = 0
let HUMIDITY = 0
let CO2 = 0
let outputchoice = ""
outputchoice = "station"
basic.showIcon(IconNames.Yes)
radio.setGroup(1)
basic.forever(function () {
    CO2 = opensciedModules.eCO2.eco2()
    HUMIDITY = Math.round(opensciedModules.bmeHumidity.humidity())
    if (outputchoice == "A") {
        OUTPUT = CO2
        serial.writeValue("CO2: ", OUTPUT)
        radio.sendValue("CO2:", OUTPUT)
    }
    if (outputchoice == "B") {
        OUTPUT = HUMIDITY
        serial.writeValue("Humidity", OUTPUT)
        radio.sendValue("Humidity", OUTPUT)
    }
    if (outputchoice == "A" || outputchoice == "B") {
        basic.showNumber(OUTPUT)
    }
    basic.pause(5000)
})
```

## Plug in the micro:bit @showdialog

Plug the micro:bit into your computer with the USB cable. If the micro:bit is already in a Breakout Board, make sure the Breakout Board is turned on.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pluganim.webp" alt="Plug micro:bit into USB port on computer" style="display: block; width: 40%; margin:auto;">

## Pair the micro:bit @showdialog

Click the three dots beside the ``|Download|`` button, then click on _Connect Device_.
Next, follow the steps to pair your micro:bit.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pairmicrobitGIF.webp"  alt="Pairing gif" style="display: block; width: 60%; margin:auto;">

## Download

1. Select ``|Download|`` to download the code to the micro:bit.
2. When the download finishes, the micro:bit shows a check.

Put the micro:bit back in its Breakout Board with the eCO2 and BME280 sensors and let it warm up for five minutes before the demonstration.

```template
// Lesson 10 end state (OpenSciEd's own example, used on the sensor in the burning fuels demo): the Lesson 9 CO2 code
// plus "radio set group 1" in on start and "radio send value" after each reading. Receivers listen on group 1 (press A).
// Same blocks as OpenSciEd's, with two small display fixes: humidity as a whole number, and no scrolling 0 before A or B.
input.onButtonPressed(Button.A, function () {
    outputchoice = "A"
})
input.onButtonPressed(Button.AB, function () {
    outputchoice = "station"
    basic.showIcon(IconNames.Yes)
})
input.onButtonPressed(Button.B, function () {
    outputchoice = "B"
})
let OUTPUT = 0
let HUMIDITY = 0
let CO2 = 0
let outputchoice = ""
outputchoice = "station"
basic.showIcon(IconNames.Yes)
radio.setGroup(1)
basic.forever(function () {
    CO2 = opensciedModules.eCO2.eco2()
    HUMIDITY = Math.round(opensciedModules.bmeHumidity.humidity())
    if (outputchoice == "A") {
        OUTPUT = CO2
        serial.writeValue("CO2: ", OUTPUT)
        radio.sendValue("CO2:", OUTPUT)
    }
    if (outputchoice == "B") {
        OUTPUT = HUMIDITY
        serial.writeValue("Humidity", OUTPUT)
        radio.sendValue("Humidity", OUTPUT)
    }
    if (outputchoice == "A" || outputchoice == "B") {
        basic.showNumber(OUTPUT)
    }
    basic.pause(5000)
})
```

```package
openscied=github:Forward-Education/pxt-openscied#v1.0.2
radio=radio
```
