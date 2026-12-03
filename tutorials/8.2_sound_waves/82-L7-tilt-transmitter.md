# 8.2 L7: Tilt sensor transmitter (teacher setup)

## Before you start

This is the program for the **tilt sensor** at the top of each stick in the Lesson 7 Stick and Tilt Sensor Investigation. The micro:bit is on a CHARGE pack, display facing down. It measures the angle of the stick and sends it by radio to a second micro:bit (the receiver) plugged into a computer.

Each station uses its own radio group, so you download this program once for each station and change one number each time.

The next steps explain each part of the program. The last steps download it to the micro:bit. The only change is the radio group number.

## Set the radio group

``myradiogroup`` is the station's radio group. Keep **1** for the first station. For each additional station, change it to one higher (2, 3, ...). The receiver at the same station must use the same number.

``||basic:on start||`` sets the radio group and shows a heart.

#### ~ tutorialhint

```blocks
let myradiogroup = 0
myradiogroup = 1
radio.setGroup(myradiogroup)
basic.showIcon(IconNames.Heart)
```

## Buttons

* **A** starts a **closed** run: angles are sent from the first full vibration of the stick.
* **B** starts an **open** run: angles are sent from the start of the run.
* **A+B** shows "T", then the radio group, then a heart. Use it to check each station.

#### ~ tutorialhint

```blocks
let recentangleavg = 0
let sum3angles = 0
let currentroll = 0
let maxstoptime = 0
let currenttime = 0
let minangle = 0
let maxangle = 0
let startangle = 0
let currentangle = 0
let _1pastangle = 0
let _2pastangle = 0
let open = false
let totaltimeintervals = 0
let numberofcycles = 0
let delaycounter = 0
let go = false
let myradiogroup = 0
input.onButtonPressed(Button.A, function () {
    open = false
    StartingSettings()
})
input.onButtonPressed(Button.B, function () {
    open = true
    StartingSettings()
})
input.onButtonPressed(Button.AB, function () {
    radio.sendString("A+B")
    ShowRadioGroup()
})
function StartingSettings () {
    go = false
    basic.showIcon(IconNames.Happy)
    basic.pause(1000)
    delaycounter = 3
    numberofcycles = 0
    totaltimeintervals = 0
    RecordInitialAngle()
    Countdown()
}
function ShowRadioGroup () {
    basic.showString("T")
    basic.pause(1000)
    basic.showNumber(myradiogroup)
    basic.pause(1000)
    basic.showIcon(IconNames.Heart)
    go = false
}
function RecordInitialAngle () {
    CalculateTiltAngle()
    startangle = currentangle
    _1pastangle = currentangle
    _2pastangle = currentangle
    // Starts the smallest and largest angles at the starting angle, so the vibration check waits for the stick to move.
    minangle = currentangle
    maxangle = currentangle
    radio.sendValue("InitDeg", startangle)
}
function Countdown () {
    while (delaycounter > 0) {
        radio.sendString(convertToText(delaycounter))
        basic.showNumber(delaycounter)
        basic.pause(1000)
        delaycounter = delaycounter - 1
    }
    radio.sendString("+")
    basic.showString("+")
    basic.pause(500)
    maxstoptime = currenttime + 10
    radio.sendString("go")
    go = true
}
function CalculateTiltAngle () {
    currentroll = input.rotation(Rotation.Roll)
    // shifts the default orientation of the micro:bit (facedown) to register as 90 degrees.
    if (currentroll >= 0) {
        currentangle = currentroll - 90
    } else if (currentroll < 0) {
        currentangle = currentroll + 270
    }
    if (currentangle < minangle) {
        minangle = currentangle
    } else if (currentangle > maxangle) {
        maxangle = currentangle
    }
    sum3angles = currentangle + (_1pastangle + _2pastangle)
    // Calculates the average of the current angle and the last two angles to the tenths place.
    recentangleavg = Math.round(sum3angles * 10 / 3) / 10
}
```

