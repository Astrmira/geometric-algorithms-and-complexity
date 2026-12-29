"use strict";
const assert=(v,m)=>{if(!v)throw Error(m)};
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a};
class Q{
 constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}assert(d>0n,'den');let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(v){v=as(v);return new Q(this.n*v.d+v.n*this.d,this.d*v.d)}
 sub(v){v=as(v);return new Q(this.n*v.d-v.n*this.d,this.d*v.d)}
 mul(v){v=as(v);return new Q(this.n*v.n,this.d*v.d)}
 div(v){v=as(v);return new Q(this.n*v.d,this.d*v.n)}
 neg(){return new Q(-this.n,this.d)} abs(){return this.n<0n?this.neg():this}
 cmp(v){v=as(v);let a=this.n*v.d-v.n*this.d;return a<0n?-1:a>0n?1:0}
 sign(){return this.n<0n?-1:this.n>0n?1:0} eq(v){return this.cmp(v)===0}
 floor(){let q=this.n/this.d;return this.n<0n&&this.n%this.d?q-1n:q}
 pow(e){return new Q(this.n**BigInt(e),this.d**BigInt(e))}
 str(){return this.n+'/'+this.d}
}
const as=x=>x instanceof Q?x:new Q(x), q=(a,b=1)=>new Q(BigInt(a),BigInt(b)), p2=e=>e>=0?q(1n<<BigInt(e)):q(1n,1n<<BigInt(-e));
const max=(...a)=>a.reduce((x,y)=>x.cmp(y)>=0?x:y),min=(...a)=>a.reduce((x,y)=>x.cmp(y)<=0?x:y);
function flog(x){assert(x.sign()>0,'log');let e=x.n.toString(2).length-x.d.toString(2).length;if(x.cmp(p2(e))<0)e--;assert(x.cmp(p2(e))>=0&&x.cmp(p2(e+1))<0,'log cert');return e}
function gridIdx(y,k,g){let n=k>=0?y.n<<BigInt(k):y.n,d=k>=0?y.d:y.d<<BigInt(-k);if(g){n=3n*n-BigInt(k%2===0?1:-1)*d;d*=3n}let t=n/d;return n<0n&&n%d?t-1n:t}
function sameCell(y,s,k,g){return gridIdx(y,k,g)===gridIdx(s,k,g)}


