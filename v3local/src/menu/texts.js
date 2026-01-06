import { cfg, fonts } from 'src/global.js'
import { langcfg } from 'lang/es.js'
import { scnMenu } from 'src/scn/menu.js';

export const oMenuTexts = {
    init  : function () {
        this.show = true;
    },
    free  : function () {
        
    },
    update : function () {
        if (this.show) {
            fonts.title.print (82, 48,  langcfg.strings.title);
            fonts.title.print (82, 250, langcfg.strings.newgame);
            fonts.title.print (82, 290, langcfg.strings.continue);
            if (scnMenu.current == 1) {
                fonts.footer.print (84, 316, langcfg.strings.night + ' 1');
            }
            fonts.title.print (33, 250 + scnMenu.current*40, ">>");
            fonts.footer.print (28,  416, `V. ${cfg.version} ${cfg.status} (Athena version)`);
            fonts.footer.print (380, 416, "(c)2001-2024 Scott Cawthon");
        }
    }
}
