# 8.1 L9: Slide station (teacher setup)

## Before you start

This is the program for the **slide station** in the Lesson 9 Five Sensors Lab. You download the same program to both slide station micro:bits.

Each micro:bit sits in a Breakout Board with a Slider. **A** shows a bar graph of the slider position and is silent. The **logo** plays Middle C at the maximum volume. **B** plays Middle C at a volume set by the slider: the higher the slider position, the louder. **A+B** shows the station name and is silent. Students read and change this same program in Lesson 11.

The next steps explain each part of the program. The last steps download it to the micro:bit. You do not need to change any code.

## On start

``||basic:on start||`` turns on the speaker, sets ``station_name`` to "S", sets ``output`` to "station" and shows the station name.

#### ~ tutorialhint

```blocks
let output = ""
let station_name = ""
music.setBuiltInSpeakerEnabled(true)
station_name = "S"
output = "station"
basic.showString(station_name)
```

## Buttons and logo

* **A** sets ``output`` to "A" and turns the volume to 0.
* **B** sets ``output`` to "B" and clears the screen.
* The **logo** plays Middle C (262 Hz) at volume 255, the maximum. It does not change ``output``.
* **A+B** sets ``output`` to "station", shows the station name and turns the volume to 0.

#### ~ tutorialhint

```blocks
let output = ""
let station_name = ""
input.onButtonPressed(Button.A, function () {
    output = "A"
    music.setVolume(0)
})
input.onButtonPressed(Button.B, function () {
    output = "B"
    basic.clearScreen()
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    music.setVolume(255)
    music.ringTone(262)
})
input.onButtonPressed(Button.AB, function () {
    output = "station"
    basic.showString(station_name)
    music.setVolume(0)
})
```

## Showing the slider

``||basic:forever||`` checks ``output`` over and over.

* If it is "A", it plots a bar graph of the slider position (a full bar is 98).
* If it is "B", it maps the slider position (0 to 100) onto a volume from 0 to 255, plays Middle C at that volume and clears the screen.

#### ~ tutorialhint

```blocks
let output = ""
basic.forever(function () {
    if (output == "A") {
        led.plotBarGraph(opensciedModules.slider1.position(), 98)
    }
    if (output == "B") {
        music.setVolume(Math.map(opensciedModules.slider1.position(), 0, 100, 0, 255))
        music.ringTone(262)
        basic.clearScreen()
    }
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
2. When the download finishes, the micro:bit shows the letter **S**.

Repeat the download for the second slide station micro:bit. Then put each micro:bit in a Breakout Board and connect the Slider, as the Lesson 9 Sensor Station Setup - Teacher Reference shows.

```template
// Slide station, used in Lesson 9 and read and changed in Lesson 11. OpenSciEd's program with two changes: it uses the
// current version of the OpenSciEd extension (v1.0.2), and two volume numbers are corrected.
// On start and A+B show the station name "S". A = bar graph of the slider position, silent. B = Middle C at a volume set
// by the slider (bottom = 0, top = 255). Logo = Middle C at the maximum volume (255).
// Corrections: B maps the slider position (0 to 100) onto the full volume range (0 to 255); it used the position as the
// volume, so B never got past about 40% of full volume. The logo now plays volume 255, the maximum volume the station
// card describes; it played 127.
input.onButtonPressed(Button.A, function () {
    output = "A"
    music.setVolume(0)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    music.setVolume(255)
    music.ringTone(262)
})
input.onButtonPressed(Button.AB, function () {
    output = "station"
    basic.showString(station_name)
    music.setVolume(0)
})
input.onButtonPressed(Button.B, function () {
    output = "B"
    basic.clearScreen()
})
let output = ""
let station_name = ""
music.setBuiltInSpeakerEnabled(true)
station_name = "S"
output = "station"
basic.showString(station_name)
basic.forever(function () {
    if (output == "A") {
        led.plotBarGraph(opensciedModules.slider1.position(), 98)
    }
    if (output == "B") {
        music.setVolume(Math.map(opensciedModules.slider1.position(), 0, 100, 0, 255))
        music.ringTone(262)
        basic.clearScreen()
    }
})
```

```package
openscied=github:Forward-Education/pxt-openscied#v1.0.2
```
