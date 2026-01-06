import { cfg, fonts, langcfg } from "../global.js";
import { go } from "../classes/go.js"
import { vTitle } from "../vars/title.js";

export class goTtexts extends go {
    draw () {
        fonts.title.print (82, 48,  langcfg.strings.title);
        fonts.title.print (82, 250, langcfg.strings.newgame);
        fonts.title.print (82, 290, langcfg.strings.continue);
        if (vTitle.current == 1) {
            fonts.footer.print (84, 316, langcfg.strings.night + ' 1');
        }
        fonts.title.print (33, 250 + vTitle.current*40, ">>");
        fonts.footer.print (28,  416, `V. ${cfg.version} ${cfg.status} (Athena version)`);
        fonts.footer.print (380, 416, "(c)2001-2024 Scott Cawthon");
    }
}