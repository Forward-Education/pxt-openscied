# 8.2 L3: Light-activated sound source (teacher setup)

## Before you start

This is the program for the **light-activated sound source** in the Lesson 3 Sound Movement Investigations. You download it to 1 micro:bit, which runs on a CHARGE pack connected with a JST cable (not snapped on).

The micro:bit uses its built-in light sensor. In the dark it shows a sad face and stays silent. In medium light it shows a happy face and plays a happy sound. In bright light, such as a flashlight, it shows an umbrella and plays a soaring sound.

The next steps explain each part of the program. The last steps download it to the micro:bit. You do not need to change any code.

## On start

``||basic:on start||`` sets the volume to 127. The maximum value for volume is 255.

#### ~ tutorialhint

```blocks
music.setVolume(127)
```

## Forever: light level to sound

``||basic:forever||`` compares the light level with two values. The maximum value for light level is 255.

* **130 or less** (dark): a sad face, and all sounds stop.
* **More than 130 and less than 200** (medium): a happy face and the happy sound.
* **200 or more** (bright): an umbrella and the soaring sound.

In Lesson 3, students may change the 130 and 200 light levels, the volume, or the sounds.

#### ~ tutorialhint

```blocks
basic.forever(function () {
    // The maximum value for light level is 255.
    if (input.lightLevel() <= 130) {
        basic.showIcon(IconNames.Sad)
        music.stopAllSounds()
    } else if (input.lightLevel() > 130 && input.lightLevel() < 200) {
        basic.showIcon(IconNames.Happy)
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.UntilDone)
    } else if (input.lightLevel() >= 200) {
        basic.showIcon(IconNames.Umbrella)
        music.play(music.builtinPlayableSoundEffect(soundExpression.soaring), music.PlaybackMode.UntilDone)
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
2. When the download finishes, the micro:bit shows a face or an umbrella, depending on the light.

Unplug the micro:bit. Label it (for example, with masking tape on the CHARGE case) so you can tell it apart from the two button-activated micro:bits. Then charge and connect the CHARGE pack, as the Lesson 3 Investigations Setup - Teacher Reference shows.

```template
// Light-activated sound source: OpenSciEd's program (S32516-52360-08774-41038) as is.
// Built-in light sensor (0-255) and built-in speaker. Dark (130 or less) = sad face, silent; medium = happy face and the happy
// sound; bright (200 or more) = umbrella and the soaring sound. In Blocks, the light level comment shows on the if block.
// The maximum value for volume is 255.
music.setVolume(127)
basic.forever(function () {
    // The maximum value for light level is 255.
    if (input.lightLevel() <= 130) {
        basic.showIcon(IconNames.Sad)
        music.stopAllSounds()
    } else if (input.lightLevel() > 130 && input.lightLevel() < 200) {
        basic.showIcon(IconNames.Happy)
        music.play(music.builtinPlayableSoundEffect(soundExpression.happy), music.PlaybackMode.UntilDone)
    } else if (input.lightLevel() >= 200) {
        basic.showIcon(IconNames.Umbrella)
        music.play(music.builtinPlayableSoundEffect(soundExpression.soaring), music.PlaybackMode.UntilDone)
    }
})
```
