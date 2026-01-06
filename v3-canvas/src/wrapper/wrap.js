export const wrap = {
    init() {
        this.os = 'web'
        if (typeof os !== 'undefined') {
            this.os = os.platform
        }
    }
}