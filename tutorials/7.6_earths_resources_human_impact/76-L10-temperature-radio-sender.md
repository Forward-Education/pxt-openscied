# 7.6 L10: Radio demonstration sender (teacher setup)

## Before you start @showdialog

This is the program for the **sender** micro:bit in the Lesson 10 radio demonstration. It has a BME280 sensor and sends the temperature by radio to two receiver micro:bits.

Press **A** to send on radio group 1, or **B** to send on radio group 2. The micro:bit shows and sends the temperature every 5 seconds.

## Buttons

* **A** sets ``outputchoice`` to "A", sets the radio group to 1, clears the screen and deletes the saved data.
* **B** does the same with radio group 2.

Only micro:bits on the same radio group receive what the sender sends.

```blocks
let outputchoice = ""
input.onButtonPressed(Button.A, function () {
    outputchoice = "A"
    radio.setGroup(1)
    basic.clearScreen()
    datalogger.deleteLog()
})
input.onButtonPressed(Button.B, function () {
    outputchoice = "B"
    radio.setGroup(2)
    basic.clearScreen()
    datalogger.deleteLog()
})
```

## Measure and send

Every 5 seconds, while A or B is on, ``||basic:forever||`` reads the temperature, shows it, writes it to the computer, saves it, and sends it with ``||radio:radio send value||`` under the name "temp".

```blocks
let inputcurrenttemp = 0
let outputchoice = ""
basic.forever(function () {
    inputcurrenttemp = opensciedModules.round(opensciedModules.bmeTemperature.readTemperature(opensciedEnums.TemperatureUnit.Celsius), 1)
    if (outputchoice == "A" || outputchoice == "B") {
        basic.showNumber(inputcurrenttemp)
        serial.writeValue("temp data from micro:bit", inputcurrenttemp)
        serial.writeNumbers([inputcurrenttemp])
        datalogger.log(datalogger.createCV("temp", inputcurrenttemp))
        radio.sendValue("temp", inputcurrenttemp)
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

Put the micro:bit in a Breakout Board and connect the BME280 sensor. Then open the receiver tutorial and download that program to the two receiver micro:bits.

```template
// Lesson 10 "Radio Code": the Station 1 temperature code plus radio. A = send on group 1, B = send on group 2.
// Logs and sends the temperature every 5 seconds while A or B is on. Temperature rounded to 1 decimal so it scrolls quickly.
input.onButtonPressed(Button.A, function () {
    outputchoice = "A"
    radio.setGroup(1)
    basic.clearScreen()
    datalogger.deleteLog()
})
input.onButtonPressed(Button.B, function () {
    outputchoice = "B"
    radio.setGroup(2)
    basic.clearScreen()
    datalogger.deleteLog()
})
let inputcurrenttemp = 0
let outputchoice = ""
outputchoice = "station"
basic.showIcon(IconNames.Yes)
basic.forever(function () {
    inputcurrenttemp = opensciedModules.round(opensciedModules.bmeTemperature.readTemperature(opensciedEnums.TemperatureUnit.Celsius), 1)
    if (outputchoice == "A" || outputchoice == "B") {
        basic.showNumber(inputcurrenttemp)
        serial.writeValue("temp data from micro:bit", inputcurrenttemp)
        serial.writeNumbers([inputcurrenttemp])
        datalogger.log(datalogger.createCV("temp", inputcurrenttemp))
        radio.sendValue("temp", inputcurrenttemp)
    }
    basic.pause(5000)
})
```

```package
openscied=github:Forward-Education/pxt-openscied#v1.1.3
datalogger=datalogger
radio=radio
```
