// Exhaustive finite private matrix bank r=2,K=GF2,h=7, several actual binary linear corrections.
function run(){const r=2,h=7,d=r*h,R=r*r;let seed=1;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>12)&15}function rank(v){let a=v.slice(),k=0;for(let j=0;j<R;j++){let p=k;while(p<a.length&&!((a[p]>>j)&1))p++;if(p===a.length)continue;[a[k],a[p]]=[a[p],a[k]];for(let q=k+1;q<a.length;q++)if((a[q]>>j)&1)a[q]^=a[k];k++}return k}
const Bs=[Array(d).fill(0),Array.from({length:d},(_,j)=>1<<(j%4)),Array.from({length:d},rand),Array.from({length:d},rand)];
let out=[];for(const B of Bs){let hist=Array(R+1).fill(0);for(let X=0;X<1<<d;X++){let cols=[];for(let j=0;j<r;j++)for(let k=0;k<h;k++){let v=B[j*h+k];for(let i=0;i<r;i++)if((X>>(i*h+k))&1)v^=1<<(i*r+j);cols.push(v)}hist[rank(cols)]++}let bad=(1<<d)-hist[R];if(bad*15>4*(1<<d))throw Error("bound");out.push({B,hist,bad,choices:1<<d})}
return {r,h,fields:"GF2",out,scope:"finite matrix-bank linear correction examples; not exhaustive B or raw D4 replay"}}
run()
