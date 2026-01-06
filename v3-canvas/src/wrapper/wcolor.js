import { wrap } from "./wrap.js"

export const wColor = function(r, g, b, a) {
    if  (wrap.os == 'ps2') {
        return Color.new(r, g, b, a)
    }
    else {
        return [r, g, b, a]
    }
}