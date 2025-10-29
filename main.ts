/* Copyright (c) 2025 MTHS All rights reserved
 *
 * Created by: Caleb Campbell
 * Created on: Oct 2025
 * This program finds the distance using a sonar and turns on neopixels based on the distance.
*/

basic.clearScreen()
basic.showIcon(IconNames.Happy)
basic.pause(1000)

// variables
let neopixelStrip: neopixel.Strip = null
let distanceToObject: number = 0


// find dsiatnce from sonar and truning the leds on 
input.onButtonPressed(Button.A, function () {
    distanceToObject = sonar.ping(
        DigitalPin.P1,
        DigitalPin.P2,
        PingUnit.Centimeters
    )
    neopixelStrip = neopixel.create(DigitalPin.P16, 4, NeoPixelMode.RGB_RGB)
    basic.showNumber(distanceToObject)

    if (distanceToObject < 10) {
        neopixelStrip.showColor(neopixel.colors(NeoPixelColors.Red))
        basic.pause(2000)
        neopixelStrip.show()
        basic.showIcon(IconNames.Happy)
    } else {
        neopixelStrip.showColor(neopixel.colors(NeoPixelColors.Green))
        basic.pause(2000)
        neopixelStrip.show()
        basic.showIcon(IconNames.Happy)
    }
})