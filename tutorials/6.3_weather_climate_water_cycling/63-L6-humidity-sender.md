# 6.3 L6: Investigation F humidity sensor (teacher setup)

## Before you start

This is the program for the six **humidity sensor micro:bits** in Investigation F. Stations 3, 4 and 5 each have two of them, Sensor 1 and Sensor 2, one in each humidity hood.

All six use this one program. Before each download you set two numbers at the top, the station number and the sensor number, to match the sticky note on that micro:bit.

Each one measures the absolute humidity in its hood and sends it by radio to the station's receiver micro:bit, which is plugged into a computer.

## Set the station and sensor numbers

Find the two blocks at the top of ``||basic:on start||``.

* Set ``stationNumber`` to **3**, **4** or **5**.
* Set ``sensorNumber`` to **1** or **2**.

Use the numbers on the sticky note for the micro:bit you are about to download to. For example, for "Station 4 Sensor 2", set ``stationNumber`` to 4 and ``sensorNumber`` to 2.

#### ~ tutorialhint

```blocks
let stationNumber = 3
let sensorNumber = 1
```

## On start

``||basic:on start||`` runs once, when the micro:bit turns on.

* It sets the radio group to the station number. Micro:bits only hear each other when they are in the same radio group, so each station's sensors talk only to that station's receiver.
* It shows the station number on the display.

#### ~ tutorialhint

```blocks
let stationNumber = 3
radio.setGroup(stationNumber)
basic.showNumber(stationNumber)
```

## Button A

Pressing **A** shows the sensor number, 1 or 2, and then starts sending.

So a correctly set up micro:bit shows its station number first, and its sensor number after **A** is pressed. For "Station 3 Sensor 1" that is 3, then 1.

#### ~ tutorialhint

```blocks
let sensorNumber = 1
let sending = false
input.onButtonPressed(Button.A, function () {
    basic.showNumber(sensorNumber)
    basic.pause(500)
    sending = true
})
```

## Every second

``||loops:every 1000 ms||`` runs once a second. If sending is on, it sends the humidity by radio, with the name "sensor 1" or "sensor 2" so the receiver can tell the two hoods apart.

The ``readAbsoluteHumidity`` function reads the temperature and the relative humidity from the sensor, calculates the absolute humidity in grams of water per cubic meter of air, and rounds it to two decimal places. It is the same calculation used at Station B in Lesson 3.

#### ~ tutorialhint

```blocks
let sensorNumber = 1
let sending = false
function readAbsoluteHumidity () {
    let tempC = opensciedModules.bmeTemperature.temperature()
    return opensciedModules.round(13.247 * (opensciedModules.bmeHumidity.humidity() / (273.15 + tempC)) * 2.7183 ** (17.67 * tempC / (243.5 + tempC)), 2)
}
loops.everyInterval(1000, function () {
    if (sending) {
        radio.sendValue("sensor " + sensorNumber, readAbsoluteHumidity())
    }
})
```

## Forever

``||basic:forever||`` scrolls the latest humidity reading across the display while sending is on.

This runs separately from the sending. However long the number takes to scroll, a reading still goes out every second.

#### ~ tutorialhint

```blocks
let sending = false
function readAbsoluteHumidity () {
    let tempC = opensciedModules.bmeTemperature.temperature()
    return opensciedModules.round(13.247 * (opensciedModules.bmeHumidity.humidity() / (273.15 + tempC)) * 2.7183 ** (17.67 * tempC / (243.5 + tempC)), 2)
}
basic.forever(function () {
    if (sending) {
        basic.showString("" + readAbsoluteHumidity())
    }
})
```

## Button B

Pressing **B** stops the sending and shows the station number again.

If a station's micro:bits are not communicating, press **B** on each one and check that they all show the same station number. If they do not, download again with the right numbers. Press **A** to start sending again.

#### ~ tutorialhint

```blocks
let stationNumber = 3
let sending = false
input.onButtonPressed(Button.B, function () {
    sending = false
    basic.showNumber(stationNumber)
})
```

## Plug in the micro:bit

Plug the micro:bit into your computer with the USB cable. If the micro:bit is already in a Breakout Board, make sure the Breakout Board is turned on.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pluganim.webp" alt="Plug micro:bit into USB port on computer" style="display: block; width: 40%; margin:auto;">

## Pair the micro:bit

Click the three dots beside the ``|Download|`` button, then click on _Connect Device_.
Next, follow the steps to pair your micro:bit.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pairmicrobitGIF.webp"  alt="Pairing gif" style="display: block; width: 60%; margin:auto;">

## Download and label

1. Select ``|Download|`` to download the code to the micro:bit.
2. Check the display. It shows the station number, and after you press **A** it shows the sensor number.
3. Put the matching sticky note on the micro:bit.

Then go back to the "Set the station and sensor numbers" step, change the two numbers for the next sticky note, and download to the next micro:bit. Do this for all six:

* Station 3 Sensor 1
* Station 3 Sensor 2
* Station 4 Sensor 1
* Station 4 Sensor 2
* Station 5 Sensor 1
* Station 5 Sensor 2

```template
let stationNumber = 3
let sensorNumber = 1
let sending = false
function readAbsoluteHumidity () {
    let tempC = opensciedModules.bmeTemperature.temperature()
    return opensciedModules.round(13.247 * (opensciedModules.bmeHumidity.humidity() / (273.15 + tempC)) * 2.7183 ** (17.67 * tempC / (243.5 + tempC)), 2)
}
input.onButtonPressed(Button.A, function () {
    basic.showNumber(sensorNumber)
    basic.pause(500)
    sending = true
})
input.onButtonPressed(Button.B, function () {
    sending = false
    basic.showNumber(stationNumber)
})
radio.setGroup(stationNumber)
basic.showNumber(stationNumber)
loops.everyInterval(1000, function () {
    if (sending) {
        radio.sendValue("sensor " + sensorNumber, readAbsoluteHumidity())
    }
})
basic.forever(function () {
    if (sending) {
        basic.showString("" + readAbsoluteHumidity())
    }
})
```

```package
openscied=github:Forward-Education/pxt-openscied#v1.0.2
radio=radio
```