const ck=assert,sum=v=>v.reduce((a,b)=>a.add(b),q(0)),sub=(a,b)=>a.map((x,i)=>x.sub(b[i])),add=(a,b)=>a.map((x,i)=>x.add(b[i])),mul=(a,t)=>a.map(x=>x.mul(t)),dot=(a,b)=>sum(a.map((x,i)=>x.mul(b[i]))),norm2=a=>dot(a,a);
let C={gridShellChecks:0,gridCases:0,treeBanks:0,treeNodes:0,cloudChecks:0,frontierChecks:0,powerSigns:0,shellTests:0,partialImpliesShell:0,maxPartial:0,maxShell:0,netChecks:0,ghostMasks:0,ghostLinearSigns:0,ghostAssignments:0,ghostEvents:0,ghostAMGM:0};
function shellInt(d2,r2,h2){let a=d2+r2-h2;return a<=0n||a*a<=4n*d2*r2}
let gridCases=[],D=1024n;
let spheres=[
 {c:[0n,0n,0n],r:64n},{c:[0n,0n,0n],r:0n},{c:[1000n*D,0n,0n],r:1000n*D},
 {c:[100n*D,100n*D,100n*D],r2:3n*(100n*D)**2n},
 {c:[D/4n,0n,0n],r:D/8n},{c:[-D/16n,0n,0n],r:D/32n},
 {c:[500n*D,0n,0n],r:100n*D},{c:[D/8n,D/8n,D/8n],r2:3n*(D/8n)**2n}
];
for(let M of [16,32,64,128]){let h=D/BigInt(M),B=M/8,total=(2*B+1)**3,mx=0;for(let S of spheres){let count=0,R2=S.r2??S.r*S.r;for(let i=-B;i<=B;i++)for(let j=-B;j<=B;j++)for(let k=-B;k<=B;k++){let x=BigInt(i)*h-S.c[0],y=BigInt(j)*h-S.c[1],z=BigInt(k)*h-S.c[2];if(shellInt(x*x+y*y+z*z,R2,h*h))count++;C.gridShellChecks++}ck(count*M<=64*total,'grid shell probability constant kappa');mx=Math.max(mx,count*M/total);C.gridCases++}gridCases.push({M,total,maxScaledShellFraction:mx})}
function shellQ(x,c,rr,rad){let d=norm2(sub(x,c)),u=d.add(rr).sub(rad.pow(2));return u.sign()<=0||u.pow(2).cmp(d.mul(rr).mul(4))<=0}
let seed=0x19daf37;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}function int(n){return rnd()%n}
function comb(A,k){let out=[],a=[];function run(i){if(a.length===k){out.push([...a]);return}for(let j=i;j<=A.length-(k-a.length);j++){a.push(A[j]);run(j+1);a.pop()}}run(0);return out}
function solve(A,B){let n=B.length;A=A.map((r,i)=>[...r,B[i]]);for(let k=0;k<n;k++){let i=k;while(i<n&&A[i][k].sign()===0)i++;if(i===n)return null;[A[k],A[i]]=[A[i],A[k]];let v=A[k][k];A[k]=A[k].map(x=>x.div(v));for(let j=0;j<n;j++)if(j!==k){let a=A[j][k];A[j]=A[j].map((x,l)=>x.sub(a.mul(A[k][l])))}}return A.map(r=>r[n])}
function circum(L){let a=L[0],v=L.slice(1).map(u=>sub(u,a)),t=solve(v.map(x=>v.map(y=>dot(x,y))),v.map(x=>norm2(x).div(2)));if(!t)return null;let c=t.reduce((c,w,i)=>add(c,mul(v[i],w)),a);return {c,rr:norm2(sub(c,a))}}
let trees=[ [[[1,1,1],[1,1],1], [[1,1],[1,1]], [[1,1],1]], [[[[1,1],[1,1]],[[1,1],[1,1]]],[[[1,1],[1,1]],[[1,1],[1,1]]]], [[[[1,1],1],[[1,1],[1,1]],1],[[1,1],[1,1],[1,1]],[[1,1,1],[1,1],1],[[1,1],[1,1]]]];
function treeCheck(spec,K){
 let M=2**K,all=[],leaf=[],id=0;
 function make(sp,parent=null){let d=parent?parent.d+1:0,R=p2(-K*d),a=parent?add(parent.a,[0,1,2].map(()=>parent.R.mul(q(int(M/4+1)-M/8,M)))):[q(0),q(0),q(0)],u={id:id++,d,R,a,parent,kids:[],m:1};all.push(u);if(Array.isArray(sp)){u.kids=sp.map(x=>make(x,u));u.m=u.kids.reduce((a,v)=>a+v.m,0)}else leaf.push(u);return u}
 let root=make(spec),N=root.m;C.treeBanks++;C.treeNodes+=all.length;
 function below(u){return u.kids.length?u.kids.flatMap(below):[u]}
 for(let u of all)for(let v of below(u)){ck(norm2(sub(v.a,u.a)).cmp(u.R.pow(2).div(4))<=0,'actual cloud radius has slack');C.cloudChecks++}
 ck(new Set(leaf.map(u=>u.a.map(x=>x.str()).join('/'))).size===N,'distinct realized points');
 function front(u,s){return u.m<=s?[u]:u.kids.flatMap(v=>front(v,s))}
 let FS=Array.from({length:N},(_,i)=>front(root,i+1)),queries=[],seen=new Set();
 function Qadd(c,rr){if(rr.sign()<=0)return;let k=c.map(x=>x.str()).join(',')+'|'+rr.str();if(!seen.has(k)){seen.add(k);queries.push({c,rr})}}
 for(let u of all){let ds=[...new Map(leaf.map(v=>norm2(sub(u.a,v.a))).map(x=>[x.str(),x])).values()].sort((a,b)=>a.cmp(b));for(let i=0;i<ds.length-1;i++)Qadd(u.a,ds[i].add(ds[i+1]).div(2));}
 for(let S of FS.filter(v=>v.length>=4&&v.length<=N-1)){for(let a=0;a<12;a++){let i=[...new Set(Array.from({length:4},()=>int(S.length)))];if(i.length<2)continue;let Q=circum(i.map(k=>S[k].a));if(Q)Qadd(Q.c,Q.rr)}}
 let localMaxPartial=0,localMaxShell=0;
 for(let {c,rr} of queries){let H=new Set(leaf.filter(v=>{C.powerSigns++;return norm2(sub(v.a,c)).cmp(rr)<0}).map(u=>u.id));let shell=new Set(all.filter(u=>{C.shellTests++;return shellQ(u.a,c,rr,u.R)}).map(u=>u.id));
  for(let F of FS){let partial=0,k=0;for(let u of F){let kids=below(u),h=kids.filter(x=>H.has(x.id)).length;if(shell.has(u.id))k++;if(h>0&&h<kids.length){partial++;ck(shell.has(u.id),'actual partial node has sphere in cloud');C.partialImpliesShell++}}C.frontierChecks++;localMaxPartial=Math.max(localMaxPartial,partial);localMaxShell=Math.max(localMaxShell,k);ck(k<12,'sampled shell bound for this finite bank')}
  for(let r=1;r<=H.size;r++){let s=Math.floor((r-1)/11);let net=s===0?leaf:FS[s-1].map(u=>below(u)[0]);ck(net.some(u=>H.has(u.id)),'tested adaptive frontier net');C.netChecks++}
 }
 C.maxPartial=Math.max(C.maxPartial,localMaxPartial);C.maxShell=Math.max(C.maxShell,localMaxShell);
 let depths=leaf.reduce((a,u)=>a+u.d,0)/N;
 return {N,K,totalNodes:all.length,queries:queries.length,localMaxPartial,localMaxShell,meanDepth:depths};
}
let treeResults=trees.map((sp,i)=>treeCheck(sp,[5,7,6][i]));
// An exact finite ghost-pool shuffle stress: actual shell masks from spheres
// with rational radii, then exhaustive one-real-index-per-pool assignments.
let t=6,m=4,B=2,groups=[];
for(let i=0;i<t;i++){let t0=q(i-2,7),D=q(1).add(t0.pow(2)),v=[q(1).sub(t0.pow(2)).div(D),t0.mul(2).div(D),q(0)],rad=q(1,64+i*8),G=[];for(let off of [q(0),rad.div(2),rad.mul(3),rad.mul(-3)])G.push({a:mul(v,q(1).add(off)),rad});groups.push(G)}
let masks=new Map();
for(let i=0;i<75;i++){let c=i===0?[q(0),q(0),q(0)]:[0,1,2].map(()=>q(int(17)-8,64)),R=i===0?q(1):q(int(17)+24,32),rr=R.pow(2),mask=groups.map(G=>G.map(p=>{let d2=norm2(sub(p.a,c)),b=shellQ(p.a,c,rr,p.rad),lin1=d2.sub(rr).sub(R.mul(p.rad).mul(2)).sub(p.rad.pow(2)),lin2=d2.sub(rr).add(R.mul(p.rad).mul(2)).sub(p.rad.pow(2));ck(b===(lin1.sign()<=0&&(R.cmp(p.rad)<=0||lin2.sign()>=0)),'affine-lift band predicates');C.ghostLinearSigns++;return b}));
 let h=mask.map(v=>v.reduce((a,b)=>a+Number(b),0));if(h.reduce((a,b)=>a+b,0)<=B*t){let prod=h.reduce((a,b)=>a*b,1);ck(prod<=B**t,'shuffle AMGM');C.ghostAMGM++;masks.set(mask.flat().join(''),{mask,prod})}}
let counts=new Map([...masks].map(([k])=>[k,0]));for(let i=0;i<m**t;i++){let j=i,choice=[];for(let u=0;u<t;u++){choice.push(j%m);j=Math.floor(j/m)}let yes=false;for(let [key,{mask}] of masks)if(choice.every((c,u)=>mask[u][c])){counts.set(key,counts.get(key)+1);yes=true}C.ghostAssignments++;if(yes)C.ghostEvents++}
for(let [key,{prod}] of masks)ck(counts.get(key)===prod,'exact product distinguished-index probability');ck(C.ghostEvents<=masks.size*B**t,'union bound exact');C.ghostMasks=masks.size;
ck(C.maxPartial>0&&C.partialImpliesShell>0&&C.ghostMasks>2&&C.ghostEvents>0,'nonvacuous geometry controls');
let result={checks:C,gridCases,treeResults,ghost:{t,m,B,masks:masks.size,unionCount:C.ghostEvents}};if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;