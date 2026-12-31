import assert from "node:assert/strict";
let checks=0,reserveBanks=0,tailBanks=0,quotaBanks=0,gridBanks=0;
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
let seed=729144;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function margins(V){return V[0].map((_,i)=>sum(V.map(r=>r[i])))}
function fill(V,target){
 let have=margins(V);for(let i=0;i<target.length;i++){let trim=max(z,have[i].sub(target[i]));for(let j=0;j<V.length&&trim.cmp(z)>0;j++){const x=min(trim,V[j][i]);V[j][i]=V[j][i].sub(x);trim=trim.sub(x)}eq(trim,z)}
 have=margins(V);for(let j=0;j<V.length;j++){let rem=o.sub(sum(V[j]));ge(rem,z);for(let i=0;i<target.length&&rem.cmp(z)>0;i++){const x=min(rem,target[i].sub(have[i]));ge(x,z);V[j][i]=V[j][i].add(x);have[i]=have[i].add(x);rem=rem.sub(x)}eq(rem,z)}
 have.forEach((x,i)=>eq(x,target[i]));return V
}
function typeRows(V,types){return V.map(r=>types.map(ix=>sum(ix.map(i=>r[i]))))}
function centered(V){const m=margins(V);return V.map(r=>r.map((x,i)=>x.sub(m[i].div(V.length))))}
function gram(V){return V[0].map((_,i)=>V[0].map((_,j)=>sum(V.map(r=>r[i].mul(r[j])))))}
function matMul(A,B){return A.map(r=>B[0].map((_,j)=>sum(r.map((x,i)=>x.mul(B[i][j])))))}
const tr=A=>A[0].map((_,i)=>A.map(r=>r[i]));
function allocate(n,T){
 const N=n.reduce((x,y)=>x+y,0),extra=T-N,add=n.map(x=>Math.floor(extra*x/N));let left=extra-add.reduce((x,y)=>x+y,0);
 for(let i=0;i<left;i++)add[i]++;
 const m=n.map((x,i)=>x+add[i]);ok(m.reduce((x,y)=>x+y,0)===T);
 for(let i=0;i<n.length;i++){ok(m[i]>=n[i]);ge(o,new Q(add[i]).sub(new Q(extra*n[i],N)).abs());}
 quotaBanks++;return m;
}
for(let rep=0;rep<72;rep++){
 const k=2+rand(3),n=Array.from({length:k},()=>3+rand(5)),T0=n.reduce((x,y)=>x+y,0);
 // Keep 1.0-2.4 margins, explicitly inject 5-9 margin tail types,
 // and sometimes expand beyond original total to test the general lemma.
 const tail=rep%3,origT=T0+tail,T=origT+(rep%5===0?1:0),types=[];let off=0;
 for(let a=0;a<k;a++)types.push(Array.from({length:n[a]},()=>off++));
 const m=[];for(let a=0;a<k;a++)for(let i=0;i<n[a];i++)m.push(new Q(11+2*a,10).add(new Q(i%3,100)));
 for(let j=0;j<tail;j++)m.push(new Q(6+j));
 // Adjust one tail/active margin to get integer M (<=1 adjustment).
 const mass=sum(m),M=Number(mass.ceil());m[m.length-1]=m.at(-1).add(new Q(M).sub(mass));
 const V=Array.from({length:M},()=>{const r=Array(origT).fill(0);for(let j=0;j<20;j++)r[rand(origT)]++;return r.map(x=>new Q(x,20))});
 fill(V,m);
 const np=allocate(n,T),typ2=[];off=T0;
 for(let a=0;a<k;a++)typ2.push([...types[a],...Array.from({length:np[a]-n[a]},()=>off++)]);
 const ma=types.map(ix=>sum(ix.map(i=>m[i])).div(ix.length)),MA=sum(m.slice(0,T0));
 // Choose α to ensure exact uniform nonnegative added margins. Deliberately
 // test various reserve magnitudes; analytic cutoff uses its stronger uniform estimate.
 let alpha=new Q(9,10),target,h,L;
 for(let it=0;it<30;it++){
  L=new Q(M).sub(alpha.mul(MA));target=np.map((x,a)=>alpha.mul(new Q(n[a],x)).mul(ma[a]).add(L.div(T)));
  h=Array(T).fill(z);for(let a=0;a<k;a++)for(const i of typ2[a])h[i]=i<T0?target[a].sub(alpha.mul(m[i])):target[a];
  if(h.every(x=>x.cmp(z)>=0))break;alpha=alpha.mul(new Q(9,10));
 }
 for(const x of h)ge(x,z);eq(sum(h),L);
 for(let a=0;a<k;a++)eq(sum(typ2[a].map(i=>h[i])),L.mul(new Q(np[a],T)));
 const Y=V.map(r=>{const A=[...r.slice(0,T0),...Array(T-T0).fill(z)],left=o.sub(alpha.mul(sum(A)));ge(left,z);return A.map((x,i)=>alpha.mul(x).add(left.mul(h[i]).div(L)))});
 for(const r of Y){eq(sum(r),o);for(const x of r)ge(x,z)}
 const ym=margins(Y);for(let a=0;a<k;a++)for(const i of typ2[a])eq(ym[i],target[a]);
 const A=typeRows(V,types),B=typeRows(Y,typ2),Ac=centered(A),Bc=centered(B);
 for(let j=0;j<M;j++)for(let a=0;a<k;a++)eq(Bc[j][a],alpha.mul(Ac[j][a].sub(new Q(np[a],T).mul(sum(Ac[j])))));
 const G=gram(Ac),W=gram(Bc),P=Array.from({length:k},(_,a)=>Array.from({length:k},(_,b)=>new Q(a===b?1:0).sub(new Q(np[a],T))));
 const want=matMul(matMul(P,G),tr(P));for(let a=0;a<k;a++)for(let b=0;b<k;b++)eq(W[a][b],alpha.sq().mul(want[a][b]));
 const oldE=types.map(ix=>sum(V.flatMap(r=>ix.map(i=>r[i].sq())))),newE=typ2.map(ix=>sum(Y.flatMap(r=>ix.map(i=>r[i].sq()))));
 for(let a=0;a<k;a++)ge(newE[a].div(np[a]),alpha.sq().mul(new Q(n[a],np[a])).mul(oldE[a].div(n[a])));
 reserveBanks++;
}
for(let rep=0;rep<140;rep++){
 // Independent rational positivity-bound cases with explicit tail mass,
 // rare bounded count and margin bin variation.
 const mu=new Q(2+rand(6)),rho=new Q(1+rand(5),1000),U=new Q(mu.add(1).div(rho).ceil()+1n),del=rho.div(U.mul(100)),pt=rho.mul(new Q(rand(11),10)),pl=rho.div(U.mul(100)).mul(new Q(rand(11),10)),p=pt.add(pl),s=o.sub(p),alpha=o.sub(rho);
 ge(rho,pt);ge(rho.div(U.mul(100)),pl);ge(rho.mul(2),p);
 const activeMass=s.div(2);ge(activeMass,new Q(1,3));
 const tailMass=pt.mul(U),L=tailMass.add(rho.mul(activeMass));
 const h=L.sub(alpha.mul(p.mul(U).add(del.mul(U))));
 ge(h,rho.div(4));ge(alpha.sq().mul(s),o.sub(rho.mul(4)));tailBanks++;
}
for(let rep=0;rep<100;rep++){
 const P=BigInt(1+rand(5000)),n=BigInt(1+rand(200)),N=n+BigInt(rand(200)),d0=BigInt(1+rand(700000)),d=P*n*((d0+P*n-1n)/(P*n));
 ok(d>=d0);ok(d%(P*n)===0n);ok(d<=d0+P*N);gridBanks++;
}
console.log(JSON.stringify({reserveBanks,tailBanks,quotaBanks,gridBanks,checks},null,2));