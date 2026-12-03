# 8.2 L13: Mosquito tone sample program (teacher)

## Before you start

This is the sample program from the optional **Revisit MakeCode Program** part of the Mosquito Tone Assessment answer key. It plays four high-pitched tones on the micro:bit's built-in speaker, one for each button and one for the logo. Each one also shows its own icon, so you can tell a tone is playing even if you cannot hear it.

Use it to test which tones people in the room can hear, or as an example when students edit and test code from their flowcharts. Students do not need to include several tones in their own programs. The answer key notes that tones up to 20,000 Hz were audible on the built-in speaker when it was tested.

The next steps explain each part of the program. The last steps download it to the micro:bit. You do not need to change any code.

## On start

``||basic:on start||`` shows a heart and sets the volume to 126. The maximum volume is 255.

#### ~ tutorialhint

```blocks
basic.showIcon(IconNames.Heart)
music.setVolume(126)
```

## Button A: 19,000 Hz

**A** shows an icon, turns on the built-in speaker, turns off the audio pin (so no sound goes to an external speaker on pin P0) and plays a 19,000 Hz tone for 4 beats.

#### ~ tutorialhint

```blocks
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Angry)
    music.setBuiltInSpeakerEnabled(true)
    pins.setAudioPinEnabled(false)
    music.play(music.tonePlayable(19000, music.beat(BeatFraction.Breve)), music.PlaybackMode.UntilDone)
})
```

## The other three tones

The other three do the same as button A, each with its own icon and tone:

* **A+B**: a house, 12,000 Hz
* **B**: a skull, 14,000 Hz
* **Logo**: a ghost, 10,000 Hz

To try another frequency, change the number in a ``||music:play tone||`` block.

#### ~ tutorialhint

```blocks
input.onButtonPressed(Button.AB, function () {
    basic.showIcon(IconNames.House)
    music.setBuiltInSpeakerEnabled(true)
    pins.setAudioPinEnabled(false)
    music.play(music.tonePlayable(12000, music.beat(BeatFraction.Breve)), music.PlaybackMode.UntilDone)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Skull)
    music.setBuiltInSpeakerEnabled(true)
    pins.setAudioPinEnabled(false)
    music.play(music.tonePlayable(14000, music.beat(BeatFraction.Breve)), music.PlaybackMode.UntilDone)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    basic.showIcon(IconNames.Ghost)
    music.setBuiltInSpeakerEnabled(true)
    pins.setAudioPinEnabled(false)
    music.play(music.tonePlayable(10000, music.beat(BeatFraction.Breve)), music.PlaybackMode.UntilDone)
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
2. When the download finishes, the micro:bit shows a heart.

Press **A**, **A+B** and **B**, and touch the logo, to play the four tones.

```template
// Mosquito Tone Assessment answer key, sample program: OpenSciEd's program "8.2-L14-Mosquito-v1.00" (S01991-89474-09555-90155) as is.
// Built-in speaker. A = 19,000 Hz, A+B = 12,000 Hz, B = 14,000 Hz, logo = 10,000 Hz, each for 4 beats with its own icon.

input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Angry)
    music.setBuiltInSpeakerEnabled(true)
    pins.setAudioPinEnabled(false)
    music.play(music.tonePlayable(19000, music.beat(BeatFraction.Breve)), music.PlaybackMode.UntilDone)
})
input.onButtonPressed(Button.AB, function () {
    basic.showIcon(IconNames.House)
    music.setBuiltInSpeakerEnabled(true)
    pins.setAudioPinEnabled(false)
    music.play(music.tonePlayable(12000, music.beat(BeatFraction.Breve)), music.PlaybackMode.UntilDone)
})
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.Skull)
    music.setBuiltInSpeakerEnabled(true)
    pins.setAudioPinEnabled(false)
    music.play(music.tonePlayable(14000, music.beat(BeatFraction.Breve)), music.PlaybackMode.UntilDone)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    basic.showIcon(IconNames.Ghost)
    music.setBuiltInSpeakerEnabled(true)
    pins.setAudioPinEnabled(false)
    music.play(music.tonePlayable(10000, music.beat(BeatFraction.Breve)), music.PlaybackMode.UntilDone)
})
basic.showIcon(IconNames.Heart)
music.setVolume(126)
```
