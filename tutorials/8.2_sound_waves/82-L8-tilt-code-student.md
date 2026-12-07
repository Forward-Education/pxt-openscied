# 8.2 L8: Tilt sensor code

## Analyze Tilt Sensor Code

**Scientists Circle**

What might some of the blocks for each procedure of this code be doing?

## Discuss Role of Function Blocks

**Scientists Circle**

* What do you think the dark blue Function blocks do?
* Why might the program be set up this way?
* When do we use a similar idea in our daily lives?

## Modify and Test Tilt Sensor Code

**Scientists Circle**

* What part(s) of the code are used to calculate and display frequency?
* What variables and operations does it use?
* How is the frequency displayed?

## Modify the code

**With your class**

How could we make it clearer that the number scrolling on the LED screen is the frequency? Try your class's ideas.

## Plug in the micro:bit @showdialog

Plug the micro:bit into your computer with the USB cable.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pluganim.webp" alt="Plug micro:bit into USB port on computer" style="display: block; width: 40%; margin:auto;">

## Pair the micro:bit @showdialog

Click the three dots beside the ``|Download|`` button, then click on _Connect Device_.
Next, follow the steps to pair your micro:bit.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pairmicrobitGIF.webp"  alt="Pairing gif" style="display: block; width: 60%; margin:auto;">

## Download

1. Select ``|Download|`` to download the code to the micro:bit.
2. When the download finishes, the micro:bit shows a heart.

If the micro:bit you are swapping out used a different radio group, set ``myradiogroup`` to that number and download again. Then swap this micro:bit onto the end of one of the yardsticks and test it: press A, release the stick when the 1 appears, and after 10 seconds the frequency scrolls across the display.

```template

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
