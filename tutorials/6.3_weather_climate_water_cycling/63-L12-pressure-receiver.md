# 6.3 L12: Radio receiver (teacher setup)

## Before you start

This is the program for the **receiver micro:bit**. It is the one that stays plugged into your computer.

It listens for the pressure readings sent by the sensor micro:bit and passes them to the computer, so the class can watch a live graph.

The next steps explain each part of the program. The last step downloads it and shows you where to find the graph. You do not need to change any code.

## On start

``||basic:on start||`` runs once, when the micro:bit turns on.

* It stores the radio group number, 12, in a variable, then uses that variable to set the radio group. This must match the number on the sensor micro:bit.
* It shows a **P** on the display.

#### ~ tutorialhint

```blocks
let radiogroupnumber = 0
radiogroupnumber = 12
radio.setGroup(radiogroupnumber)
basic.showLeds(`
    . # # # .
    . # . # .
    . # # # .
    . # . . .
    . # . . .
    `)
```

## When a reading arrives

``||radio:on radio received||`` runs each time a named value arrives by radio.

* It writes the name and the value to the computer over the USB cable straight away. This is what draws the graph.
* It keeps the value in ``latestvalue``, for the display.

It passes on whatever name and value it receives, so it works unchanged if the sensor micro:bit is set to send a different measurement.

#### ~ tutorialhint

```blocks
let received = false
let latestvalue = 0
radio.onReceivedValue(function (name, value) {
    serial.writeValue(name, value)
    latestvalue = value
    received = true
})
```

## Showing the latest reading

``||basic:forever||`` scrolls ``latestvalue`` over and over, once the first reading has arrived.

The sensor sends a reading every second, and scrolling a number like 1013 takes about 4 seconds. Scrolling in its own loop means the graph never waits for the display: it stays live, and the display always shows the newest reading. (OpenSciEd's program scrolled inside ``||radio:on radio received||``, so readings queued up behind the scrolling and the graph fell behind.)

#### ~ tutorialhint

```blocks
let received = false
let latestvalue = 0
basic.forever(function () {
    if (received) {
        basic.showString("" + latestvalue)
    }
})
```

## Button B

Pressing **B** shows the radio group number.

If the two micro:bits do not seem to be communicating, press **B** on each one and check that both show the same number.

#### ~ tutorialhint

```blocks
let radiogroupnumber = 0
input.onButtonPressed(Button.B, function () {
    basic.showString("" + radiogroupnumber)
})
```

## Plug in the micro:bit

Plug the micro:bit into your computer with the USB cable. If the micro:bit is already in a Breakout Board, make sure the Breakout Board is turned on.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pluganim.webp" alt="Plug micro:bit into USB port on computer" style="display: block; width: 40%; margin:auto;">

## Pair the micro:bit

Click the three dots beside the ``|Download|`` button, then click on _Connect Device_.
Next, follow the steps to pair your micro:bit.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pairmicrobitGIF.webp"  alt="Pairing gif" style="display: block; width: 60%; margin:auto;">

## Download and show the graph

1. Select ``|Download|`` to download the code to the micro:bit.
2. Leave this micro:bit plugged in and connected.
3. Turn on the sensor micro:bit. When readings start to arrive, ``|Show data Device|`` appears under the simulator. Select it to see the graph.

For the demonstration in class, open this tutorial again on the computer the receiver is plugged into, so the graph is ready to show.

```template
// Receiver plugged into the computer: graphs every reading in Show data as soon as it arrives, and scrolls the latest
// reading on its display. B = show the radio group.
// OpenSciEd's program with one fix: the scrolling moved out of "on radio received" into its own forever loop. The sensor
// sends a reading every second, and scrolling a number like 1013 takes about 4 seconds, so scrolling inside the radio
// block made the readings queue up and the graph fall further and further behind the syringe.
input.onButtonPressed(Button.B, function () {
    basic.showString("" + radiogroupnumber)
})
radio.onReceivedValue(function (name, value) {
    serial.writeValue(name, value)
    latestvalue = value
    received = true
})
let received = false
let latestvalue = 0
let radiogroupnumber = 0
radiogroupnumber = 12
radio.setGroup(radiogroupnumber)
basic.showLeds(`
    . # # # .
    . # . # .
    . # # # .
    . # . . .
    . # . . .
    `)
basic.forever(function () {
    if (received) {
        basic.showString("" + latestvalue)
    }
})
```

```package
radio=radio
```
