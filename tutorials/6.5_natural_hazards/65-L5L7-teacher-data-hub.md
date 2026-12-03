# 6.5 L5, L7: Wave tank data hub (teacher setup)

## Before you start

This is the program for the **data hub** micro:bit. It stays plugged into the teacher computer that you project.

You use its buttons to start and stop the buoy sensors over the wave tank, and it graphs the data they send. You use it in Lesson 5 (days 1 and 2) and again on day 2 of Lesson 7.

The next steps explain each part of the program. The last steps download it to the micro:bit. You do not need to change any code.

## On start

``||basic:on start||`` runs once, when the micro:bit turns on.

* It sets the radio group to 1. The buoy sensors and the students' micro:bits use the same group.
* It shows a **+**.
* ``ResetComplete`` clears the stored readings (``sensor0value`` and ``sensor1value``) and the "finished" flags (``_1stsensorcomplete`` and ``_2ndsensorcomplete``).
* ``status`` starts as "-". (``statusAB`` is not used.)

#### ~ tutorialhint

```blocks
let sensor1value = 0
let sensor0value = 0
let _2ndsensorcomplete = false
let _1stsensorcomplete = false
let status = ""
function ResetComplete () {
    _1stsensorcomplete = false
    _2ndsensorcomplete = false
    sensor0value = 0
    sensor1value = 0
}
radio.setGroup(1)
basic.showString("+")
ResetComplete()
status = "-"
```

## Buttons A, B and A+B

Each button shows a letter on the hub, sends it by radio to the buoys and to the students' micro:bits, sets ``status`` and calls ``ResetComplete``.

* **A**: the shore investigation. Each buoy's position is graphed on its own.
* **B**: the water depth investigation. Both buoys go on one graph, and the exported file has the columns ``data.0`` (sensor 0) and ``data.1`` (sensor 1). The buoys stop on their own once the first wave crest has passed.
* **A+B**: stop. The hub shows a cross and sends "X", and the buoys stop sending.

#### ~ tutorialhint

```blocks
let sensor1value = 0
let sensor0value = 0
let _2ndsensorcomplete = false
let _1stsensorcomplete = false
let status = ""
input.onButtonPressed(Button.A, function () {
    basic.showString("A")
    radio.sendString("A")
    status = "A"
    ResetComplete()
})
input.onButtonPressed(Button.B, function () {
    basic.showString("B")
    radio.sendString("B")
    status = "B"
    ResetComplete()
})
input.onButtonPressed(Button.AB, function () {
    status = "A+B"
    basic.showIcon(IconNames.No)
    radio.sendString("X")
    ResetComplete()
})
function ResetComplete () {
    _1stsensorcomplete = false
    _2ndsensorcomplete = false
    sensor0value = 0
    sensor1value = 0
}
```

## Receiving buoy data

``||radio:on radio received name value||`` runs each time a buoy sends a reading. The name is the buoy's sensor number, "0" or "1".

* The reading is stored as ``sensor0value`` or ``sensor1value``.
* With ``status`` "A", it is written to the computer with the label "Sensor 0" or "Sensor 1", which gives two separate graphs.
* With ``status`` "B", both stored readings are written together, which gives one graph with two lines.

#### ~ tutorialhint

```blocks
let sensor1value = 0
let sensor0value = 0
let label = ""
let status = ""
radio.onReceivedValue(function (name, value) {
    label = "Sensor " + name
    if (name == "0") {
        sensor0value = value
    } else if (name == "1") {
        sensor1value = value
    }
    if (status == "A") {
        serial.writeValue(label, value)
    } else if (status == "B") {
        serial.writeNumbers([sensor0value, sensor1value])
    }
})
```

## Finished buoys

In B mode, each buoy sends its sensor number once it has finished. ``||radio:on radio received number||`` notes which buoys are done: 0 sets ``_1stsensorcomplete`` and 1 sets ``_2ndsensorcomplete``. When both are true, the hub shows a check mark.

This is the one change from OpenSciEd's program. It listened for 1 and 2, but the buoys are numbered 0 and 1, so the check mark never appeared.

#### ~ tutorialhint

```blocks
let _2ndsensorcomplete = false
let _1stsensorcomplete = false
radio.onReceivedNumber(function (receivedNumber) {
    if (receivedNumber == 0) {
        _1stsensorcomplete = true
    } else if (receivedNumber == 1) {
        _2ndsensorcomplete = true
    }
    if (_1stsensorcomplete && _2ndsensorcomplete) {
        basic.showIcon(IconNames.Yes)
    }
})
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
2. When the download finishes, the micro:bit shows a **+**.

Keep this micro:bit connected to this computer with the USB cable. Next, open the buoy sensor tutorial and download that program to the four buoy micro:bits.

```template
// Teacher data hub for the wave tanks (radio group 1), plugged into the teacher computer. OpenSciEd's program.
// A = shore investigation (each buoy graphed on its own), B = water depth investigation (both buoys in one
// graph), A+B = stop the buoys. Shows a check when both buoys (sensorid 0 and 1) say they have finished.
// FIX: the check listens for buoys 0 and 1. OpenSciEd's listened for 1 and 2, so it never appeared.
radio.onReceivedNumber(function (receivedNumber) {
    if (receivedNumber == 0) {
        _1stsensorcomplete = true
    } else if (receivedNumber == 1) {
        _2ndsensorcomplete = true
    }
    if (_1stsensorcomplete && _2ndsensorcomplete) {
        basic.showIcon(IconNames.Yes)
    }
})
input.onButtonPressed(Button.A, function () {
    basic.showString("A")
    radio.sendString("A")
    status = "A"
    ResetComplete()
})
input.onButtonPressed(Button.AB, function () {
    status = "A+B"
    basic.showIcon(IconNames.No)
    radio.sendString("X")
    ResetComplete()
})
input.onButtonPressed(Button.B, function () {
    basic.showString("B")
    radio.sendString("B")
    status = "B"
    ResetComplete()
})
radio.onReceivedValue(function (name, value) {
    label = "Sensor " + name
    if (name == "0") {
        sensor0value = value
    } else if (name == "1") {
        sensor1value = value
    }
    if (status == "A") {
        serial.writeValue(label, value)
    } else if (status == "B") {
        serial.writeNumbers([sensor0value, sensor1value])
    }
})
function ResetComplete () {
    _1stsensorcomplete = false
    _2ndsensorcomplete = false
    sensor0value = 0
    sensor1value = 0
}
let sensor1value = 0
let sensor0value = 0
let label = ""
let _2ndsensorcomplete = false
let _1stsensorcomplete = false
let status = ""
radio.setGroup(1)
basic.showString("+")
ResetComplete()
let statusAB = false
status = "-"
```

```package
radio=radio
```
