# 6.5 L5: Student data client (teacher setup)

## Before you start

This is the program for the students' micro:bits on day 2 of Lesson 5: one micro:bit for each group, plugged into the group's computer.

It listens to the same buoys as your data hub and writes the same data to the group's computer, so each group can graph it and export the data file for their handout. Students do not press any buttons: the micro:bit follows the hub.

The next steps explain each part of the program. The last steps download it to the micro:bit. You do not need to change any code. Repeat the download for every group's micro:bit.

## On start

``||basic:on start||`` sets the radio group to 1, the same as the hub and the buoys, and shows a **+**. ``Reset`` clears the stored readings and the "finished" flags. ``status`` starts as "-", so nothing is written until the hub sends A or B. (``statusAB`` is not used.)

#### ~ tutorialhint

```blocks
let sensor1value = 0
let sensor0value = 0
let _2ndsensorcomplete = false
let _1stsensorcomplete = false
let status = ""
function Reset () {
    _1stsensorcomplete = false
    _2ndsensorcomplete = false
    sensor0value = 0
    sensor1value = 0
}
radio.setGroup(1)
basic.showString("+")
Reset()
status = "-"
```

## Following the hub

``||radio:on radio received string||`` stores the letter the hub sends in ``status``.

* **A** or **B**: the micro:bit shows the letter and beeps. On day 2 the groups watch for the **B**.
* **X**: it shows a cross and plays a low note.

Each time, it calls ``Reset``.

Storing the letter in ``status`` is one of two changes from OpenSciEd's program. Without it, ``status`` stayed "-" and the micro:bit never wrote any data, so the groups had no graph to read or export.

#### ~ tutorialhint

```blocks
let sensor1value = 0
let sensor0value = 0
let _2ndsensorcomplete = false
let _1stsensorcomplete = false
let status = ""
radio.onReceivedString(function (receivedString) {
    status = receivedString
    if (receivedString == "X") {
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(165, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
        Reset()
    } else if (receivedString == "A") {
        basic.showString("A")
        music.play(music.tonePlayable(659, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
        Reset()
    } else if (receivedString == "B") {
        basic.showString("B")
        music.play(music.tonePlayable(659, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
        Reset()
    }
})
function Reset () {
    _1stsensorcomplete = false
    _2ndsensorcomplete = false
    sensor0value = 0
    sensor1value = 0
}
```

## Writing the data

``||radio:on radio received name value||`` stores each buoy reading as ``sensor0value`` or ``sensor1value``.

* With ``status`` "B", both readings are written together. The group sees one graph with two lines when they select ``|Show data Device|``, and the exported file has the columns ``data.0`` (sensor 0) and ``data.1`` (sensor 1).
* With ``status`` "A", each reading is written on its own graph, with the label "Sensor 0" or "Sensor 1".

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

When both buoys say they have finished, the micro:bit shows a check mark and beeps: 0 sets ``_1stsensorcomplete`` and 1 sets ``_2ndsensorcomplete``. The Water Depth Investigation handout tells groups to wait for this, then watch their graph for two wave crests and pause it.

This is the other change from OpenSciEd's program. It listened for 1 and 2, but the buoys are numbered 0 and 1, so the check mark never appeared.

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
        music.play(music.tonePlayable(659, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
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

Repeat for each group's micro:bit.

```template
// Student data client: one per group, plugged into the group's computer. OpenSciEd's program.
// Listens to the same buoys as the hub and writes the same data to the computer, so each group can graph it.
// FIX 1: it stores the letter the hub sends in status. OpenSciEd's never changed status, so it never wrote data.
// FIX 2: the check listens for buoys 0 and 1. OpenSciEd's listened for 1 and 2, so it never appeared.
radio.onReceivedNumber(function (receivedNumber) {
    if (receivedNumber == 0) {
        _1stsensorcomplete = true
    } else if (receivedNumber == 1) {
        _2ndsensorcomplete = true
    }
    if (_1stsensorcomplete && _2ndsensorcomplete) {
        basic.showIcon(IconNames.Yes)
        music.play(music.tonePlayable(659, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
    }
})
radio.onReceivedString(function (receivedString) {
    status = receivedString
    if (receivedString == "X") {
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(165, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
        Reset()
    } else if (receivedString == "A") {
        basic.showString("A")
        music.play(music.tonePlayable(659, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
        Reset()
    } else if (receivedString == "B") {
        basic.showString("B")
        music.play(music.tonePlayable(659, music.beat(BeatFraction.Eighth)), music.PlaybackMode.UntilDone)
        Reset()
    }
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
function Reset () {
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
Reset()
let statusAB = false
status = "-"
```

```package
radio=radio
```
