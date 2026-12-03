# 6.5 L5, L7: Wave tank buoy sensor (teacher setup)

## Before you start

This is the program for the four **buoy sensor** micro:bits. Each one sits on a Charge unit on a sensor platform over a wave tank, above a magnetic buoy.

Each micro:bit gets a sensor number: two set to 1 and two set to 0. You set the number in the first step, before each download.

The micro:bit's compass detects the magnet on the buoy, so it can tell how far the buoy has moved up or down. The buoys start and stop when you press the buttons on the data hub.

## Set the sensor number

``sensorid`` is the sensor number. It is the one thing you change in this program.

In ``||basic:on start||``, change the number in ``set sensorid to 0``: two micro:bits set to 1 and two set to 0. Each tank uses one sensor 0 and one sensor 1.

The next block turns the number into text (``idlabel``). The buoy sends its readings under that name.

#### ~ tutorialhint

```blocks
let idlabel = ""
let sensorid = 0
sensorid = 0
idlabel = convertToText(sensorid)
```

## On start

``||basic:on start||`` sets the radio group to 1, the same as the data hub, and calls ``ResetValues``. Then it clears the display after half a second.

``ResetValues`` beeps, shows the sensor number and takes the buoy's starting position (``initdistance``), which counts as calm water. It clears the counters and flags and sets ``senddata`` to true, so the buoy starts sending. It runs again each time the hub sends A or B.

#### ~ tutorialhint

```blocks
let senddata = false
let initdistance = 0
let samplecounter = 0
let mdistance = 0
let mforceiny = 0
let completedtrough = false
let intrough = false
let completedcrest = false
let increst = false
let minposition = 0
let maxposition = 0
let nowposition = 0
let wavecomplete = false
let idlabel = ""
let sensorid = 0
function ResetValues () {
    samplecounter = 0
    nowposition = 0
    minposition = 0
    maxposition = 0
    increst = false
    intrough = false
    completedcrest = false
    completedtrough = false
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    basic.showNumber(sensorid)
    CalculateMagnetPosition()
    initdistance = mdistance
    wavecomplete = false
    senddata = true
    music.stopAllSounds()
}
sensorid = 0
idlabel = convertToText(sensorid)
radio.setGroup(1)
ResetValues()
basic.pause(500)
basic.clearScreen()
function CalculateMagnetPosition () {
    mforceiny = input.magneticForce(Dimension.Y)
    if (mforceiny < 0) {
        mdistance = Math.round(-1000 * Math.sqrt(Math.abs(mforceiny)))
    } else if (mforceiny > 0) {
        mdistance = Math.round(1000 * Math.sqrt(mforceiny))
    } else {
        mdistance = 0
    }
}
```

## Finding the buoy

``CalculateMagnetPosition`` reads the magnetic force along the Y axis (``mforceiny``), straight up and down below the compass. It takes the square root, multiplies by 1000, keeps the sign and stores the result in ``mdistance``.

The force gets weaker with distance, so the square root makes the number change more evenly as the buoy rises and falls.

#### ~ tutorialhint

```blocks
let mdistance = 0
let mforceiny = 0
function CalculateMagnetPosition () {
    mforceiny = input.magneticForce(Dimension.Y)
    if (mforceiny < 0) {
        mdistance = Math.round(-1000 * Math.sqrt(Math.abs(mforceiny)))
    } else if (mforceiny > 0) {
        mdistance = Math.round(1000 * Math.sqrt(mforceiny))
    } else {
        mdistance = 0
    }
}
```

## Instructions from the hub

``||radio:on radio received string||`` stores the letter the hub sends in ``status``.

* **A** or **B**: the micro:bit shows the letter, then calls ``ResetValues`` and starts sending.
* **X**: it shows a cross, plays a low note and clears the display.

#### ~ tutorialhint

```blocks
let senddata = false
let initdistance = 0
let samplecounter = 0
let status = ""
let mdistance = 0
let mforceiny = 0
let completedtrough = false
let intrough = false
let completedcrest = false
let increst = false
let minposition = 0
let maxposition = 0
let nowposition = 0
let wavecomplete = false
let sensorid = 0
radio.onReceivedString(function (receivedString) {
    status = receivedString
    if (status == "A") {
        basic.showString("A")
        ResetValues()
    } else if (status == "B") {
        basic.showString("B")
        ResetValues()
    } else if (status == "X") {
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(165, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
        basic.clearScreen()
    }
})
function ResetValues () {
    samplecounter = 0
    nowposition = 0
    minposition = 0
    maxposition = 0
    increst = false
    intrough = false
    completedcrest = false
    completedtrough = false
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    basic.showNumber(sensorid)
    CalculateMagnetPosition()
    initdistance = mdistance
    wavecomplete = false
    senddata = true
    music.stopAllSounds()
}
function CalculateMagnetPosition () {
    mforceiny = input.magneticForce(Dimension.Y)
    if (mforceiny < 0) {
        mdistance = Math.round(-1000 * Math.sqrt(Math.abs(mforceiny)))
    } else if (mforceiny > 0) {
        mdistance = Math.round(1000 * Math.sqrt(mforceiny))
    } else {
        mdistance = 0
    }
}
```

## Sending the position

``||basic:forever||``, while ``senddata`` is true, works out how far the buoy is from its starting position (``nowposition``) and calls ``checkDataToSend``.

``checkDataToSend`` sends ``nowposition`` by radio, named with ``idlabel``. In B mode, it first calls ``checkForExtremes``, which watches for the first wave crest: the position rises above 800 and comes back down to 0. Once the crest has passed, ``samplecounter`` counts five more readings, then ``EndDataCollection`` plays a tone, shows a check mark, stops sending and sends the sensor number to say it has finished.

