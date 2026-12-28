'use strict';
// Pure private-group affine min response arrangement check, rank1 feature.
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function rat(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]}
const A=(x,y)=>rat(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),M=(x,y)=>rat(x[0]*y[0],x[1]*y[1]),D=(x,y)=>rat(x[0]*y[1],x[1]*y[0]),cmp=(x,y)=>x[0]*y[1]<y[0]*x[1]?-1:x[0]*y[1]>y[0]*x[1]?1:0,one=rat(1);
function test(p){
 const m=4,n=5,B=[];for(let j=0;j<m;j++)B.push(Array.from({length:4},(_,k)=>({a:((j+1)*(k+2)+p)%7-3,b:((j+3)*k+p*3)%11-5})));
 const cuts=new Map;for(const G of B)for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++)if(G[i].a!==G[j].a){const u=rat(G[j].b-G[i].b,G[i].a-G[j].a);cuts.set(u.join('/'),u)}
 const L=[...cuts.values()].sort(cmp),samples=L.length?[A(L[0],rat(-1)),...L.slice(0,-1).map((u,i)=>D(A(u,L[i+1]),rat(2))),A(L.at(-1),one)]:[rat(0)];
 const argmin=(G,u)=>G.reduce((i,z,j)=>cmp(A(M(rat(z.a),u),rat(z.b)),A(M(rat(G[i].a),u),rat(G[i].b)))<0?j:i,0);
 const modes=samples.map(u=>B.map(G=>argmin(G,u))),rows=Array.from({length:1<<n},(_,x)=>{const z=Array.from({length:n},(_,i)=>x>>i&1),u=z.reduce((s,v,i)=>s+v*(i%2?2:-1),0),base=z.reduce((s,v,i)=>s+v*((p+i)%3-1),0),ok=!(z[0]&&z[1])&&(!z[2]||z[3]);return{x,u,base,ok}});
 const val=(x,mode)=>x.base+B.reduce((s,G,j)=>s+G[mode[j]].a*x.u+G[mode[j]].b,0),project=x=>x.base+B.reduce((s,G)=>s+Math.min(...G.map(z=>z.a*x.u+z.b)),0);
 for(const x of rows){if(!modes.some(z=>val(x,z)===project(x)))throw Error('boundary tie coverage')}
 const opt=Math.min(...rows.filter(x=>x.ok).map(project)),opt2=Math.min(...modes.flatMap(z=>rows.filter(x=>x.ok).map(x=>val(x,z))));if(opt!==opt2)throw Error('arrangement optimum');
 return{cells:modes.length,assign:rows.length}
}
function run(){let cells=0,checks=0;for(let p=0;p<20;p++){const r=test(p);cells+=r.cells;checks+=r.assign}return{cases:20,cells,checks}}
if(typeof module!=='undefined')module.exports={run};
if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
