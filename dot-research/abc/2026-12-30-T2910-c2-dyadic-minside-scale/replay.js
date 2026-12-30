"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;
const floorQ=x=>{let a=x.a,b=x.b,z=a/b;if(a<0n&&a%b!==0n)z--;return z},pow2=j=>j>=0?q(1n<<B(j)):dyad(-j);
function cell(p,j){let L=pow2(j);return p.map(x=>floorQ(x.div(L)))}
function first(p,q0){let lo=-1800,hi=1800;
 const sep=j=>{let a=cell(p,j),b=cell(q0,j),gap=a.reduce((s,x,i)=>{let y=abs(x-b[i])-1n;return s+(y>0n?y*y:0n)},0n);return gap>=16n};
 assert(sep(lo)&&!sep(hi),"bounds for dyadic search");while(hi-lo>1){let j=Math.floor((hi+lo)/2);if(sep(j))lo=j;else hi=j;}
 let a=cell(p,lo),b=cell(q0,lo),ka=a.join(","),kb=b.join(","),swap=ka>kb;return {j:lo,key:[lo,swap?kb:ka,swap?ka:kb].join("/"),swap};
}
function makecover(P){let H=new Map(),pairs=0;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let a=first(P[i],P[j]);if(!H.has(a.key))H.set(a.key,{j:a.j,A:new Set(),B:new Set(),num:0});let z=H.get(a.key);z.A.add(a.swap?j:i);z.B.add(a.swap?i:j);z.num++;pairs++;}let min=0,max=0;for(let z of H.values()){assert(z.num===z.A.size*z.B.size,"exact biclique cover");assert([...z.A].every(i=>!z.B.has(i)),"disjoint sides");min+=Math.min(z.A.size,z.B.size);max+=Math.max(z.A.size,z.B.size)}return{H,min,max,pairs}}
let result={coverBanks:[],physicalBanks:[],pairCoverChecks:0,physicalPowerChecks:0,tangentBankChecks:0,curvatureChecks:0,halfspaceSubsetChecks:0,chargeableChecks:0};
for(let seed=0;seed<6;seed++){let P=seed===5?Array.from({length:32},(_,i)=>[q(i%16).add(i>=16?pow2(100):q(0)),q(i%4),q(Math.floor(i/4)%4)]):seed===4?Array.from({length:64},(_,i)=>v(i%4,Math.floor(i/4)%4,Math.floor(i/16))):Array.from({length:36},(_,i)=>{let e=(i-18)*(seed+1)*3,base=pow2(e);return [base,base.mul(q((i*13+seed)%31-15,17)),base.mul(q((i*29+seed*3)%37-18,19))]});
 let C=makecover(P);result.pairCoverChecks+=C.pairs;
 let sampled=[];for(let t of [1,2,4,8]){let labels=new Set(P.map((_,i)=>i).filter(i=>(i*7919+seed*31)%t===0));let survivors=0;for(let z of C.H.values())if([...z.A].some(i=>labels.has(i))&&[...z.B].some(i=>labels.has(i)))survivors++;let heavy=[...C.H.values()].filter(z=>Math.min(z.A.size,z.B.size)>=t).length;sampled.push({t,labels:labels.size,survivors,heavyPairs:heavy})}
 result.coverBanks.push({seed,N:P.length,pairs:C.H.size,minSideWeight:C.min,largerSideWeight:C.max,sampled});
}
for(let virtual of [false,true]){
 let L=pow2(virtual?500:180),rho=dyad(240),r=rho.mul(dyad(50)),off=virtual?r.div(4):q(0),disk=virtual?r.div(2):r,margin=disk.pow(2).div(2),R2=L.pow(2).add(margin),marks=[],P=[];
 for(let i=1;i<=10;i++){let s=q(i).div(L.mul(2)),d=q(1).add(s.pow(2)),o=[L.mul(2).mul(s).div(d),q(0),L.mul(q(1).sub(s.pow(2))).div(d)],normal=scale(o,q(1).div(L)),p=sub(o,scale(normal,off)),tx=[normal[2],q(0),normal[0].neg()],ty=v(0,1,0);assert(norm(normal).eq(1)&&norm(tx).eq(1)&&dot(normal,tx).eq(0));
  let id=P.length;P.push(p);marks.push(id);assert(norm(p).cmp(R2)<0);result.physicalPowerChecks++;
  for(let rr of [disk,rho])for(let e of [tx,ty])for(let a of [-1,1]){let w=add(o,scale(e,rr.mul(a)));assert(norm(w).cmp(R2)>0,"true neighbor miss");if(rr.eq(disk))assert(norm(sub(w,p)).cmp(r.pow(2))<=0,"witness radius");P.push(w);result.tangentBankChecks++;result.physicalPowerChecks++}
 }
 for(let id of marks){let ix=P.map((p,i)=>({i,d:norm(sub(P[id],p))})).filter(x=>x.i!==id).sort((a,b)=>a.d.cmp(b.d)).map(x=>x.i);for(let i=0;i<8;i++)assert(norm(P[ix[i]]).cmp(R2)>0&&ix[i]>id&&ix[i]<=id+8,"actual nearest bank");assert(norm(sub(P[id],P[ix[7]])).cmp(rho.pow(2))>=0);}
 let C=makecover(P);result.pairCoverChecks+=C.pairs;let charge=new Set(),G=marks.map(i=>P[i]),D2=q(0);for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++)D2=max(D2,norm(sub(G[i],G[j])));let Dexp=0;while(pow2(2*Dexp+2).cmp(D2)<=0)Dexp++;while(pow2(2*Dexp).cmp(D2)>0)Dexp--;let D=pow2(Dexp);
 for(let i=0;i<marks.length;i++)for(let j=i+1;j<marks.length;j++){let pi=marks[i],pj=marks[j];assert(norm(sub(P[pi],P[pj])).mul(1024).cmp(D2)>0,"all distinct good pairs far");let a=first(P[pi],P[pj]),z=C.H.get(a.key);let chosen=z.A.size<=z.B.size? (z.A.has(pi)?pi:pj):(z.B.has(pi)?pi:pj);charge.add(chosen);assert(Dexp-a.j>=0&&Dexp-a.j<=10,"far pair scale code");result.chargeableChecks++}
 assert(charge.size>=marks.length-1);
 // Common flat graph transform about north pole, with reflected z coordinate.
 let x0=[q(0),q(0),L],lam=D.div(L.mul(2)),tau=margin.neg().div(L.mul(D).mul(2)),lp=lam.mul(q(1).add(dyad(20))),deep=0;
 for(let i=0;i<P.length;i++){let p=P[i],u=[p[0].div(D),p[1].div(D),L.sub(p[2]).div(D)],f=u[2].sub(lam.mul(norm(u))).sub(tau),g=R2.sub(norm(p));assert(f.eq(lam.mul(g).div(D.pow(2))),"physical graph normalization");
  let h=u[2].sub(lp.mul(norm(u))).sub(tau);
  if(h.cmp(0)>0)assert(g.cmp(0)>0,"true halfspace subset");
  result.halfspaceSubsetChecks++;
  if(marks.includes(i)){let V=u[2].sub(tau).div(lam);assert(V.sub(norm(u)).eq(g.div(D.pow(2))),"curvature variance margin");result.curvatureChecks++;if(h.cmp(0)>0)deep++;}
 }
 assert(virtual?deep===marks.length:deep===0);
 result.physicalBanks.push({virtual,N:P.length,hits:marks.length,rhoBits:240,diskBits:290,actualRadiusBits:virtual?500:180,Dexp,chargeable:charge.size,coverPairs:C.H.size,minSideWeight:C.min,largerSideWeight:C.max,deep})
}
console.log(JSON.stringify(result,null,2));