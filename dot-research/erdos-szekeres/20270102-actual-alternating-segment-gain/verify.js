let seed=123;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}function ori(a,b,c){return (b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)}function actual(P){let n=P.length,H=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++){let U=Array.from({length:n},()=>Array(n).fill(0)),C=Array.from({length:n},()=>Array(n).fill(0));for(let j=i+1;j<n;j++){U[i][j]=C[i][j]=1;let u=1,c=1;for(let k=i+1;k<j;k++)for(let a=i;a<k;a++){let s=ori(P[a],P[k],P[j]);if(s>0n&&U[a][k])U[k][j]=Math.max(U[k][j],U[a][k]+1);if(s<0n&&C[a][k])C[k][j]=Math.max(C[k][j],C[a][k]+1);u=Math.max(u,U[k][j]);c=Math.max(c,C[k][j])}H[i][j]=u+c}}return H}
function floorRat(n,d){let q=n/d,r=n%d;return q-(r<0n?1n:0n)}
function cmp(a,b){return a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0}
function mk(n,mask,flags){
const N=10000n;
let O=Array.from({length:n},(_,i)=>({x:BigInt(i)*N,y:i===0||i===n-1?0n:(((mask>>(i-1))&1)?1n:-1n)*BigInt(i*(n-1-i))*N,inner:false}));
let P=[...O],gaps=[];
for(let g=0;g<n-1;g++){
let k=1+(g===0&&(flags&1)?1:0)+(g===n-2&&(flags&2)?1:0),G=[];
for(let p=0;p<k;p++){
let ok=false;
for(let it=0;it<1000&&!ok;it++){
let x=O[g].x+BigInt(100+rnd(9800));if(P.some(v=>v.x===x))continue;
let lo=null,hi=null;
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(O[i].x<x&&x<O[j].x){let y=[O[i].y*(O[j].x-x)+O[j].y*(x-O[i].x),O[j].x-O[i].x];if(lo===null||cmp(y,lo)<0)lo=y;if(hi===null||cmp(y,hi)>0)hi=y}
let min=floorRat(lo[0],lo[1])+2n,max=floorRat(hi[0],hi[1])-1n;if(max<min)continue;
let h={x,y:min+BigInt(rnd(Number(max-min+1n))),inner:true};let bad=false;
for(let i=0;i<P.length&&!bad;i++)for(let j=i+1;j<P.length;j++)if(ori(P[i],P[j],h)===0n){bad=true;break}
if(bad)continue;
P.push(h);G.push(h);ok=true
}
if(!ok)throw Error('sampling')
}
G.sort((a,b)=>a.x<b.x?-1:1);gaps.push(G)
}
let left=(flags&1)?gaps[0][0]:O[0],right=(flags&2)?gaps.at(-1).at(-1):O[n-1];
return P.filter(p=>left.x<=p.x&&p.x<=right.x).sort((a,b)=>a.x<b.x?-1:1)
}
let count=0,pairs=0,minGain=999,byFlags=[0,0,0,0];
for(let n=3;n<=9;n++)for(let mask=0;mask<(1<<(n-2));mask++)for(let flags=0;flags<4;flags++)for(let rep=0;rep<20;rep++){
let P=mk(n,mask,flags),H=actual(P),T=P.map((p,i)=>(p.inner||i===0||i===P.length-1)?i:-1).filter(i=>i>=0),max=-99;
for(let a=0;a<T.length;a++)for(let b=a+1;b<T.length;b++){
let i=T[a],j=T[b],outer=P.slice(i,j+1).filter(p=>!p.inner).length,allow=outer+Number(P[i].inner)+Number(P[j].inner);
max=Math.max(max,H[i][j]-allow);pairs++;
}
if(max<1)throw Error('counterexample '+JSON.stringify(P.map(p=>[String(p.x),String(p.y),p.inner])));
minGain=Math.min(minGain,max);count++;byFlags[flags]++;
}
console.log(JSON.stringify({count,pairs,minGain,byFlags,seed}));
