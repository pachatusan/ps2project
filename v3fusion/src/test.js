let cfx = {
    blip   : {
        type : '3',
        channels: [11, 12, 13],
        current: 0
    },
    door   : {},
    error  : {},
    fan    : {},
    garble : {},
    lights : {},
    party  : {},
    put    : {},
    scare  : {},
    static : {
        type   : '1',
        channel: 2
    },
    steps  : {},
    scream : {},
}
sfx = {}
let i=0
sfx['uuu'] = 100
Object.keys(cfx).forEach(function (snd){
    i++
    sfx[snd] = i
}) 
console.log(sfx)