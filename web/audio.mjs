import {clamp} from './core.mjs';
const hz=n=>440*2**((n-69)/12);
export class SoundEngine{
 constructor(){this.ctx=null;this.voices=new Map();this.volume=.6;this.echo=.15;}
 async unlock(){if(!this.ctx){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)throw Error('Web Audio is unavailable');const c=this.ctx=new AC();this.mix=c.createGain();this.master=c.createGain();this.limiter=c.createDynamicsCompressor();this.limiter.threshold.value=-18;this.limiter.knee.value=18;this.limiter.ratio.value=8;this.mix.connect(this.master);this.delay=c.createDelay(.8);this.delay.delayTime.value=.24;this.fb=c.createGain();this.fb.gain.value=.28;this.wet=c.createGain();this.mix.connect(this.delay);this.delay.connect(this.fb);this.fb.connect(this.delay);this.delay.connect(this.wet);this.wet.connect(this.master);this.master.connect(this.limiter).connect(c.destination);this.setVolume(this.volume);this.setEcho(this.echo);}if(this.ctx.state!=='running')await this.ctx.resume();}
 setVolume(v){this.volume=v;if(this.master)this.master.gain.setTargetAtTime(v*.72,this.ctx.currentTime,.025)}
 setEcho(v){this.echo=v;if(this.wet)this.wet.gain.setTargetAtTime(v*.6,this.ctx.currentTime,.025)}
 start(id,note,velocity,instrument){if(!this.ctx||this.ctx.state!=='running')return false;this.stop(id);const c=this.ctx,t=c.currentTime;const gain=c.createGain(),level=c.createGain(),filter=c.createBiquadFilter();filter.type='lowpass';filter.frequency.value=instrument==='bass'?620:instrument==='synth'?2150:3800;filter.Q.value=.7;gain.connect(filter).connect(level).connect(this.mix);level.gain.value=clamp(velocity,.08,1)*.22;const tones=[];
 const oscillator=(type,detune=0,mul=1,amp=1)=>{const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=hz(note)*mul;o.detune.value=detune;g.gain.value=amp;o.connect(g).connect(gain);o.start(t);tones.push(o)};
 if(instrument==='synth'){oscillator('triangle',-4,1,.8);oscillator('sawtooth',5,1,.23)}
 else if(instrument==='harp'){oscillator('sine',0,1,.85);oscillator('triangle',0,2,.19);oscillator('sine',0,3,.08)}
 else if(instrument==='keys'){oscillator('triangle',0,1,.72);oscillator('sine',0,2,.28)}
 else{oscillator('triangle',0,1,.8);oscillator('sine',0,.5,.4)}
 gain.gain.value=.0001;gain.gain.exponentialRampToValueAtTime(1,t+.014);
 if(instrument==='harp'||instrument==='keys')gain.gain.exponentialRampToValueAtTime(instrument==='harp'?.035:.17,t+(instrument==='harp'?.65:1.25));
 this.voices.set(id,{gain,level,tones,instrument});return true;}
 expression(id,v){const voice=this.voices.get(id);if(voice)voice.level.gain.setTargetAtTime(clamp(v,.08,1)*.22,this.ctx.currentTime,.045)}
 stop(id){const v=this.voices.get(id);if(!v||!this.ctx)return;this.voices.delete(id);const t=this.ctx.currentTime;try{v.gain.gain.cancelAndHoldAtTime(t)}catch{v.gain.gain.cancelScheduledValues(t);v.gain.gain.setValueAtTime(Math.max(.0001,v.gain.gain.value),t)}v.gain.gain.setTargetAtTime(.0001,t,.035);for(const o of v.tones)o.stop(t+.2);}
 all(){for(const id of this.voices.keys())this.stop(id);}
}
