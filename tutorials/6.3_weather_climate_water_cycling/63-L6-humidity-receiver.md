# 6.3 L6: Investigation F receiver (teacher setup)

## Before you start

This is the program for the three **receiver micro:bits** in Investigation F, one each for Stations 3, 4 and 5. Each receiver stays plugged into its own computer.

All three use this one program. Before each download you set the station number at the top to match the sticky note on that micro:bit.

The receiver listens for the humidity readings from its station's two sensor micro:bits and passes them to the computer, so students see two live graphs, one for each humidity hood.

## Set the station number

Find the block at the top of ``||basic:on start||`` and set ``stationNumber`` to **3**, **4** or **5**, to match the sticky note for the micro:bit you are about to download to.

#### ~ tutorialhint

```blocks
let stationNumber = 3
```

## On start

``||basic:on start||`` runs once, when the micro:bit turns on.

* It sets the radio group to the station number, so this receiver only hears the two sensor micro:bits from its own station.
* It shows the station number on the display.

#### ~ tutorialhint

```blocks
let stationNumber = 3
radio.setGroup(stationNumber)
basic.showNumber(stationNumber)
```

## Button A

Pressing **A** shows a **+** and starts the receiving.

So a correctly set up receiver shows its station number first, and a + after **A** is pressed.

#### ~ tutorialhint

```blocks
let receiving = false
input.onButtonPressed(Button.A, function () {
    receiving = true
    basic.showLeds(`
        . . # . .
        . . # . .
        # # # # #
        . . # . .
        . . # . .
        `)
})
```

## When a reading arrives

``||radio:on radio received||`` runs each time a named value arrives by radio.

If receiving is on, it writes the value to the computer over the USB cable, as "Sensor-1-Humidity" or "Sensor-2-Humidity". Those are the names of the two graphs students see, and the names used in the Station F Directions.

Each value is written only when that sensor sends it, so the graphs show only real readings.

#### ~ tutorialhint

```blocks
let receiving = false
radio.onReceivedValue(function (name, value) {
    if (receiving) {
        if (name == "sensor 1") {
            serial.writeValue("Sensor-1-Humidity", value)
        } else if (name == "sensor 2") {
            serial.writeValue("Sensor-2-Humidity", value)
        }
    }
})
```

## Button B

Pressing **B** stops the receiving and shows the station number again.

If a station's micro:bits are not communicating, press **B** on each one and check that they all show the same station number. Press **A** to start receiving again.

#### ~ tutorialhint

```blocks
let stationNumber = 3
let receiving = false
input.onButtonPressed(Button.B, function () {
    receiving = false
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

## Download and show the graphs

1. Select ``|Download|`` to download the code to the micro:bit.
2. Check the display. It shows the station number, and after you press **A** it shows a +.
3. Put the matching sticky note on the micro:bit.

Then go back to the "Set the station number" step, change the number, and download to the next receiver. Do this for Stations 3, 4 and 5.

Before the investigation, connect each receiver to a separate computer and open this tutorial on it. When readings start to arrive, ``|Show data Device|`` appears under the simulator. Select it to see the graphs.

```template
let stationNumber = 3
let receiving = false
input.onButtonPressed(Button.A, function () {
    receiving = true
    basic.showLeds(`
        . . # . .
        . . # . .
        # # # # #
        . . # . .
        . . # . .
        `)
})
input.onButtonPressed(Button.B, function () {
    receiving = false
    basic.showNumber(stationNumber)
})
radio.onReceivedValue(function (name, value) {
    if (receiving) {
        if (name == "sensor 1") {
            serial.writeValue("Sensor-1-Humidity", value)
        } else if (name == "sensor 2") {
            serial.writeValue("Sensor-2-Humidity", value)
        }
    }
})
radio.setGroup(stationNumber)
basic.showNumber(stationNumber)
```

```package
radio=radio
```
