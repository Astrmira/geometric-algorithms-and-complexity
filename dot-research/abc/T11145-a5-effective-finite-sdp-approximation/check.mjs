import assert from "node:assert/strict";
let checks=0,tailBanks=0,roundBanks=0,repairBanks=0,gapBanks=0,occupiedBanks=0;
const gcd=(a,b)=>{if(a<0n)a=-a;while(b){[a,b]=[b,a%b]}return a};
class Q{constructor(a,b=1n){a=BigInt(a);b=BigInt(b);assert(b!==0n);if(b<0n){a=-a;b=-b}const g=gcd(a,b);this.a=a/g;this.b=b/g}
 static of(x){return x instanceof Q?x:new Q(x)}
 add(x){x=Q.of(x);return new Q(this.a*x.b+x.a*this.b,this.b*x.b)}
 sub(x){x=Q.of(x);return new Q(this.a*x.b-x.a*this.b,this.b*x.b)}
 mul(x){x=Q.of(x);return new Q(this.a*x.a,this.b*x.b)}
 div(x){x=Q.of(x);return new Q(this.a*x.b,this.b*x.a)}
 sq(){return this.mul(this)}
 abs(){return this.a<0n?new Q(-this.a,this.b):this}
 cmp(x){x=Q.of(x);const t=this.a*x.b-x.a*this.b;return t<0n?-1:t>0n?1:0}
 floor(){assert(this.a>=0n);return this.a/this.b}
 ceil(){assert(this.a>=0n);return (this.a+this.b-1n)/this.b}
}
const z=new Q(0),o=new Q(1),sum=a=>a.reduce((v,x)=>v.add(x),z),min=(a,b)=>a.cmp(b)<=0?a:b,max=(a,b)=>a.cmp(b)>=0?a:b;
const eq=(a,b)=>{assert(a.cmp(b)===0);checks++},ge=(a,b)=>{assert(a.cmp(b)>=0);checks++},ok=b=>{assert(b);checks++};
let seed=191751;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
for(let rep=0;rep<55;rep++){
 // Scaled-down but exact threshold-ladder parameters; full epsilon-driven
 // bounds are deliberately enormous and need not be materialized in tests.
 const mu=new Q(3+rep%3),rho=new Q(1+rep%2,4),del=new Q(1+rep%2,2),l0=new Q(1,4),base=o.add(del);
 const U0=new Q(mu.mul(base).mul(64).div(rho.mul(del)).ceil()+1n);
 let low=[],l=l0;while(l.cmp(U0)<0){low.push(l);l=l.mul(base)}const N=low.length;
 const kap=min(new Q(1,2),rho.mul(l0).div(mu.mul(128*(N+1))));
 const tau=[new Q(1,4)];for(let j=0;j<N;j++)tau.push(tau.at(-1).mul(kap));
 const tmin=tau.at(-1),U1=max(U0,new Q(mu.mul(128).div(rho.mul(tmin)).ceil()));
 // Actual positive type margins and count proportions with exact mean mu.
 // Include sparse extreme far mass deliberately.
 const pairs=[];
 for(let j=0;j<Math.min(N,8);j++){const ix=4+(j*3)%(N-4),m=low[ix],t=tau[j].mul(new Q(1,4));pairs.push({m,p:mu.mul(t).div(m)})}
 const farM=U1.mul(2),farT=new Q(1,30);pairs.push({m:farM,p:mu.mul(farT).div(farM)});
 const highM=U0.mul(2),highT=new Q(1,100);pairs.push({m:highM,p:mu.mul(highT).div(highM)});
 const p0=o.sub(sum(pairs.map(x=>x.p))),m0=mu.sub(sum(pairs.map(x=>x.p.mul(x.m)))).div(p0);ge(p0,z);ge(m0,l0);pairs.push({m:m0,p:p0});
 eq(sum(pairs.map(x=>x.p)),o);eq(sum(pairs.map(x=>x.p.mul(x.m))),mu);
 const bins=new Map;
 for(const {m,p} of pairs){let l=l0,a=0;while(l.mul(base).cmp(m)<=0){l=l.mul(base);a++;}ok(l.cmp(m)<=0&&l.mul(base).cmp(m)>0);
 if(!bins.has(a))bins.set(a,{l,p:z,t:z});const x=bins.get(a);x.p=x.p.add(p);x.t=x.t.add(p.mul(m).div(mu));}
 const valid=tau.find(t=>[...bins.values()].filter(x=>x.l.cmp(U0)<0).every(x=>x.t.cmp(t.mul(kap))<0||x.t.cmp(t)>=0));ok(valid!==undefined);ge(valid,tmin);
 let pl=z,ph=z,pf=z;for(const x of bins.values()){if(x.l.cmp(U1)>=0)pf=pf.add(x.p);else if(x.t.cmp(valid)<0){if(x.l.cmp(U0)<0){ok(x.t.cmp(kap.mul(valid))<0);pl=pl.add(x.p)}else ph=ph.add(x.p)}} 
 ge(rho.mul(valid).div(128),pl);ge(rho.mul(valid).div(64),ph);ge(rho.mul(valid).div(128),pf);
 ge(rho.mul(valid).div(32),pl.add(ph).add(pf));
 for(const x of bins.values())if(x.l.cmp(U1)<0&&x.t.cmp(valid)>=0){ge(x.t,tmin);ge(x.p,mu.mul(tmin).div(U1.mul(2)))}
 tailBanks++;
 // Explicit adversarial occupancy: N of N+1 bands occupied, then a valid
 // empty half-open band (including exact boundary cases).
 const missing=rep%(N+1),occ=tau.flatMap((t,j)=>j===missing?[]:[j%2?t.mul(kap):t.mul(o.add(kap)).div(2)]);
 const idx=tau.findIndex(t=>occ.every(x=>x.cmp(t.mul(kap))<0||x.cmp(t)>=0));ok(idx===missing);occupiedBanks++;
}
for(let rep=0;rep<90;rep++){
 const k=1+rand(6),weights=Array.from({length:k},()=>new Q(1+rand(23))),tot=sum(weights),pi=weights.map(x=>x.div(tot)),m=Array.from({length:k},()=>new Q(4+rand(10),3));
 const mu=sum(pi.map((x,i)=>x.mul(m[i]))),pi0=pi.reduce(min).div(3),B=new Q(12),m0=new Q(1,4),eta=new Q(1,20000),ep=eta.mul(pi0).div(new Q(16*k).mul(B));
 const N= new Q(2*k).div(ep).ceil(),P0=new Q(16*k).div(eta.mul(pi0)).ceil(),P=mu.b*((P0+mu.b-1n)/mu.b);
 const pp=pi.slice(0,-1).map(x=>new Q(x.mul(N).floor(),N));pp.push(o.sub(sum(pp)));
 const mm=m.slice(0,-1).map(x=>new Q(x.mul(P).floor(),P));mm.push(mu.sub(sum(pp.slice(0,-1).map((x,i)=>x.mul(mm[i])))).div(pp[k-1]));
 eq(sum(pp),o);eq(sum(pp.map((x,i)=>x.mul(mm[i]))),mu);
 for(let i=0;i<k;i++){ge(pp[i],pi0);ge(eta,pp[i].sub(pi[i]).abs());ge(eta,mm[i].sub(m[i]).abs());ge(mm[i],m0);ge(B,mm[i]);eq(new Q(N%pp[i].b),z)}
 for(let i=0;i<k-1;i++)eq(new Q(P%mm[i].b),z);
 const nlast=pp[k-1].mul(N).a;eq(new Q((P*nlast)%mm[k-1].b),z);
 roundBanks++;
}
function margins(U){return U[0].map((_,i)=>sum(U.map(r=>r[i])))}
function fill(U,target){
 let have=margins(U);
 for(let i=0;i<target.length;i++){let excess=max(z,have[i].sub(target[i]));for(let j=0;j<U.length&&excess.cmp(z)>0;j++){const x=min(excess,U[j][i]);U[j][i]=U[j][i].sub(x);excess=excess.sub(x)}eq(excess,z)}
 have=margins(U);for(let j=0;j<U.length;j++){let rem=o.sub(sum(U[j]));ge(rem,z);for(let i=0;i<target.length&&rem.cmp(z)>0;i++){const a=min(rem,target[i].sub(have[i]));ge(a,z);U[j][i]=U[j][i].add(a);have[i]=have[i].add(a);rem=rem.sub(a)}eq(rem,z)}have.forEach((x,i)=>eq(x,target[i]));return U;
}
function typeMom(U,typ,k){
 const T=typ.filter(x=>x>=0).length; // used only for selected count below
 const ee=Array(k).fill(z),mass=Array(k).fill(z),B=Array.from({length:k},()=>Array(k).fill(z));
 for(const r of U){let q=Array(k).fill(z);for(let i=0;i<r.length;i++)if(typ[i]>=0){const a=typ[i];q[a]=q[a].add(r[i]);ee[a]=ee[a].add(r[i].sq())}
 for(let a=0;a<k;a++){mass[a]=mass[a].add(q[a]);for(let b=0;b<k;b++)B[a][b]=B[a][b].add(q[a].mul(q[b]))}}
 return{ee,mass,B};
}
for(let rep=0;rep<90;rep++){
 const k=2+rand(3),counts=Array.from({length:k},()=>2+rand(5)),T=counts.reduce((x,y)=>x+y,0),M=T+Math.ceil(T/2),mu=new Q(M,T);
 const typ=counts.flatMap((n,a)=>Array(n).fill(a)),oldMargins=Array(T).fill(mu);
 const U=Array.from({length:M},()=>{const r=Array(T).fill(0);for(let x=0;x<12;x++)r[rand(T)]++;return r.map(x=>new Q(x,12))});fill(U,oldMargins);
 const a=rand(k),b=(a+1+rand(k-1))%k,removed=typ.indexOf(a),newTyp=[...typ,b];newTyp[removed]=-1;
 const V=U.map(r=>[...r,z]);for(const r of V)r[removed]=z;
 const nc=counts.slice();nc[a]--;nc[b]++;
 const tar=Array.from({length:k},()=>mu);tar[a]=tar[a].add(new Q(1,50));tar[b]=tar[b].sub(new Q(nc[a],50*nc[b]));
 const target=newTyp.map(a=>a<0?z:tar[a]);eq(sum(target),new Q(M));fill(V,target);
 const oldExt=U.map(r=>[...r,z]),mass=sum(V.flatMap((r,j)=>r.map((x,i)=>x.sub(oldExt[j][i]).abs()))),old=typeMom(oldExt,[...typ,-1],k),neu=typeMom(V,newTyp,k);
 const eta=max(new Q(1,T),tar.reduce((v,x)=>max(v,x.sub(mu).abs()),z)),B=new Q(5),K0=k,A=B.mul(K0).add(1).mul(2),pi0=new Q(Math.min(...nc,...counts),T).div(2);
 ge(A.mul(eta).mul(T),mass);
 const Ldiag=A.mul(2).add(mu).add(1).div(pi0);
 for(let x=0;x<k;x++){ge(mass.mul(2),neu.ee[x].sub(old.ee[x]).abs());ge(Ldiag.mul(eta),neu.ee[x].div(nc[x]).sub(old.ee[x].div(counts[x])).abs());
 for(let y=0;y<k;y++){ge(mass.mul(2),neu.B[x][y].sub(old.B[x][y]).abs());ge(A.mul(2).mul(eta),neu.B[x][y].sub(old.B[x][y]).abs().div(T));}}
 repairBanks++;
}
for(let rep=0;rep<200;rep++){
 const e1=new Q(1+rand(30),4),sigma=new Q(1+rand(4),20),t=new Q(1+rand(11),20),L=new Q(1+rand(100)),eta=sigma.mul(t).div(L.mul(32)),sigp=sigma.mul(o.sub(t));
 const U=o.sub(sigma).sq().mul(e1.add(L.mul(eta))),V=o.sub(sigp).sq().mul(e1.sub(L.mul(eta))),g=sigma.mul(t).div(8),target=U.add(V).div(2);
 ge(V.sub(U),g);ge(target.sub(U),g.div(2));ge(V.sub(target),g.div(2));
 const B=new Q(1+rand(8)),K=1+rand(9),p0=new Q(1,2+rand(40)),d=max(max(new Q(64*K).mul(B).div(p0.mul(g)),B.mul(16).div(g)),B.mul(16));
 const di=new Q(d.ceil());ge(g.div(8),B.mul(2).div(di));ge(g.div(32),B.mul(2*K).div(di.mul(p0)));ge(new Q(1,16),B.div(di));gapBanks++;
}
console.log(JSON.stringify({tailBanks,occupiedBanks,roundBanks,repairBanks,gapBanks,checks},null,2));