## Radio: messages from the receiver

The receiver's A, B and A+B buttons send "A", "B" or "A+B" by radio, and the tilt sensor does the same as when its own buttons are pressed. Students can start a run from the computer.

#### ~ tutorialhint

```blocks
let recentangleavg = 0
let sum3angles = 0
let currentroll = 0
let maxstoptime = 0
let currenttime = 0
let minangle = 0
let maxangle = 0
let startangle = 0
let currentangle = 0
let _1pastangle = 0
let _2pastangle = 0
let open = false
let totaltimeintervals = 0
let numberofcycles = 0
let delaycounter = 0
let go = false
let myradiogroup = 0
radio.onReceivedString(function (receivedString) {
    if (receivedString == "A") {
        open = false
        StartingSettings()
    } else if (receivedString == "B") {
        open = true
        StartingSettings()
    } else if (receivedString == "A+B") {
        ShowRadioGroup()
    }
})
function StartingSettings () {
    go = false
    basic.showIcon(IconNames.Happy)
    basic.pause(1000)
    delaycounter = 3
    numberofcycles = 0
    totaltimeintervals = 0
    RecordInitialAngle()
    Countdown()
}
function ShowRadioGroup () {
    basic.showString("T")
    basic.pause(1000)
    basic.showNumber(myradiogroup)
    basic.pause(1000)
    basic.showIcon(IconNames.Heart)
    go = false
}
function RecordInitialAngle () {
    CalculateTiltAngle()
    startangle = currentangle
    _1pastangle = currentangle
    _2pastangle = currentangle
    // Starts the smallest and largest angles at the starting angle, so the vibration check waits for the stick to move.
    minangle = currentangle
    maxangle = currentangle
    radio.sendValue("InitDeg", startangle)
}
function Countdown () {
    while (delaycounter > 0) {
        radio.sendString(convertToText(delaycounter))
        basic.showNumber(delaycounter)
        basic.pause(1000)
        delaycounter = delaycounter - 1
    }
    radio.sendString("+")
    basic.showString("+")
    basic.pause(500)
    maxstoptime = currenttime + 10
    radio.sendString("go")
    go = true
}
function CalculateTiltAngle () {
    currentroll = input.rotation(Rotation.Roll)
    // shifts the default orientation of the micro:bit (facedown) to register as 90 degrees.
    if (currentroll >= 0) {
        currentangle = currentroll - 90
    } else if (currentroll < 0) {
        currentangle = currentroll + 270
    }
    if (currentangle < minangle) {
        minangle = currentangle
    } else if (currentangle > maxangle) {
        maxangle = currentangle
    }
    sum3angles = currentangle + (_1pastangle + _2pastangle)
    // Calculates the average of the current angle and the last two angles to the tenths place.
    recentangleavg = Math.round(sum3angles * 10 / 3) / 10
}
```

## Starting a run

``StartingSettings`` shows a happy face, resets the counts and records the starting angle (``RecordInitialAngle`` also starts the smallest and largest angles there, and sends the starting angle to the receiver as "InitDeg"). Then ``Countdown`` shows 3, 2, 1 on both micro:bits, then "+". Students release the stick at 1. Half a second after the "+", the run starts.

#### ~ tutorialhint

