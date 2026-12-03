# 7.6 L9: Carbon dioxide sensor (teacher setup)

## Before you start

This is the program for the **carbon dioxide sensor** micro:bit in the Lesson 9 demonstration. It uses the eCO2 sensor and the BME280 sensor.

Press **A** to see the estimated carbon dioxide (ppm) and **B** to see the relative humidity (%). The micro:bit shows a new reading every 5 seconds, and graphs it on the computer if it is connected. **A+B** stops the readings and shows a check.

**The eCO2 sensor needs about five minutes to warm up** after you download the program or turn on the micro:bit. Leave it in the normal room air during that time.

The class reads this same code in Lesson 10.

## On start and buttons

* On start shows a check. Nothing else appears until you press a button.
* **A** sets ``outputchoice`` to "A" (carbon dioxide), **B** to "B" (humidity) and **A+B** back to "station".

#### ~ tutorialhint

```blocks
let outputchoice = ""
outputchoice = "station"
basic.showIcon(IconNames.Yes)
input.onButtonPressed(Button.A, function () {
    outputchoice = "A"
})
input.onButtonPressed(Button.B, function () {
    outputchoice = "B"
})
input.onButtonPressed(Button.AB, function () {
    outputchoice = "station"
    basic.showIcon(IconNames.Yes)
})
```

## Taking a reading

``||basic:forever||`` reads both sensors every 5 seconds. ``CO2`` is the estimated carbon dioxide in ppm. ``HUMIDITY`` is the relative humidity, as a whole number.

* With "A", ``OUTPUT`` is the carbon dioxide reading. With "B", it is the humidity.
* The reading is written to the computer, so you can graph it with ``|Show data Device|``, and shown on the micro:bit.

The eCO2 sensor does not measure carbon dioxide directly. It measures volatile organic compounds and uses them to estimate carbon dioxide.

#### ~ tutorialhint

```blocks
let OUTPUT = 0
let HUMIDITY = 0
let CO2 = 0
let outputchoice = ""
basic.forever(function () {
    CO2 = opensciedModules.eCO2.eco2()
    HUMIDITY = Math.round(opensciedModules.bmeHumidity.humidity())
    if (outputchoice == "A") {
        OUTPUT = CO2
        serial.writeValue("CO2: ", OUTPUT)
    }
    if (outputchoice == "B") {
        OUTPUT = HUMIDITY
        serial.writeValue("Humidity", OUTPUT)
    }
    if (outputchoice == "A" || outputchoice == "B") {
        basic.showNumber(OUTPUT)
    }
    basic.pause(5000)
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

Put the micro:bit in a Breakout Board, connect the eCO2 sensor and let it warm up for five minutes, as the Lesson 9 Carbonated Ice Setup - Teacher Reference shows. In Lesson 10, download this program to the same micro:bit again before class.

```template
// Lesson 9 teacher demo (and the code the class reads in Lesson 10): eCO2 sensor (estimated CO2, ppm) and
// BME280 relative humidity (%). A = CO2, B = humidity, A+B = check. Shows and streams a reading every 5 seconds.
// Let the eCO2 sensor warm up for 5 minutes before readings.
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

basic.forever(function () {
    CO2 = opensciedModules.eCO2.eco2()
    HUMIDITY = Math.round(opensciedModules.bmeHumidity.humidity())
    if (outputchoice == "A") {
        OUTPUT = CO2
        serial.writeValue("CO2: ", OUTPUT)
    }
    if (outputchoice == "B") {
        OUTPUT = HUMIDITY
        serial.writeValue("Humidity", OUTPUT)
    }
    if (outputchoice == "A" || outputchoice == "B") {
        basic.showNumber(OUTPUT)
    }
    basic.pause(5000)
})
```

```package
openscied=github:Forward-Education/pxt-openscied#v1.0.2
```
