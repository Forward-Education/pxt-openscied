# 7.6 L10: Radio receiver (teacher setup)

## Before you start

This is the **receiver** program for Lesson 10. You use it twice:

* on the two receiver micro:bits in the radio demonstration, and
* on the students' micro:bits in the Burning Fuels Demonstration, one per pair.

A receiver shows every number it receives by radio. It starts on radio group 1, the group the carbon dioxide sensor uses, so it works as soon as it is turned on.

## On start and buttons

* On start sets the radio group to 1, shows a check, then shows **1**.
* **A** switches to radio group 1 and shows **1**. **B** switches to group 2 and shows **2**, so students can see which group they are on.

#### ~ tutorialhint

```blocks
radio.setGroup(1)
basic.showIcon(IconNames.Yes)
basic.pause(500)
basic.showNumber(1)
input.onButtonPressed(Button.A, function () {
    radio.setGroup(1)
    basic.showNumber(1)
})
input.onButtonPressed(Button.B, function () {
    radio.setGroup(2)
    basic.showNumber(2)
})
```

## Receiving a value

``||radio:on radio received name value||`` runs each time a value arrives. It shows the value and writes it to the computer with its name.

#### ~ tutorialhint

```blocks
radio.onReceivedValue(function (name, value) {
    basic.showNumber(value)
    serial.writeValue(name, value)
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
2. When the download finishes, the micro:bit shows a check, then **1**.

Repeat for each receiver micro:bit, then put each one in a charged Breakout Board.

```template
// Lesson 10 receiver (one per pair). Starts on radio group 1, so it hears the CO2 sensor with no button press.
// A = group 1, B = group 2; the micro:bit shows which group it is on. Shows each value it receives.
input.onButtonPressed(Button.A, function () {
    radio.setGroup(1)
    basic.showNumber(1)
})
input.onButtonPressed(Button.B, function () {
    radio.setGroup(2)
    basic.showNumber(2)
})
radio.onReceivedValue(function (name, value) {
    basic.showNumber(value)
    serial.writeValue(name, value)
})
radio.setGroup(1)
basic.showIcon(IconNames.Yes)
basic.pause(500)
basic.showNumber(1)
```

```package
radio=radio
```
