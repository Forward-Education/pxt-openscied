# 8.2 L7: Tilt sensor receiver (teacher setup)

## Before you start

This is the program for the **receiver** in the Lesson 7 Stick and Tilt Sensor Investigation. It stays plugged into the station's computer. It receives the angles from the tilt sensor on the stick and sends them to MakeCode's **Show data** graph.

Download it once for each station, with the same radio group as that station's tilt sensor.

The next steps explain each part of the program. The last steps download it to the micro:bit. The only change is the radio group number.

## Set the radio group

Set ``myradiogroup`` to the number of the tilt sensor at this station, so both micro:bits use the same radio group. ``||basic:on start||`` writes "Startup" to Show data, sets the radio group and shows a heart.

#### ~ tutorialhint

```blocks
let goreceived = false
let myradiogroup = 0
serial.writeLine("Startup")
myradiogroup = 1
radio.setGroup(myradiogroup)
goreceived = false
basic.showIcon(IconNames.Heart)
```

## Buttons

* **A** sends "A" to the tilt sensor to start a closed run, writes "Countdown...." to Show data and shows a happy face.
* **B** does the same for an open run: it sends "B" to the tilt sensor, writes "Countdown...." to Show data and shows a happy face. (Fix to OpenSciEd's program, where B only sent "B", so open runs were not marked in Show data.)
* **A+B** shows "R", then the radio group number, then clears the screen.

#### ~ tutorialhint

```blocks
let goreceived = false
let myradiogroup = 0
input.onButtonPressed(Button.A, function () {
    radio.sendString("A")
    serial.writeLine("Countdown....")
    goreceived = false
    basic.showIcon(IconNames.Happy)
})
input.onButtonPressed(Button.B, function () {
    radio.sendString("B")
    // Marks the start of an open run in Show data, as button A does for a closed run.
    serial.writeLine("Countdown....")
    goreceived = false
    basic.showIcon(IconNames.Happy)
})
input.onButtonPressed(Button.AB, function () {
    radio.sendString("A+B")
    showRadioGroup()
})
function showRadioGroup () {
    basic.clearScreen()
    basic.pause(100)
    basic.showString("R")
    basic.pause(1000)
    basic.showNumber(myradiogroup)
    basic.pause(1000)
    basic.clearScreen()
}
```

## Receiving the angles

The starting angle arrives first ("InitDeg") and starts a new line in Show data. Each angle that follows is written with the starting angle: "current angle, starting angle". Students download these as a CSV file for the data table.

#### ~ tutorialhint

```blocks
let initialangle = 0
let currentangle = 0
radio.onReceivedValue(function (name, value) {
    initialangle = value
    serial.writeLine("")
})
radio.onReceivedNumber(function (receivedNumber) {
    currentangle = receivedNumber
    serial.writeNumbers([currentangle, initialangle])
})
```

## Radio messages

The receiver shows the countdown and the "+" from the tilt sensor. When the run ends ("stop"), it shows a check mark.

#### ~ tutorialhint

```blocks
let goreceived = false
let myradiogroup = 0
radio.onReceivedString(function (receivedString) {
    if (receivedString == "A+B") {
        showRadioGroup()
    } else if (receivedString == "ready") {
        basic.showString("+")
    } else if (receivedString == "go") {
        goreceived = true
    } else if (receivedString == "stop") {
        if (goreceived == true) {
            basic.showIcon(IconNames.Yes)
        }
    } else {
        basic.showString(receivedString)
    }
})
function showRadioGroup () {
    basic.clearScreen()
    basic.pause(100)
    basic.showString("R")
    basic.pause(1000)
    basic.showNumber(myradiogroup)
    basic.pause(1000)
    basic.clearScreen()
}
```

## Plug in the micro:bit

Plug the micro:bit into your computer with the USB cable.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pluganim.webp" alt="Plug micro:bit into USB port on computer" style="display: block; width: 40%; margin:auto;">

## Pair the micro:bit

Click the three dots beside the ``|Download|`` button, then click on _Connect Device_.
Next, follow the steps to pair your micro:bit.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pairmicrobitGIF.webp"  alt="Pairing gif" style="display: block; width: 60%; margin:auto;">

## Download

1. Select ``|Download|`` to download the code to the micro:bit.
2. When the download finishes, the micro:bit shows a heart.

Keep this micro:bit plugged in and keep the MakeCode window open. Select **Show data Device** below the simulator to see the graph. Press A+B on the receiver to check its radio group: "R", then the number.

```template
// Receiver plugged into the station computer: OpenSciEd's program (S19413-75113-83422-71386) with one fix: button B also
// shows the happy face and writes "Countdown...." to Show data, as A does.
// Set myradiogroup to the station number (the same number as the stick micro:bit). A = closed run, B = open run,
// A+B = show "R" and the radio group. Streams current angle and starting angle to Show data.

radio.onReceivedNumber(function (receivedNumber) {
    currentangle = receivedNumber
    serial.writeNumbers([currentangle, initialangle])
})
input.onButtonPressed(Button.A, function () {
    radio.sendString("A")
    serial.writeLine("Countdown....")
    goreceived = false
    basic.showIcon(IconNames.Happy)
})
function showRadioGroup () {
    basic.clearScreen()
    basic.pause(100)
    basic.showString("R")
    basic.pause(1000)
    basic.showNumber(myradiogroup)
    basic.pause(1000)
    basic.clearScreen()
}
input.onButtonPressed(Button.AB, function () {
    radio.sendString("A+B")
    showRadioGroup()
})
radio.onReceivedString(function (receivedString) {
    if (receivedString == "A+B") {
        showRadioGroup()
    } else if (receivedString == "ready") {
        basic.showString("+")
    } else if (receivedString == "go") {
        goreceived = true
    } else if (receivedString == "stop") {
        if (goreceived == true) {
            basic.showIcon(IconNames.Yes)
        }
    } else {
        basic.showString(receivedString)
    }
})
input.onButtonPressed(Button.B, function () {
    radio.sendString("B")
    // Marks the start of an open run in Show data, as button A does for a closed run.
    serial.writeLine("Countdown....")
    goreceived = false
    basic.showIcon(IconNames.Happy)
})
radio.onReceivedValue(function (name, value) {
    initialangle = value
    serial.writeLine("")
})
let initialangle = 0
let currentangle = 0
let goreceived = false
let myradiogroup = 0
serial.writeLine("Startup")
myradiogroup = 1
radio.setGroup(myradiogroup)
goreceived = false
basic.showIcon(IconNames.Heart)
```

```package
radio=radio
```
