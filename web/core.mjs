export const SCALES={pentatonic:[0,2,4,7,9],major:[0,2,4,5,7,9,11],minor:[0,2,3,5,7,8,10],chromatic:[0,1,2,3,4,5,6,7,8,9,10,11]};
export const NAMES=['C','C♯','D','D♯','E','F','F♯','G','G♯','A','A♯','B'];
export const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
export function scaleNotes(scale,octave,count=9){const seq=SCALES[scale]||SCALES.pentatonic;return Array.from({length:count},(_,i)=>12*(+octave+1)+seq[i%seq.length]+12*Math.floor(i/seq.length));}
export function noteName(midi){return NAMES[((midi%12)+12)%12]+(Math.floor(midi/12)-1)}
export function pitchAt(x,notes){return notes[clamp(Math.floor(x*notes.length),0,notes.length-1)]}
export function distance(a,b,aspect=1){return Math.hypot((a.x-b.x)*aspect,a.y-b.y)}
export function pinchRatio(lm,aspect=1){return distance(lm[4],lm[8],aspect)/Math.max(.001,distance(lm[0],lm[9],aspect))}
export function pinchState(ratio,was,threshold){return was?ratio<threshold+.13:ratio<threshold}
export function isFist(lm,aspect=1){const wrist=lm[0],palm=Math.max(.001,distance(wrist,lm[9],aspect));return [[8,6],[12,10],[16,14],[20,18]].every(([tip,pip])=>distance(wrist,lm[tip],aspect)<distance(wrist,lm[pip],aspect)+palm*.055&&distance(wrist,lm[tip],aspect)<palm*1.45);}
export function loopDuration(events,elapsed){return Math.min(60,Math.max(.25,elapsed,...events.map(e=>e.t+e.dur)))}