Some parts of the program are not used: the trough and the highest and lowest positions that ``checkForExtremes`` records, ``wavecomplete`` and the ``ShowSensor`` function. They do no harm.

#### ~ tutorialhint

```blocks
let senddata = false
let initdistance = 0
let samplecounter = 0
let status = ""
let mdistance = 0
let mforceiny = 0
let completedtrough = false
let intrough = false
let completedcrest = false
let increst = false
let minposition = 0
let maxposition = 0
let nowposition = 0
let wavecomplete = false
let idlabel = ""
let sensorid = 0
basic.forever(function () {
    if (senddata) {
        CalculateMagnetPosition()
        nowposition = mdistance - initdistance
        checkDataToSend()
    }
})
function CalculateMagnetPosition () {
    mforceiny = input.magneticForce(Dimension.Y)
    if (mforceiny < 0) {
        mdistance = Math.round(-1000 * Math.sqrt(Math.abs(mforceiny)))
    } else if (mforceiny > 0) {
        mdistance = Math.round(1000 * Math.sqrt(mforceiny))
    } else {
        mdistance = 0
    }
}
function checkDataToSend () {
    if (status == "B") {
        checkForExtremes()
        if (completedcrest) {
            samplecounter += 1
            EndDataCollection()
        }
    }
    if (senddata) {
        radio.sendValue(idlabel, nowposition)
    }
}
function checkForExtremes () {
    if (!(wavecomplete)) {
        if (nowposition > maxposition) {
            maxposition = nowposition
        }
        if (nowposition < minposition) {
            minposition = nowposition
        }
        if (nowposition > 800) {
            increst = true
        }
        if (increst) {
            if (nowposition <= 0) {
                completedcrest = true
                increst = false
            }
        }
        if (nowposition < -500) {
            intrough = true
        }
        if (intrough) {
            if (nowposition >= 0) {
                completedtrough = true
                intrough = false
            }
        }
    }
}
function EndDataCollection () {
    if (samplecounter >= 5) {
        music.ringTone(659)
        basic.showIcon(IconNames.Yes)
        senddata = false
        radio.sendNumber(sensorid)
    }
    music.stopAllSounds()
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

1. Check that ``sensorid`` is set to the number for this micro:bit.
2. Select ``|Download|`` to download the code to the micro:bit.
3. When the download finishes, the micro:bit beeps and briefly shows its sensor number.

Repeat for all four micro:bits: two set to 1 and two set to 0. Then attach each one to a Charge unit.

```template
// Buoy sensor (micro:bit on a Charge unit above a magnetic buoy). OpenSciEd's program, unchanged.
// Set sensorid to 0 or 1 before each download: two buoys get 0 and two get 1.
function checkForExtremes () {
    if (!(wavecomplete)) {
        if (nowposition > maxposition) {
            maxposition = nowposition
        }
        if (nowposition < minposition) {
            minposition = nowposition
        }
        if (nowposition > 800) {
            increst = true
        }
        if (increst) {
            if (nowposition <= 0) {
                completedcrest = true
                increst = false
            }
        }
        if (nowposition < -500) {
            intrough = true
        }
        if (intrough) {
            if (nowposition >= 0) {
                completedtrough = true
                intrough = false
            }
        }
    }
}
function CalculateMagnetPosition () {
    mforceiny = input.magneticForce(Dimension.Y)
    if (mforceiny < 0) {
        mdistance = Math.round(-1000 * Math.sqrt(Math.abs(mforceiny)))
    } else if (mforceiny > 0) {
        mdistance = Math.round(1000 * Math.sqrt(mforceiny))
    } else {
        mdistance = 0
    }
}
function ShowSensor () {
    music.ringTone(262)
    basic.showNumber(sensorid)
    music.stopAllSounds()
}
radio.onReceivedString(function (receivedString) {
    status = receivedString
    if (status == "A") {
        basic.showString("A")
        ResetValues()
    } else if (status == "B") {
        basic.showString("B")
        ResetValues()
    } else if (status == "X") {
        basic.showIcon(IconNames.No)
        music.play(music.tonePlayable(165, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
        basic.clearScreen()
    }
})
function ResetValues () {
    samplecounter = 0
    nowposition = 0
    minposition = 0
    maxposition = 0
    increst = false
    intrough = false
    completedcrest = false
    completedtrough = false
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    basic.showNumber(sensorid)
    CalculateMagnetPosition()
    initdistance = mdistance
    wavecomplete = false
    senddata = true
    music.stopAllSounds()
}
function EndDataCollection () {
    if (samplecounter >= 5) {
        music.ringTone(659)
        basic.showIcon(IconNames.Yes)
        senddata = false
        radio.sendNumber(sensorid)
    }
    music.stopAllSounds()
}
function checkDataToSend () {
    if (status == "B") {
        checkForExtremes()
        if (completedcrest) {
            samplecounter += 1
            EndDataCollection()
        }
    }
    if (senddata) {
        radio.sendValue(idlabel, nowposition)
    }
}
let senddata = false
let initdistance = 0
let samplecounter = 0
let status = ""
let mdistance = 0
let mforceiny = 0
let completedtrough = false
let intrough = false
let completedcrest = false
let increst = false
let minposition = 0
let maxposition = 0
let nowposition = 0
let wavecomplete = false
let idlabel = ""
let sensorid = 0
sensorid = 0
idlabel = convertToText(sensorid)
radio.setGroup(1)
ResetValues()
basic.pause(500)
basic.clearScreen()
basic.forever(function () {
    if (senddata) {
        CalculateMagnetPosition()
        nowposition = mdistance - initdistance
        checkDataToSend()
    }
})
```

```package
radio=radio
```
