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


const ck=assert,p3=e=>e>=0?q(3n**BigInt(e)):q(1n,3n**BigInt(-e)),sum=v=>v.reduce((a,b)=>a.add(b),q(0)),norm2=v=>sum(v.map(x=>x.pow(2))),sub=(a,b)=>a.map((x,i)=>x.sub(b[i])),scale=(a,t)=>a.map(x=>x.mul(t));
let C={labels:0,balls:0,gridQueries:0,pointSigns:0,innerContainment:0,outerContainment:0,branchCharges:0,branchNodes:0,parentWhole:0,innerMasks:0,outerMasks:0,innerPackReps:0,innerPackComparisons:0,innerOverlapChecks:0,outerMonotoneChecks:0,deepScaleMarks:0,profileQualifiers:0};
let P=[];
for(let i=0;i<72;i++){let t=q((i%9)-4,6),s=q(Math.floor(i/9)-3,5),D=q(1).add(t.pow(2)).add(s.pow(2)),v=[t.mul(2).div(D),s.mul(2).div(D),q(1).sub(t.pow(2)).sub(s.pow(2)).div(D)],k=[2,4,8,13,20,35][i%6],rad=q(1).add(p3(-k).mul(i%4===0?1:-1));P.push(scale(v,rad))}
for(let i=0;i<12;i++)P.push([q(i%4-1,8),q((i*3)%9-4,12),q((i*5)%11-5,10)]);
for(let i=0;i<8;i++)P.push([q(2+i,3),q(1,7).add(p3(-25-i)),q(-1,4)]);
P=P.map((p,i)=>({p,i}));let N=P.length;C.labels=N;
function mask(P,fn){let m=0n;for(let x of P)if(fn(x.p))m|=1n<<BigInt(x.i);return m}
function pc(x){let n=0;while(x){n++;x&=x-1n}return n}
function inBall(p,c,R){return norm2(sub(p,c)).cmp(R.pow(2))<0}
function idx(x,k,sh){return x.div(p3(k)).sub(sh).floor()}
function key(a){return a.map(String).join('/')}
function same(a,b){return a.every((x,i)=>x===b[i])}
let branches=new Map(),records=[];
for(let c of [[q(0),q(0),q(0)],[q(1,8),q(-1,9),q(1,10)],[q(1,2),q(0),q(1,3)],[q(2),q(1,3),q(0)]])for(let R of [q(1),q(1).sub(p3(-8)),q(1).add(p3(-20)),q(1,2),q(4,3),q(2)]){
 let S=mask(P,p=>inBall(p,c,R));if(!S)continue;C.balls++;let k=0;while(p3(k).cmp(R.mul(8))<0)k++;while(p3(k-1).cmp(R.mul(8))>=0)k--;
 let rec={c,R,S,queries:[]};
 for(let h of [6,7,9,13,20,30,45]){
  let delta=p3(-h).mul(128),outer=R.mul(q(1).add(delta)),inner=R.mul(q(1).sub(delta)),ri=R.mul(q(1).sub(delta.div(2))),ro=R.mul(q(1).add(delta.div(2)));
  let sh=c.map(a=>[q(0),q(1,2)].find(s=>idx(a.sub(outer),k,s)===idx(a.add(outer),k,s)));ck(sh.every(x=>x!==undefined),'one fixed shifted parent contains outer ball');
  let par=c.map((x,i)=>idx(x,k,sh[i])),parKey=key(par),skey=sh.map(x=>x.str()).join(','),parMask=mask(P,p=>same(p.map((x,i)=>idx(x,k,sh[i])),par)),Tm=0n,Tp=0n;
  for(let x of P){let p=x.p;if(!((parMask>>BigInt(x.i))&1n))continue;let cell=p.map((v,i)=>idx(v,k-h,sh[i])),ctr=cell.map((v,i)=>q(v).add(sh[i]).add(q(1,2)).mul(p3(k-h)));if(inBall(ctr,c,ri))Tm|=1n<<BigInt(x.i);if(inBall(ctr,c,ro))Tp|=1n<<BigInt(x.i);ck(R.mul(delta).div(4).pow(2).cmp(norm2(sub(ctr,p)))>=0,'true subcell center slack');C.pointSigns++}
  let Si=mask(P,p=>inBall(p,c,inner)),So=mask(P,p=>inBall(p,c,outer));ck((Si&~Tm)===0n&&(Tm&~S)===0n,'actual inner sandwich');C.innerContainment++;ck((S&~Tp)===0n&&(Tp&~So)===0n,'actual outer sandwich');C.outerContainment++;C.innerMasks+=pc(Tm);C.outerMasks+=pc(Tp);C.deepScaleMarks+=pc(Si);
  for(let T of [Tm,Tp])if(T&&T!==parMask){let A=P.find(x=>((T>>BigInt(x.i))&1n)),B=P.find(x=>(((parMask&~T)>>BigInt(x.i))&1n));let d=0;while(d<=h&&same(A.p.map((v,i)=>idx(v,k-d,sh[i])),B.p.map((v,i)=>idx(v,k-d,sh[i]))))d++;ck(1<=d&&d<=h,'branch within h');let lev=k-d+1,bc=key(A.p.map((v,i)=>idx(v,lev,sh[i]))),kk=lev+'/'+bc;if(!branches.has(skey))branches.set(skey,new Set());branches.get(skey).add(kk);C.branchCharges++}else if(T)C.parentWhole++;
  if(rec.queries.length){let last=rec.queries.at(-1);ck((last.Si&~Si)===0n&&(So&~last.So)===0n,'inner inc/outer dec shrink profile');C.outerMonotoneChecks++}
  rec.queries.push({h,Si,So,Tm,Tp});C.gridQueries++;
 }
 records.push(rec)
}
for(let z of branches.values()){ck(z.size<=N-1,'compressed occupied hierarchy branch count');C.branchNodes+=z.size}
function reps(L,k){let out=[];for(let v of L){let f=out.find(z=>2*pc(z.T^v.T)<=k);if(!f)out.push(v);else C.innerPackComparisons++}return out}
let u=1;
for(let h of [6,7,9,13,20,30,45]){let L=[];for(let A of records){let Z=A.queries.find(z=>z.h===h);if(pc(Z.Si)>=u*(h+1)){L.push({T:Z.Tm,S:A.S});C.profileQualifiers++}}
 for(let k=Math.ceil(u*(h+1));k<=N;k*=2){let part=L.filter(z=>pc(z.T)>=k&&pc(z.T)<2*k);if(!part.length)continue;let R=reps(part,k);C.innerPackReps+=R.length;for(let a of part){let z=R.find(b=>2*pc(b.T^a.T)<=k);ck(z&&2*pc(z.T&a.S)>=k,'pooled inner rep intersects true ball at half depth');C.innerOverlapChecks++}}
}
ck(C.branchCharges>0&&C.innerOverlapChecks>0&&C.deepScaleMarks>0,'nonvacuous uniform radial controls');
let result={checks:C,stock:{N,queries:records.length,h:[6,7,9,13,20,30,45],u}};
if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;