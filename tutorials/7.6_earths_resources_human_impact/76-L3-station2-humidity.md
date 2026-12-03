# 7.6 L3: Station 2, humidity (teacher setup)

## Before you start

This is the program for the **humidity station** (Station 2) in Lesson 3. You download the same program to all three humidity station micro:bits.

At the station, students press **A** to see a bar graph of the humidity, **B** to see a tone that gets higher and louder as the humidity rises, and **A+B** to show the station number and clear the saved data. While A or B is on, the micro:bit sends a reading to the computer and saves it every second.

The next steps explain each part of the program. The last steps download it to the micro:bit. You do not need to change any code.

## On start

``||basic:on start||`` runs once, when the micro:bit turns on.

* ``station_number`` is set to 2 and shown on the screen, so students can see which station they are at.
* ``outputchoice`` starts as "station". It remembers which button was pressed last.

#### ~ tutorialhint

```blocks
let station_number = 2
basic.showNumber(station_number)
```

## Buttons

* **A** sets ``outputchoice`` to "A" and clears the screen.
* **B** sets ``outputchoice`` to "B" and clears the screen.
* **A+B** sets ``outputchoice`` back to "station", deletes the saved data and shows the station number again.

Pressing A or B does not delete the saved data. Only A+B does.

#### ~ tutorialhint

```blocks
let station_number = 2
let outputchoice = "station"
input.onButtonPressed(Button.A, function () {
    outputchoice = "A"
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    outputchoice = "B"
    basic.clearScreen()
})
input.onButtonPressed(Button.AB, function () {
    outputchoice = "station"
    datalogger.deleteLog()
    basic.showNumber(station_number)
})
```

## Absolute humidity

The BME280 sensor measures relative humidity. ``calcAbsHumidity`` uses the temperature and the relative humidity to work out the **absolute humidity**, in grams of water per cubic metre of air (g/m³), rounded to two decimal places. The unit's investigations use absolute humidity.

#### ~ tutorialhint

```blocks
function calcAbsHumidity () {
    let tempC = opensciedModules.bmeTemperature.temperature()
    return opensciedModules.round(13.247 * (opensciedModules.bmeHumidity.humidity() / (273.15 + tempC)) * 2.7183 ** (17.67 * tempC / (243.5 + tempC)), 2)
}
```

## Showing the humidity

``||basic:forever||`` stores the absolute humidity in ``inputcurrent``.

* If ``outputchoice`` is "A", it plots a bar graph. A full screen is 35 g/m³.
* If ``outputchoice`` is "B", it sets the volume and plays a tone. Both get higher as the humidity rises.

#### ~ tutorialhint

```blocks
let outputchoice = "station"
let inputcurrent = 0
basic.forever(function () {
    inputcurrent = calcAbsHumidity()
    if (outputchoice == "A") {
        led.plotBarGraph(inputcurrent, 35)
    } else if (outputchoice == "B") {
        music.setVolume(inputcurrent * 6)
        music.play(music.tonePlayable(inputcurrent * 20, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    }
    basic.pause(200)
})
function calcAbsHumidity () {
    let tempC = opensciedModules.bmeTemperature.temperature()
    return opensciedModules.round(13.247 * (opensciedModules.bmeHumidity.humidity() / (273.15 + tempC)) * 2.7183 ** (17.67 * tempC / (243.5 + tempC)), 2)
}
```

## Sending and saving the data

``||loops:every 1000 ms||`` runs once a second, on its own timer. While ``outputchoice`` is "A" or "B", it reads the sensor into ``inputcurrent``, writes it to the computer and saves it to the micro:bit's data log, in the file MY_DATA. If the micro:bit is plugged into a computer, you can graph the readings with ``|Show data Device|``.

#### ~ tutorialhint

```blocks
let outputchoice = "station"
let inputcurrent = 0
loops.everyInterval(1000, function () {
    if (outputchoice == "A" || outputchoice == "B") {
        inputcurrent = calcAbsHumidity()
        serial.writeValue("humidity data from micro:bit", inputcurrent)
        serial.writeNumbers([inputcurrent])
        datalogger.log(datalogger.createCV("Absolute humidity (g/m3)", inputcurrent))
    }
})
function calcAbsHumidity () {
    let tempC = opensciedModules.bmeTemperature.temperature()
    return opensciedModules.round(13.247 * (opensciedModules.bmeHumidity.humidity() / (273.15 + tempC)) * 2.7183 ** (17.67 * tempC / (243.5 + tempC)), 2)
}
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
2. When the download finishes, the micro:bit shows the number **2**.

Repeat the download for the other two humidity station micro:bits. Then put each micro:bit in a Breakout Board and connect the BME280 sensor, as the Lesson 3 Investigation Setups - Teacher Reference shows.

```template
// Station 2. A = bar graph of absolute humidity (0-35 g/m3), B = a tone that gets higher and louder with humidity, A+B = show the station number and clear the log.
// While A or B is on, every second a reading is sent to the computer (graph it with Show data) and saved to the micro:bit,
// on its own timer (separate from the display).
let station_number = 2
let outputchoice = "station"
let inputcurrent = 0
function calcAbsHumidity () {
    let tempC = opensciedModules.bmeTemperature.temperature()
    return opensciedModules.round(13.247 * (opensciedModules.bmeHumidity.humidity() / (273.15 + tempC)) * 2.7183 ** (17.67 * tempC / (243.5 + tempC)), 2)
}
input.onButtonPressed(Button.A, function () {
    outputchoice = "A"
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    outputchoice = "B"
    basic.clearScreen()
})
input.onButtonPressed(Button.AB, function () {
    outputchoice = "station"
    datalogger.deleteLog()
    basic.showNumber(station_number)
})
basic.showNumber(station_number)
loops.everyInterval(1000, function () {
    if (outputchoice == "A" || outputchoice == "B") {
        inputcurrent = calcAbsHumidity()
        serial.writeValue("humidity data from micro:bit", inputcurrent)
        serial.writeNumbers([inputcurrent])
        datalogger.log(datalogger.createCV("Absolute humidity (g/m3)", inputcurrent))
    }
})
basic.forever(function () {
    inputcurrent = calcAbsHumidity()
    if (outputchoice == "A") {
        led.plotBarGraph(inputcurrent, 35)
    } else if (outputchoice == "B") {
        music.setVolume(inputcurrent * 6)
        music.play(music.tonePlayable(inputcurrent * 20, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    }
    basic.pause(200)
})
```

```package
openscied=github:Forward-Education/pxt-openscied#v1.0.2
datalogger=datalogger
```
