# 8.2 L11: Crossover code

## Part A: Set up hardware

Connect the external amplified speaker to the micro:bit with alligator clips, as Part A of the Crossover Redesign Investigation shows. Keep the micro:bit plugged into the computer during this investigation. The computer is the power source for both the micro:bit and the external speaker.

Log into a MakeCode account, so that any modifications your group makes will be saved.

## Plug in the micro:bit

Plug the micro:bit into your computer with the USB cable.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pluganim.webp" alt="Plug micro:bit into USB port on computer" style="display: block; width: 40%; margin:auto;">

## Pair the micro:bit

Click the three dots beside the ``|Download|`` button, then click on _Connect Device_.
Next, follow the steps to pair your micro:bit.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pairmicrobitGIF.webp"  alt="Pairing gif" style="display: block; width: 60%; margin:auto;">

## Download and test the starting code

1. Select ``|Download|`` to download the code onto your micro:bit.
2. Test it by pushing the A and B buttons and the logo.

* Pressing the A or B buttons should play sound on the built-in speaker.
* Pressing the logo should play sound on the external speaker.

## Part B: Plan

**With a partner**

Use the pseudocode chart developed by the class, your annotated dual-speaker system code and the code examples in the next two steps to plan for where you will place the crossover procedure into the existing code.

## Code example: conditionals

The light-activated sound program from Lesson 3 uses conditionals and comparisons. Conditionals and comparisons blocks are under the ``||logic:Logic||`` menu option.

#### ~ tutorialhint

```blocks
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

## Code example: functions

Some parts of the tilt detector program from Lessons 7 and 8 use functions. Function blocks are under the **Advanced** menu option.

#### ~ tutorialhint

```blocks
let go = false
let myradiogroup = 0
input.onButtonPressed(Button.AB, function () {
    radio.sendString("A+B")
    ShowRadioGroup()
})
function ShowRadioGroup () {
    basic.showString("T")
    basic.pause(1000)
    basic.showNumber(myradiogroup)
    basic.pause(1000)
    basic.showIcon(IconNames.Heart)
    go = false
}
```

## Modify the code

**With a partner**

Modify the existing code by adding the blocks your group chose.

## Download and test your crossover

1. Download your modified code onto your micro:bit.
2. Test the code by pressing the different buttons or the logo.
3. If your modified code successfully created a crossover, let your teacher know.
4. If your modified code is not successful, debug your code and try again.

## Save and share

Select **Done**. Rename your code INITIAL 1_INITIAL 2_Class period_Crossover Code. Save your modified code and share it with your teacher.

```template
input.onButtonPressed(Button.A, function () {
    music.setBuiltInSpeakerEnabled(true)
    pins.setAudioPinEnabled(false)
    basic.showString("A")
    v = 255
    for (let index = 0; index < 3; index++) {
        // Maximum volume is 255.
        music.setVolume(v)
        // Hz stands for Hertz, which is the unit of measurement
        // for frequency, specifically cycles per second.
        music.ringTone(100)
        basic.pause(200)
        music.stopAllSounds()
        basic.pause(500)
        v = v / 2
    }
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    music.setBuiltInSpeakerEnabled(true)
    pins.setAudioPinEnabled(false)
    basic.showString("B")
    music.setVolume(255)
    f = 40
    for (let index = 0; index < 8; index++) {
        music.ringTone(f)
        basic.pause(200)
        music.stopAllSounds()
        basic.pause(100)
        f = f * 2
    }
    basic.clearScreen()
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    music.setBuiltInSpeakerEnabled(false)
    pins.setAudioPinEnabled(true)
    basic.showString("?")
    music.setVolume(255)
    for (let index = 0; index < 6; index++) {
        // Pick a random integer in this range.
        f = randint(40, 1000)
        music.ringTone(f)
        basic.pause(randint(50, 500))
        music.stopAllSounds()
    }
    basic.clearScreen()
})
let f = 0
let v = 0
basic.showIcon(IconNames.Heart)
```