```blocks
let recentangleavg = 0
let sum3angles = 0
let currentroll = 0
let maxstoptime = 0
let currenttime = 0
let minangle = 0
let maxangle = 0
let startangle = 0
let currentangle = 0
let _1pastangle = 0
let _2pastangle = 0
let totaltimeintervals = 0
let numberofcycles = 0
let delaycounter = 0
let go = false
function StartingSettings () {
    go = false
    basic.showIcon(IconNames.Happy)
    basic.pause(1000)
    delaycounter = 3
    numberofcycles = 0
    totaltimeintervals = 0
    RecordInitialAngle()
    Countdown()
}
function Countdown () {
    while (delaycounter > 0) {
        radio.sendString(convertToText(delaycounter))
        basic.showNumber(delaycounter)
        basic.pause(1000)
        delaycounter = delaycounter - 1
    }
    radio.sendString("+")
    basic.showString("+")
    basic.pause(500)
    maxstoptime = currenttime + 10
    radio.sendString("go")
    go = true
}
function RecordInitialAngle () {
    CalculateTiltAngle()
    startangle = currentangle
    _1pastangle = currentangle
    _2pastangle = currentangle
    // Starts the smallest and largest angles at the starting angle, so the vibration check waits for the stick to move.
    minangle = currentangle
    maxangle = currentangle
    radio.sendValue("InitDeg", startangle)
}
function CalculateTiltAngle () {
    currentroll = input.rotation(Rotation.Roll)
    // shifts the default orientation of the micro:bit (facedown) to register as 90 degrees.
    if (currentroll >= 0) {
        currentangle = currentroll - 90
    } else if (currentroll < 0) {
        currentangle = currentroll + 270
    }
    if (currentangle < minangle) {
        minangle = currentangle
    } else if (currentangle > maxangle) {
        maxangle = currentangle
    }
    sum3angles = currentangle + (_1pastangle + _2pastangle)
    // Calculates the average of the current angle and the last two angles to the tenths place.
    recentangleavg = Math.round(sum3angles * 10 / 3) / 10
}
```

## Measuring the angle

``CalculateTiltAngle`` reads the roll and shifts it so the micro:bit lying face down reads 90 degrees. It keeps the smallest and largest angles, and averages the current angle with the last 2 angles (``UpdatePastAngles`` keeps those). The average, to the tenths place, is what is sent to the receiver.

#### ~ tutorialhint

```blocks
let recentangleavg = 0
let sum3angles = 0
let currentroll = 0
let minangle = 0
let maxangle = 0
let currentangle = 0
let _1pastangle = 0
let _2pastangle = 0
function CalculateTiltAngle () {
    currentroll = input.rotation(Rotation.Roll)
    // shifts the default orientation of the micro:bit (facedown) to register as 90 degrees.
    if (currentroll >= 0) {
        currentangle = currentroll - 90
    } else if (currentroll < 0) {
        currentangle = currentroll + 270
    }
    if (currentangle < minangle) {
        minangle = currentangle
    } else if (currentangle > maxangle) {
        maxangle = currentangle
    }
    sum3angles = currentangle + (_1pastangle + _2pastangle)
    // Calculates the average of the current angle and the last two angles to the tenths place.
    recentangleavg = Math.round(sum3angles * 10 / 3) / 10
}
function UpdatePastAngles () {
    _2pastangle = _1pastangle
    _1pastangle = currentangle
}
```

## Counting vibrations

``CycleChecker`` counts a cycle each time the stick moves up through its starting angle. The first crossing starts the clock, and the run ends 10 seconds after it. At each later crossing, ``TimeIntervalTracker`` adds the time since the last crossing to ``totaltimeintervals``.

The outer **if** (largest angle minus smallest angle more than 2) waits until the stick has moved more than 2 degrees.

**Fix to OpenSciEd's program:** ``RecordInitialAngle`` sets ``minangle`` and ``maxangle`` to the starting angle at the start of each run. In OpenSciEd's program they started at 0 and were never reset, so this check was already true at the first reading.

#### ~ tutorialhint

