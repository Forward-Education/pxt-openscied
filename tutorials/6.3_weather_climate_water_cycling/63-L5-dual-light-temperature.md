# 6.3 L5: Dual sensor system (teacher setup)

## Before you start @showdialog

This is the program for the **dual sensor system** that each group takes outside in Lesson 5. It uses the light (lux) sensor and the waterproof temperature probe together.

Students press **A** to read the light level, **B** to read the temperature, and **A+B** to go back to the menu. Nothing is saved on the micro:bit. Students read the numbers from the display and record them on their handout.

The next steps explain each part of the program. The last step downloads it to the micro:bit. You do not need to change any code.

## The menu

When the micro:bit turns on, it is in menu mode. ``||basic:forever||`` flashes two symbols in turn, **Li** for light and **°F** for temperature, to show that the system is ready and which two readings it can give.

```blocks
let display = "menu"
function readLight () {
    return opensciedModules.round(opensciedModules.light1.illuminance(), 1)
}
function readTemperatureF () {
    return opensciedModules.round(opensciedModules.temperature1.readTemperature(opensciedEnums.TemperatureUnit.Fahrenheit), 1)
}
input.onButtonPressed(Button.A, function () {
    display = "light"
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    display = "temperature"
    basic.clearScreen()
})
input.onButtonPressed(Button.AB, function () {
    display = "menu"
})
basic.forever(function () {
    if (display == "light") {
        basic.showString("Li:" + readLight())
    } else if (display == "temperature") {
        basic.showString("F:" + readTemperatureF())
    } else {
        basic.showLeds(`
            # . . . #
            # . . . .
            # . . . #
            # . . . #
            # # # . #
            `)
        basic.pause(500)
        basic.showLeds(`
            # . # # #
            . . # . .
            . . # # #
            . . # . .
            . . # . .
            `)
        basic.pause(500)
    }
})
```

## Button A: light

Pressing **A** switches to light mode. The display scrolls "Li:" and the light intensity in lux, again and again, until another button is pressed.

The ``readLight`` function reads the sensor and rounds the reading to one decimal place.

```blocks
let display = "menu"
function readLight () {
    return opensciedModules.round(opensciedModules.light1.illuminance(), 1)
}
input.onButtonPressed(Button.A, function () {
    display = "light"
    basic.clearScreen()
})
```

## Button B: temperature

Pressing **B** switches to temperature mode. The display scrolls "F:" and the temperature in degrees Fahrenheit.

The ``readTemperatureF`` function reads the probe in degrees Fahrenheit (the °F option on the temperature block) and rounds it to one decimal place.

The one decimal place matters. In the Dual Sensor Procedure, students wait until two readings in a row are within 0.2 °F of each other before they record the temperature.

```blocks
let display = "menu"
function readTemperatureF () {
    return opensciedModules.round(opensciedModules.temperature1.readTemperature(opensciedEnums.TemperatureUnit.Fahrenheit), 1)
}
input.onButtonPressed(Button.B, function () {
    display = "temperature"
    basic.clearScreen()
})
```

## Buttons A+B: back to the menu

Pressing **A** and **B** together returns to the menu, and the two symbols flash again.

```blocks
let display = "menu"
input.onButtonPressed(Button.AB, function () {
    display = "menu"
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
2. When the download finishes, the micro:bit flashes the **Li** and **°F** symbols.

Repeat the download for every group's micro:bit. You can disconnect the micro:bits afterward.

```template
// Dual sensor system: light lux sensor + waterproof temperature probe (the Lesson 5 setup).
// Same steps as OpenSciEd's Dual Sensor Procedure: the menu flashes the light and temperature symbols,
// A = scroll light intensity (lux), B = scroll air temperature (F), A+B = back to the menu.
// Values show to 1 decimal so students can check whether two readings are within 0.2 F.
let display = "menu"
function readLight () {
    return opensciedModules.round(opensciedModules.light1.illuminance(), 1)
}
function readTemperatureF () {
    return opensciedModules.round(opensciedModules.temperature1.readTemperature(opensciedEnums.TemperatureUnit.Fahrenheit), 1)
}
input.onButtonPressed(Button.A, function () {
    display = "light"
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    display = "temperature"
    basic.clearScreen()
})
input.onButtonPressed(Button.AB, function () {
    display = "menu"
})
basic.forever(function () {
    if (display == "light") {
        basic.showString("Li:" + readLight())
    } else if (display == "temperature") {
        basic.showString("F:" + readTemperatureF())
    } else {
        basic.showLeds(`
            # . . . #
            # . . . .
            # . . . #
            # . . . #
            # # # . #
            `)
        basic.pause(500)
        basic.showLeds(`
            # . # # #
            . . # . .
            . . # # #
            . . # . .
            . . # . .
            `)
        basic.pause(500)
    }
})
```

```package
openscied=github:Forward-Education/pxt-openscied#v1.1.3
```
