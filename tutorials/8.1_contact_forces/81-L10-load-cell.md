# 8.1 L10: Digital load cell (teacher setup)

## Before you start

This is the program for the **digital load cell** demonstration in Lesson 10. You use it again in Lesson 11, where students read this same program. The micro:bit sits in a Breakout Board with the Digital Load Cell and an LCD Screen.

Students press buttons and read the LCD: **A** shows the mass in grams, **B** shows the force in newtons, and **A+B** zeros the scale (tare). Pressing and holding the **logo** calibrates the scale with the 1 kg (1000 g) mass on it: this is for the teacher only.

The next steps explain each part of the program. The last steps download it to the micro:bit. You do not need to change any code.

## On start

``||basic:on start||`` starts the LCD Screen, shows "Hello" and "World" for 5 seconds, then clears the LCD.

#### ~ tutorialhint

```blocks
opensciedModules.initializeLcd()
opensciedModules.lcd1.printLineString("Hello", 1)
opensciedModules.lcd1.printLineString("World", 2)
basic.pause(5000)
opensciedModules.lcd1.clearScreen()
```

## Button A: mass

**A** reads the load cell and shows the mass on the LCD, rounded to a whole number of grams, with the word "Weight".

In the OpenSciEd extension, the weight block gives kilograms, so the program multiplies by 1000 to get grams.

#### ~ tutorialhint

```blocks
input.onButtonPressed(Button.A, function () {
    opensciedModules.lcd1.printLineNumber(Math.round(opensciedModules.weight1.weight() * 1000), 1)
    opensciedModules.lcd1.printLineString("Weight", 2)
})
```

## Button B: force

**B** works out the force in newtons and shows it on the LCD with the word "Force". Force (N) = mass (kg) x 9.81, so the program multiplies the grams by 0.00981. The force is rounded to 2 decimals so it fits on the LCD.

#### ~ tutorialhint

```blocks
let Force = 0
input.onButtonPressed(Button.B, function () {
    Force = opensciedModules.weight1.weight() * 1000 * 0.00981
    opensciedModules.lcd1.printLineNumber(opensciedModules.round(Force, 2), 1)
    opensciedModules.lcd1.printLineString("Force", 2)
})
```

## Tare and calibrate

* **A+B** zeros the scale (tare) and shows the mass with the word "Tare".
* Pressing and holding the **logo** calibrates the scale with the 1 kg (1000 g) mass on it, and shows the mass with the word "Calibration". A quick tap of the logo does nothing.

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

## Plug in the micro:bit

Plug the micro:bit into your computer with the USB cable. If the micro:bit is already in a Breakout Board, make sure the Breakout Board is turned on.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pluganim.webp" alt="Plug micro:bit into USB port on computer" style="display: block; width: 40%; margin:auto;">

## Pair the micro:bit

Click the three dots beside the ``|Download|`` button, then click on _Connect Device_.
Next, follow the steps to pair your micro:bit.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pairmicrobitGIF.webp"  alt="Pairing gif" style="display: block; width: 60%; margin:auto;">

## Download

1. Select ``|Download|`` to download the code to the micro:bit.
2. When the download finishes, the LCD shows "Hello" and "World" for 5 seconds, then clears.

## Check the calibration

You need a 1 kg (1000 g) mass. The kit does not have one, so use 1 L of water (1000 mL weighs 1000 g; measure it with a graduated cylinder) or a 1 kg mass from your school's mass set.

1. With nothing on the platform, press **A+B**. The LCD shows 0 and "Tare". If you are using water, put the empty container on the platform before you press **A+B**.
2. Place the 1 kg mass on the platform (or pour the 1000 mL of water into the container) and press and hold the **logo**. The LCD shows 1000 and "Calibration".
3. If it does not show 1000, take the mass off and repeat these steps.
4. Press **A**: the LCD shows 1000. Press **B**: the LCD shows 9.81.
5. Take the mass (and any container) off the platform and press **A+B**. The LCD shows 0 and "Tare".

It takes a moment for the load cell to register a change in mass or applied force.

```template
// Digital load cell, used for the Lesson 10 demonstration and read in Lesson 11. OpenSciEd's program with four changes:
// it uses the current version of the OpenSciEd extension (v1.0.2); B rounds the force to 2 decimals when it prints it (the
// LCD block shows ">16 chars" for anything longer than 16 characters); calibration needs a press and hold of the logo
// ("on logo long pressed"), so a quick tap cannot spoil the calibration; and it calibrates with a 1 kg (1000 g) mass
// instead of 50 g, because 50 g is too small to calibrate this load cell accurately.
// On start the LCD shows "Hello World" for 5 seconds. A = mass in grams, B = force in newtons, A+B = tare (zero),
// hold the logo = calibrate with the 1 kg (1000 g) mass on the platform.
// The weight block returns kilograms in the extension (up to v1.0.2), so x 1000 gives grams. Do not change what the block
// returns without changing this program: Lesson 11 discusses the x 1000.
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
