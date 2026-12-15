basic.forever(function () {
	
})

let spelerX = 2
let bolX = randint(0, 4)
let bolY = 0
let score = 0
let levens = 3
let snelheid = 500
let gameOver = false

basic.showString("VANG")

input.onButtonPressed(Button.A, function () {
    if (!gameOver && spelerX > 0) {
        spelerX = spelerX - 1
    }
})

input.onButtonPressed(Button.B, function () {
    if (!gameOver && spelerX < 4) {
        spelerX = spelerX + 1
    }
})

basic.forever(function () {
    if (!gameOver) {
        basic.clearScreen()

        led.plot(spelerX, 4)
        led.plot(bolX, bolY)

        basic.pause(snelheid)

        bolY = bolY + 1

        if (bolY == 4) {
            if (bolX == spelerX) {
                score = score + 1

                if (score % 5 == 0 && snelheid > 150) {
                    snelheid = snelheid - 50
                }
            } else {
                levens = levens - 1
            }

            bolY = 0
            bolX = randint(0, 4)
        }

        if (levens <= 0) {
            gameOver = true
            basic.clearScreen()
            basic.showString("GAME OVER")
            basic.showNumber(score)
        }
    }
})
