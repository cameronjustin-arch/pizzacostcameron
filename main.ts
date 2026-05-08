game.splash("Lets calculate the area of a trapezoid!")
let length = game.askForNumber("What is length? (cm)")
let width = game.askForNumber("What is width? (cm)")
let hieght = game.askForNumber("What is hieght? (cm)")
let area = (length + width) / 2 * hieght
game.splash("The area of the trapezoid is", "" + area + "cm2")
