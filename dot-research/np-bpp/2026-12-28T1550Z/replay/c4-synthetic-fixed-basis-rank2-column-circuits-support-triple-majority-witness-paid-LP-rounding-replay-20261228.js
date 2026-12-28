function run(){
let seed=0x0958e314;function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
let geom=0,geomWitness=0,semantic=0,majorityFail=0,majorityPass=0,lp=0,lpConstraints=0,roundChecks=0;
function pop(x){let n=0;while(x){x&=x-1;n++}return n}
function parity(x){return pop(x)&1}
for(let p of [2,3])for(let d=2;d<=8;d++)for(let z=0;z<55;z++){
let cols=Array.from({length:d},()=>rnd()%(p*p));if(z%7===0)cols=cols.map(x=>x%p);
function norm(x){if(!x)return 0;let a=x%p,b=Math.floor(x/p);if(a){for(let t=1;t<p;t++)if(a*t%p===1)return (a*t%p)+p*(b*t%p)}else return p;throw Error('norm')}
let ws=[],act=[];for(let i=0;i<d;i++)if(cols[i])act.push(i);
for(let s=0;s<act.length;s++)for(let t=s+1;t<act.length;t++){let i=act[s],j=act[t];if(norm(cols[i])===norm(cols[j]))ws.push((1<<i)|(1<<j))}
for(let s=0;s<act.length;s++)for(let t=s+1;t<act.length;t++)for(let u=t+1;u<act.length;u++){let i=act[s],j=act[t],k=act[u];if(new Set([norm(cols[i]),norm(cols[j]),norm(cols[k])]).size===3)ws.push((1<<i)|(1<<j)|(1<<k))}
for(let J=0;J<(1<<d);J++){let a=act.filter(i=>!(J>>i&1));let r=a.length?Math.min(2,new Set(a.map(i=>norm(cols[i]))).size):0;let coordinate=(a.length===r),hit=ws.every(S=>S&J);if(coordinate!==hit)throw Error('column criterion');geom++;geomWitness+=ws.length;
if(p===2){let Z=rnd()&((1<<d)-1),e=0;for(let i=0;i<d;i++)if(Z>>i&1)e^=cols[i];function forbidden(x){let y=0;for(let i=0;i<d;i++)if(x>>i&1)y^=cols[i];return y===e}
let U=act.filter(i=>!(J>>i&1));if(U.length>=3){let [i,j,k]=U,[x,y,w]=[(Z^(1<<i)),(Z^(1<<j)),(Z^(1<<k))],maj=(x&y)|(x&w)|(y&w);if(!forbidden(Z)||forbidden(x)||forbidden(y)||forbidden(w)||maj!==Z||!forbidden(maj)||(x&J)!==(Z&J)||(y&J)!==(Z&J)||(w&J)!==(Z&J))throw Error('majority obstruction');majorityFail++}
else{let T=[];for(let a=0;a<(1<<U.length);a++){let x=Z&~U.reduce((s,i)=>s|(1<<i),0);for(let j=0;j<U.length;j++)if(a>>j&1)x|=1<<U[j];if(!forbidden(x))T.push(a)}for(let x of T)for(let y of T)for(let w of T){let m=(x&y)|(x&w)|(y&w);if(!T.includes(m))throw Error('bijunctive');}majorityPass++}
semantic++}
}}
for(let mode of [0,1])for(let z=0;z<400;z++){let d=3+z%7,m=4+z%10,K=1<<d;
let E=Array.from({length:m},()=>{let c=Array.from({length:d},()=>rnd()%4),a=[];for(let j=0;j<d;j++)if(c[j])a.push(j);let W=[];if(mode===0)for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(c[a[i]]===c[a[j]])W.push((1<<a[i])|(1<<a[j]));for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)for(let k=j+1;k<a.length;k++)if(mode===1||new Set([c[a[i]],c[a[j]],c[a[k]]]).size===3)W.push((1<<a[i])|(1<<a[j])|(1<<a[k]));return{c,a,W,w:1+rnd()%50}});
let den=5+z%9,x=Array(d).fill(0),y=Array(m).fill(0);
for(let t=0;t<den;t++){let J=rnd()%K;for(let j=0;j<d;j++)if(J>>j&1)x[j]++;for(let i=0;i<m;i++)if(E[i].W.some(S=>!(S&J)))y[i]++}
for(let i=0;i<m;i++)for(let S of E[i].W){let a=y[i];for(let j=0;j<d;j++)if(S>>j&1)a+=x[j];if(a<den)throw Error('fraction witness');lpConstraints++}
let J=0;for(let j=0;j<d;j++)if(4*x[j]>=den)J|=1<<j;let paid=0,pFrac=0;for(let i=0;i<m;i++){pFrac+=E[i].w*y[i];if(4*y[i]>=den){paid+=E[i].w;continue}if(E[i].W.some(S=>!(S&J)))throw Error('round');let a=E[i].a.filter(j=>!(J>>j&1));let r=a.length?Math.min(2,new Set(a.map(j=>E[i].c[j])).size):0;if(mode===0&&a.length!==r||mode===1&&a.length>2)throw Error('retained scope');roundChecks++}if(pop(J)*den>4*x.reduce((s,t)=>s+t,0)||paid*den>4*pFrac)throw Error('budget rounding');lp++}
return{geom,geomWitness,semantic,majorityFail,majorityPass,lp,lpConstraints,roundChecks};
}
if(typeof console!=='undefined') console.log(JSON.stringify(run()));
