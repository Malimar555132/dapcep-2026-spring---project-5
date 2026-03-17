controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    info.startCountdown(90)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    projectile = sprites.createProjectileFromSprite(img`
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . 2 2 2 2 2 2 2 2 . . . . 
        . . . . 2 5 5 5 5 5 5 2 . . . . 
        . . . . 2 5 1 1 1 1 4 5 . . . . 
        . . . . 5 4 1 1 1 1 4 5 . . . . 
        . . . . 5 5 1 1 1 1 5 5 . . . . 
        . . . . 2 5 1 1 1 1 5 2 . . . . 
        . . . . 2 5 5 5 5 5 5 2 . . . . 
        . . . . 2 2 2 2 2 2 2 2 . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        . . . . . . . . . . . . . . . . 
        `, mySprite, 100, 0)
    music.play(music.createSoundEffect(WaveShape.Sine, 2515, 188, 133, 160, 300, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.UntilDone)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.stairWest, function (sprite, location) {
    tiles.setTileAt(location, sprites.dungeon.darkGroundCenter)
    myEnemy = sprites.create(img`
        . . 5 5 5 5 5 5 5 5 . . . . . . 
        . . 5 5 f 5 5 5 5 5 5 . . . . . 
        . . 5 5 5 5 5 f 5 5 5 5 . . . . 
        . . . . 5 5 5 5 5 5 5 5 5 5 . . 
        . . . . 8 5 5 5 5 5 5 5 5 5 . . 
        . . 8 8 8 5 5 5 5 5 5 5 5 5 5 . 
        . 8 f 8 f 5 5 5 f f f f f f f . 
        . 8 8 8 8 5 5 f f f f f f f f . 
        . 8 8 8 8 5 8 f f f f f f f f . 
        . . 8 8 8 8 8 8 8 8 f f f f f . 
        . . . . . . . 8 8 8 f f f f f . 
        . . . . . . . 8 f f f f f . . . 
        . . . . . . . 8 8 8 8 8 . . . . 
        . . . . . . . . 8 8 8 8 . . . . 
        . . . . . . . . 8 8 8 8 . . . . 
        . . . . . . . . 8 8 8 8 . . . . 
        `, SpriteKind.Enemy)
    mySprite.setPosition(7, 4)
    sprites.setDataNumber(myEnemy, "hp", 100)
    sprites.setDataString(myEnemy, "name", "b1")
    myEnemy.follow(mySprite, 40)
})
sprites.onDestroyed(SpriteKind.Enemy, function (sprite) {
    tiles.setCurrentTilemap(tilemap`level3`)
    Enemy_2 = sprites.create(img`
        . . . . . . f f f f . . . . . . 
        . . . . f f f 2 2 f f f . . . . 
        . . . f f f 2 2 2 2 2 f f . . . 
        . . f f f e e e e e 2 2 f f . . 
        . . f f e 2 2 2 2 2 2 2 e f . . 
        . . f e 2 f f f f f f 2 e f . . 
        . . f f f f e e e e f f f f . . 
        . f f e f b 2 4 4 2 b f e f f . 
        . f 2 2 2 1 2 d d 2 1 4 e e f . 
        . . f 2 e d d d d d d e e f . . 
        . . . f e e 4 4 4 4 e e f . . . 
        . . e 4 f 2 2 2 2 2 2 f 2 2 . . 
        . . 2 d f 2 2 2 2 2 2 f d 2 . . 
        . . 2 2 f 4 4 5 5 2 2 f 4 4 . . 
        . . . . . f 2 f f f 2 . . . . . 
        . . . . . 2 f . . 2 f . . . . . 
        `, SpriteKind.Enemy)
    sprites.setDataString(myEnemy, "name", "b2")
    Enemy_2.setPosition(113, 89)
    sprites.setDataNumber(Enemy_2, "hp", 20)
    Enemy_2.follow(mySprite, 40)
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.changeDataNumberBy(otherSprite, "hp", -5)
    sprites.destroy(sprite)
    if (sprites.readDataNumber(otherSprite, "hp") == 0) {
        sprites.destroy(otherSprite)
        if (sprites.readDataString(otherSprite, "name") == "b1") {
            game.showLongText("well done you manage to defeat the corrupted monster that haunted that place good job", DialogLayout.Center)
        } else {
            game.showLongText("Thank for killing that crazy person", DialogLayout.Center)
            music.play(music.createSong(hex`0078000408040700001c00010a006400f401640000040000000000000000000000000005000004330000000400011e04000c0002222a10001400012a18001c00021b251c0020000120200024000129240028000225272c003000012902001c000c960064006d019001000478002c010000640032000000000a0600051e004c005000012554005800011e5c00600001256400680001206c007000012503001c0001dc00690000045e010004000000000000000000000564000104000313000c001000021e2510001400012018001c00012a05001c000f0a006400f4010a0000040000000000000000000000000000000002060044005400012a06001c00010a006400f40164000004000000000000000000000000000000000212002c003000012030003400012238004000012507001c00020a006400f401640000040000000000000000000000000000000003060038003c00011e09010e02026400000403780000040a000301000000640001c80000040100000000640001640000040100000000fa0004af00000401c80000040a00019600000414000501006400140005010000002c0104dc00000401fa0000040a0001c8000004140005d0076400140005d0070000c800029001f40105c201f4010a0005900114001400039001000005c201f4010500058403050032000584030000fa00049001000005c201f4010500058403c80032000584030500640005840300009001049001000005c201f4010500058403c80064000584030500c8000584030000f40105ac0d000404a00f00000a0004ac0d2003010004a00f0000280004ac0d9001010004a00f0000280002d00700040408070f0064000408070000c80003c800c8000e7d00c80019000e64000f0032000e78000000fa00032c01c8000ee100c80019000ec8000f0032000edc000000fa0003f401c8000ea901c80019000e90010f0032000ea4010000fa0001c8000004014b000000c800012c01000401c8000000c8000190010004012c010000c80002c800000404c8000f0064000496000000c80002c2010004045e010f006400042c010000640002c409000404c4096400960004f6090000f40102b80b000404b80b64002c0104f40b0000f401022003000004200300040a000420030000ea01029001000004900100040a000490010000900102d007000410d0076400960010d0070000c8000c0070007100010a74007500010a`), music.PlaybackMode.UntilDone)
            game.gameOver(true)
        }
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-10)
    game.gameOver(false)
})
let Enemy_2: Sprite = null
let myEnemy: Sprite = null
let projectile: Sprite = null
let mySprite: Sprite = null
info.startCountdown(90)
mySprite = sprites.create(img`
    . . f f f f f f f f f f f f . . 
    . . f f f f f f f f f f f f . . 
    . . . d d d d d d d d d d . . . 
    . . d d d f d d d d f d d d . . 
    . . d d d d d d d d d d d d . . 
    . . . d d d d d d d d d d . . . 
    . 2 2 2 2 d d d 2 2 2 2 2 2 . . 
    . 2 2 2 2 2 2 2 2 2 2 2 2 2 . . 
    . 2 2 2 2 2 2 2 2 2 2 2 2 2 . . 
    . d 2 2 2 2 2 2 2 2 2 2 2 d . . 
    . d f f f f f f f f f f f d . . 
    . . f f f f f f f f f f f . . . 
    . . f f f f f f f f f f f . . . 
    . . . e e . . . . . e e . . . . 
    . . . e e . . . . . e e . . . . 
    . . . e e e . . . . e e e . . . 
    `, SpriteKind.Player)
tiles.setCurrentTilemap(tilemap`level1`)
info.setLife(10)
mySprite.setPosition(4, 5)
controller.moveSprite(mySprite)
scene.cameraFollowSprite(mySprite)
