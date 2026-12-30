const n=h=>{h=h.replace('#','');if(h.length===3)h=[...h].map(x=>x+x).join('');return [0,2,4].map(i=>parseInt(h.substr(i,2),16))},hx=a=>'#'+a.map(v=>Math.round(Math.min(255,Math.max(0,v))).toString(16).padStart(2,'0')).join('')
const mis=(a,b,t)=>{const x=n(a),y=n(b);return hx(x.map((v,i)=>v+(y[i]-v)*t))},esc=(c,t=.2)=>mis(c,'#05060c',t),cla=(c,t=.2)=>mis(c,'#ffffff',t)
const lum=c=>{const [r,g,b]=n(c).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b},contraste=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
// cor de texto legível sobre um fundo, puxando para as cores da marca
const sobre=(f,...op)=>{for(const o of op)if(contraste(f,o)>=4.6)return o;return lum(f)>.2?'#0b0b10':'#ffffff'}
module.exports={mis,esc,cla,lum,contraste,sobre}