```blocks
let interval = 0
let maxstoptime = 0
let starttime = 0
let currenttime = 0
let lastcycletime = 0
let minangle = 0
let maxangle = 0
let startangle = 0
let currentangle = 0
let _1pastangle = 0
let totaltimeintervals = 0
let numberofcycles = 0
function CycleChecker () {
    // looks for enough vibration that the angle has changed by at least 3 degrees before it determines that the stick was deformed enough to count as vibrations having started
    if (Math.abs(maxangle - minangle) > 2) {
        if (currentangle >= startangle && _1pastangle < startangle) {
            if (numberofcycles == 0) {
                lastcycletime = currenttime
                starttime = currenttime
                maxstoptime = starttime + 10
            } else if (numberofcycles >= 1) {
                TimeIntervalTracker()
            }
            numberofcycles = numberofcycles + 1
        }
    }
}
function TimeIntervalTracker () {
    interval = currenttime - lastcycletime
    totaltimeintervals = totaltimeintervals + interval
    lastcycletime = currenttime
}
```

## Forever: the run

During a run, ``||basic:forever||`` measures the angle, checks for a cycle and sends the angle to the receiver. In a closed run, angles are sent only after the first crossing. After 10 seconds, it sends "stop" and shows the frequency. The frequency keeps scrolling until the next run or A+B.

#### ~ tutorialhint

```blocks
let interval = 0
let recentangleavg = 0
let sum3angles = 0
let currentroll = 0
let maxstoptime = 0
let starttime = 0
let currenttime = 0
let lastcycletime = 0
let minangle = 0
let maxangle = 0
let startangle = 0
let currentangle = 0
let _1pastangle = 0
let _2pastangle = 0
let open = false
let frequency = 0
let totaltimeintervals = 0
let numberofcycles = 0
let go = false
basic.forever(function () {
    currenttime = input.runningTime() / 1000
    if (go == true) {
        if (currenttime <= maxstoptime) {
            CalculateTiltAngle()
            CycleChecker()
            UpdatePastAngles()
            if (numberofcycles > 0 || open == true) {
                radio.sendNumber(recentangleavg)
            }
        } else if (currenttime > maxstoptime) {
            radio.sendString("stop")
            DisplayFrequency()
        }
    }
})
function DisplayFrequency () {
    basic.clearScreen()
    // If no vibrations were detected, totaltimeintervals will be 0, in which case this displays a question mark, rather than produce a divide by zero math error.  If totaltimeintervals is not zero then some vibrations were detected, and a frequency calculation can be displayed.
    if (totaltimeintervals == 0) {
        basic.showString("?")
    } else {
        // N crossings of the starting angle make N - 1 full cycles, so subtract 1 (counting spaces between peaks, as on the graph).
        frequency = (numberofcycles - 1) / totaltimeintervals
        // Rounds the frequency to hundredths for the display.
        basic.showNumber(Math.round(frequency * 100) / 100)
    }
}
function UpdatePastAngles () {
    _2pastangle = _1pastangle
    _1pastangle = currentangle
}
function CycleChecker () {
    // looks for enough vibration that the angle has changed by at least 3 degrees before it determines that the stick was deformed enough to count as vibrations having started
    if (Math.abs(maxangle - minangle) > 2) {
        if (currentangle >= startangle && _1pastangle < startangle) {
            if (numberofcycles == 0) {
                lastcycletime = currenttime
                starttime = currenttime
                maxstoptime = starttime + 10
            } else if (numberofcycles >= 1) {
                TimeIntervalTracker()
            }
            numberofcycles = numberofcycles + 1
        }
    }
}
function CalculateTiltAngle () {
    currentroll = input.rotation(Rotation.Roll)
    // shifts the default orientation of the micro:bit (facedown) to register as 90 degrees.
    if (currentroll >= 0) {
        currentangle = currentroll - 90
    } else if (currentroll < 0) {
        currentangle = currentroll + 270
    }
    if (currentangle < minangle) {
        minangle = currentangle
    } else if (currentangle > maxangle) {
        maxangle = currentangle
    }
    sum3angles = currentangle + (_1pastangle + _2pastangle)
    // Calculates the average of the current angle and the last two angles to the tenths place.
    recentangleavg = Math.round(sum3angles * 10 / 3) / 10
}
function TimeIntervalTracker () {
    interval = currenttime - lastcycletime
    totaltimeintervals = totaltimeintervals + interval
    lastcycletime = currenttime
}
```

