// Atajos para dibujar SVG como texto. Solo se usan con datos fijos del repo.
export const r=(x,y,w,h,f,rx=0,extra="")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${extra}/>`;
export const c=(x,y,rad,f,extra="")=>`<circle cx="${x}" cy="${y}" r="${rad}" fill="${f}" ${extra}/>`;
export const e=(x,y,rx,ry,f,extra="")=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;
export const p=(d,f="none",s="none",w=0,extra="")=>`<path d="${d}" fill="${f}" ${s === "none" ? "" : `stroke="${s}" stroke-width="${w}"`} stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
export const shadow=(x,y,rx,ry=14)=>e(x,y,rx,ry,"#3d1c18",'opacity=".18" stroke="none"');

