// Posiciones válidas [x, base, tipo]. Están separadas para que dos objetos
// nunca se pisen. El id de cada posición es su índice: agregar siempre al final.
export const SLOTS = [
 [135,372,"estante"],[235,372,"estante"],[148,568,"tela"],[262,640,"tela"],[375,636,"tela"],[330,748,"tela"],
 [540,632,"mesa"],[626,520,"mesa"],[920,520,"mesa"],[598,306,"pared"],[1012,306,"pared"],
 [1096,230,"estante"],[1240,230,"estante"],[1172,350,"estante"],[1096,470,"estante"],[1265,470,"estante"],
 [1095,592,"mesa"],[1255,592,"mesa"],[1130,716,"tela"],[1232,716,"tela"],
 [1392,260,"estante"],[1510,260,"estante"],[1420,730,"piso"],[900,696,"tela"],
 [170,900,"piso"],[345,925,"piso"],[665,745,"piso"],[650,890,"piso"],[800,955,"piso"],[905,895,"piso"],[1100,915,"piso"],[1310,880,"piso"],[1490,945,"piso"],
].map(([x,y,tag],i)=>({i,x,y,tag}));
