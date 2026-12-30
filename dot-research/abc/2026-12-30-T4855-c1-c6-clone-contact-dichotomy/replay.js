'use strict';
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
class Q{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d;}let g=gcd(n,d);this.n=n/g;this.d=d/g;}add(q){return new Q(this.n*q.d+q.n*this.d,this.d*q.d);}sub(q){return new Q(this.n*q.d-q.n*this.d,this.d*q.d);}mul(q){return new Q(this.n*q.n,this.d*q.d);}sq(){return this.mul(this);}sign(){return this.n<0n?-1:this.n>0n?1:0;}cmp(q){return this.sub(q).sign();}}
const q=(a,b=1)=>new Q(a,b),zero=q(0),one=q(1),two=q(2),sum=L=>L.reduce((x,y)=>x.add(y),zero),norm=P=>sum(P.map(x=>x.sq())),sub=(P,Q)=>P.map((x,i)=>x.sub(Q[i]));
function add(P,Q){return P.map((x,i)=>x.add(Q[i]));}function sc(P,a){return P.map(x=>x.mul(a));}function av(x){return x.sign()<0?x.mul(q(-1)):x;}function max(L){return L.reduce((a,b)=>a.cmp(b)>0?a:b,zero);}function div(a,b){return new Q(a.n*b.d,a.d*b.n);}function power(a,n){let x=one;for(let i=0;i<n;i++)x=x.mul(a);return x;}
const base=[[1,0,0],[0,1,0],[0,0,1],[-1,0,0]].map(p=>p.map(x=>q(x))),aux=[[0,1,0],[0,0,1],[1,0,0],[0,0,-1]].map(p=>p.map(x=>q(x)));
function clone(i,t,kind){let p=base[i],v=aux[i];
 if(kind==="positive")return sc(p,one.add(t.mul(q(1,2))));
 if(kind==="negative")return sc(p,one.sub(t.mul(q(1,3))));
 if(kind==="mixed-positive")return sc(p,i===0?one.add(t.mul(q(1,2))):one.sub(t.sq().mul(q(1,8))));
 if(kind==="mixed-negative")return sc(p,i===1?one.sub(t.sq().mul(q(1,3))):one.add(power(t,3).mul(q(1,8))));
 if(kind==="puiseux")return sc(p,i===2?one.sub(t.mul(q(1,2))):one.add(t.sq().mul(q(1,8)))); // t is sqrt(s) in this bank
 if(kind==="sphere"){let D=one.add(t.sq());return add(sc(p,div(one.sub(t.sq()),D)),sc(v,div(two.mul(t),D)));}
 if(i!==0){let D=one.add(t.sq());return add(sc(p,div(one.sub(t.sq()),D)),sc(v,div(two.mul(t),D)));}
 let s=one.sub(t.sq().mul(q(1,2)));if(kind==="quartic-negative")s=s.sub(power(t,4).mul(q(1,4)));
 return add(sc(p,s),sc(v,t));
}
let imposs=[];
for(let n of [32,64,256,1024,8192])for(let kind of ["positive","negative","mixed-positive","mixed-negative","sphere","quartic-positive","quartic-negative"]){
 let e=q(1,n),G=[],J=[],disp=[];
 for(let i=0;i<4;i++){let p=clone(i,e,kind),r=clone(i,two.mul(e),kind);G.push(norm(p).sub(one));J.push(norm(r).sub(one));disp.push(...sub(p,base[i]).map(av),...sub(r,base[i]).map(av));}
 let omega=max(disp),gmax=max(G.map(av)),err=gmax.mul(omega).mul(q(8));
 assert(omega.cmp(q(1,8))<0);
 let witness=G.findIndex(g=>g.cmp(err)>0),diff=J.findIndex((v,i)=>v.sub(G[i]).cmp(two.mul(err).mul(q(-1)))<0);
 assert(gmax.sign()===0||witness>=0||diff>=0,"exact finite infeasibility certificate");imposs.push({n,kind,witness:witness>=0?"positive":diff>=0?"negative":"zero",index:witness>=0?witness:diff});
}
// Puiseux test epsilon=t^2, 2epsilon has sqrt(2)t. Rather than irrational
// evaluations choose endpoints 0 and 4epsilon, so sqrt(4epsilon)=2t.
for(let n of [32,64,256,1024]){let t=q(1,n),G=[],J=[],disp=[];for(let i=0;i<4;i++){let p=clone(i,t,"puiseux"),r=clone(i,two.mul(t),"puiseux");G.push(norm(p).sub(one));J.push(norm(r).sub(one));disp.push(...sub(p,base[i]).map(av),...sub(r,base[i]).map(av));}let w=max(disp),gmax=max(G.map(av)),err=gmax.mul(w).mul(q(8));assert(w.cmp(q(1,8))<0&&J[2].sub(G[2]).cmp(two.mul(err).mul(q(-1)))<0,"Puiseux endpoint contradiction");imposs.push({n,kind:"puiseux with 4epsilon endpoint",witness:"negative",index:2});}
let positive=[];
for(let h0 of [q(-2),q(-1,2),zero,q(1,2),q(2)])for(let n of [32,128,1024]){
 const contacts=[[q(1),zero,zero],[q(-1),zero,zero],[zero,q(1),zero],[zero,q(-1),zero],[q(3,5),q(4,5),zero],[q(-3,5),q(4,5),zero]];
 const center=[zero,zero,h0],L=one.add(h0.sq()),R2=L,e=q(1,n),Tlist=[e,two.mul(e),e.mul(q(-1))],outside=[[q(3),zero,zero],[zero,q(-3),q(1)]];
 let signs=0,identities=0,excluded=0,hits=0;
 for(let T of Tlist){let W=e.mul(q(1,4)),ct=[zero,zero,h0.add(T.mul(L))],rr=R2.add(two.mul(T).mul(L).mul(h0)).add(T.sq().mul(L.sq().sub(L))).add(L.mul(W.sq()));assert(rr.sign()>0);
 for(let p of contacts){let v=[h0.mul(p[0]),h0.mul(p[1]),one];assert(norm(v).cmp(L)===0);for(let t of [-2,-1,0,1,2,3,4].map(x=>e.mul(q(x)))){let P=add(p,sc(v,t)),actual=norm(sub(P,ct)).sub(rr),formula=L.mul(t.sub(T).sq().sub(W.sq()));assert(actual.cmp(formula)===0,"actual whole contact interval sphere");identities++;let hit=t.cmp(T)===0;assert((actual.sign()<0)===hit&&actual.sign()!==0);signs++;if(hit)hits++;}}
 for(let p of outside)for(let t of [-1,0,1].map(x=>e.mul(q(x)))){let P=add(p,[zero,zero,t]);assert(norm(sub(P,ct)).sub(rr).sign()>0,"strict outsider clone exclusion");excluded++;}
 }
 positive.push({h:String(h0.n)+"/"+String(h0.d),n,contacts:contacts.length,signs,identities,hits,excluded});
}
let result={imposs,positive,infeasibleBanks:imposs.length,trueCircleBanks:positive.length,truePowerIdentities:positive.reduce((s,b)=>s+b.identities,0),trueIntervalSigns:positive.reduce((s,b)=>s+b.signs,0),trueOutsiderMisses:positive.reduce((s,b)=>s+b.excluded,0)};
console.log(JSON.stringify(result,null,2));