## Showing the frequency

``DisplayFrequency`` shows the frequency in cycles per second (hertz). If no full cycle was counted, it shows "?".

**Fixes to OpenSciEd's program:** N crossings of the starting angle make N - 1 full cycles (count the spaces between peaks on a graph), so the frequency is (``numberofcycles`` - 1) / ``totaltimeintervals``. The original divided N by the time, which read about 7% high. The display also rounds the frequency to hundredths, so it shows 1.43 instead of 1.4285714. With these fixes the readout should be close to the sample graphs (about 1.4 Hz for the long yardstick and 2.05 Hz for the short one). This has not yet been checked on a real stick.

In Lesson 8 the class makes this number clearer by adding a label, such as "f=", with a ``||basic:show string||`` block just before ``||basic:show number||``.

#### ~ tutorialhint

```blocks
let frequency = 0
let totaltimeintervals = 0
let numberofcycles = 0
function DisplayFrequency () {
    basic.clearScreen()
    // If no vibrations were detected, totaltimeintervals will be 0, in which case this displays a question mark, rather than produce a divide by zero math error.  If totaltimeintervals is not zero then some vibrations were detected, and a frequency calculation can be displayed.
    if (totaltimeintervals == 0) {
        basic.showString("?")
    } else {
        // N crossings of the starting angle make N - 1 full cycles, so subtract 1 (counting spaces between peaks, as on the graph).
        frequency = (numberofcycles - 1) / totaltimeintervals
        // Rounds the frequency to hundredths for the display.
        basic.showNumber(Math.round(frequency * 100) / 100)
    }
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

Unplug the micro:bit. For the next station, change ``myradiogroup`` to the next number and download again. Write down which number each stick uses. Then follow the rest of the Lesson 7 Stick and Tilt Investigation Setup - Teacher Reference.

```template
// Tilt sensor at the top of the vibrating stick: OpenSciEd's program (S25061-42999-22586-32340) with fixes: the frequency
// calculation and rounding (DisplayFrequency), and the movement check (RecordInitialAngle resets the smallest and largest angles).
// The micro:bit is on a CHARGE pack, display facing down. Set myradiogroup to the station number (the same number in the receiver).
// A = closed run, B = open run, A+B = show "T" and the radio group. The receiver's buttons do the same. Release the stick at 1.

