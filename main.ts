let N1 = 0
let N2 = 0
input.onButtonPressed(Button.A, function () {
    N1 = randint(0, 9)
})
input.onButtonPressed(Button.B, function () {
    N2 = randint(0, 9)
})
/**
 * N1 = 0
 * 
 * N2 = 0
 * 
 * def on_button_pressed_a():
 * 
 *     global N1
 * 
 *     N1 = randint(0, 10)
 * 
 * input.on_button_pressed(Button.A, on_button_pressed_a)
 * 
 * def on_button_pressed_b():
 * 
 *     global N2
 * 
 *     N2 = randint(0, 10)
 * 
 * input.on_button_pressed(Button.B, on_button_pressed_b)
 * 
 * """
 * 
 * """
 * 
 * def on_logo_pressed():
 * 
 *     if N2 == 0:
 * 
 *         basic.show_string("ERREUR")
 * 
 *     else:
 * 
 *         basic.show_number(N1 / N2)
 * 
 * input.on_logo_event(TouchButtonEvent.PRESSED, on_logo_pressed)
 */
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    if (N2 == 0) {
        basic.showString("ERREUR")
    } else {
        basic.showNumber(N1 ** N2)
    }
})