// Resets settings for new data collection.
function StartingSettings () {
    go = false
    basic.showIcon(IconNames.Happy)
    basic.pause(1000)
    delaycounter = 3
    numberofcycles = 0
    totaltimeintervals = 0
    RecordInitialAngle()
    Countdown()
}
function DisplayFrequency () {
    basic.clearScreen()
    // If no vibrations were detected, totaltimeintervals will be 0, in which case this displays a question mark, rather than produce a divide by zero math error.  If totaltimeintervals is not zero then some vibrations were detected, and a frequency calculation can be displayed.
    if (totaltimeintervals == 0) {
        basic.showString("?")
    } else {
        // N crossings of the starting angle make N - 1 full cycles, so subtract 1 (counting spaces between peaks, as on the graph).
        frequency = (numberofcycles - 1) / totaltimeintervals
        // Rounds the frequency to hundredths for the display.
        basic.showNumber(Math.round(frequency * 100) / 100)
    }
}
input.onButtonPressed(Button.A, function () {
    open = false
    StartingSettings()
})
// Shifts the values for the past two angles.
function UpdatePastAngles () {
    _2pastangle = _1pastangle
    _1pastangle = currentangle
}
function RecordInitialAngle () {
    CalculateTiltAngle()
    startangle = currentangle
    _1pastangle = currentangle
    _2pastangle = currentangle
    // Starts the smallest and largest angles at the starting angle, so the vibration check waits for the stick to move.
    minangle = currentangle
    maxangle = currentangle
    radio.sendValue("InitDeg", startangle)
}
function ShowRadioGroup () {
    basic.showString("T")
    basic.pause(1000)
    basic.showNumber(myradiogroup)
    basic.pause(1000)
    basic.showIcon(IconNames.Heart)
    go = false
}
// Shows the myradiogroup number on both micro:bits. This allows the user to check if they are on the same radio channel or not
input.onButtonPressed(Button.AB, function () {
    radio.sendString("A+B")
    ShowRadioGroup()
})
// Checks if it is time to collect data for a peak
function CycleChecker () {
    // looks for enough vibration that the angle has changed by at least 3 degrees before it determines that the stick was deformed enough to count as vibrations having started
    if (Math.abs(maxangle - minangle) > 2) {
        if (currentangle >= startangle && _1pastangle < startangle) {
            if (numberofcycles == 0) {
                lastcycletime = currenttime
                starttime = currenttime
                maxstoptime = starttime + 10
            } else if (numberofcycles >= 1) {
                TimeIntervalTracker()
            }
            numberofcycles = numberofcycles + 1
        }
    }
}
// To detect whether buttons A, B, or A+B are pressed on the other micro:bit
radio.onReceivedString(function (receivedString) {
    if (receivedString == "A") {
        open = false
        StartingSettings()
    } else if (receivedString == "B") {
        open = true
        StartingSettings()
    } else if (receivedString == "A+B") {
        ShowRadioGroup()
    }
})
input.onButtonPressed(Button.B, function () {
    open = true
    StartingSettings()
})
function CalculateTiltAngle () {
    currentroll = input.rotation(Rotation.Roll)
    // shifts the default orientation of the micro:bit (facedown) to register as 90 degrees.
    if (currentroll >= 0) {
        currentangle = currentroll - 90
    } else if (currentroll < 0) {
        currentangle = currentroll + 270
    }
    if (currentangle < minangle) {
        minangle = currentangle
    } else if (currentangle > maxangle) {
        maxangle = currentangle
    }
    sum3angles = currentangle + (_1pastangle + _2pastangle)
    // Calculates the average of the current angle and the last two angles to the tenths place.
    recentangleavg = Math.round(sum3angles * 10 / 3) / 10
}
// Tracks the time for every cycle to complete and adds it to total-elapsed time
function TimeIntervalTracker () {
    interval = currenttime - lastcycletime
    totaltimeintervals = totaltimeintervals + interval
    lastcycletime = currenttime
}
// Runs countdown timer before data collection.
function Countdown () {
    while (delaycounter > 0) {
        radio.sendString(convertToText(delaycounter))
        basic.showNumber(delaycounter)
        basic.pause(1000)
        delaycounter = delaycounter - 1
    }
    radio.sendString("+")
    basic.showString("+")
    basic.pause(500)
    maxstoptime = currenttime + 10
    radio.sendString("go")
    go = true
}
let interval = 0
let recentangleavg = 0
let sum3angles = 0
let currentroll = 0
let maxstoptime = 0
let starttime = 0
let currenttime = 0
let lastcycletime = 0
let minangle = 0
let maxangle = 0
let startangle = 0
let currentangle = 0
let _1pastangle = 0
let _2pastangle = 0
let open = false
let frequency = 0
let totaltimeintervals = 0
let numberofcycles = 0
let delaycounter = 0
let go = false
let myradiogroup = 0
myradiogroup = 1
radio.setGroup(myradiogroup)
basic.showIcon(IconNames.Heart)
basic.forever(function () {
    currenttime = input.runningTime() / 1000
    if (go == true) {
        if (currenttime <= maxstoptime) {
            CalculateTiltAngle()
            CycleChecker()
            UpdatePastAngles()
            if (numberofcycles > 0 || open == true) {
                radio.sendNumber(recentangleavg)
            }
        } else if (currenttime > maxstoptime) {
            radio.sendString("stop")
            DisplayFrequency()
        }
    }
})
```

```package
radio=radio
```
