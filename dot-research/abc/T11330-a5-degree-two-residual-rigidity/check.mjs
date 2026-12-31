import assert from "node:assert/strict";
let checks=0,treeBanks=0,perturbedBanks=0,cycleBanks=0,largeStarBanks=0,uniformStars=0,insideEdges=0,sinkEdges=0;
const gcd=(a,b)=>{if(a<0n)a=-a;while(b){[a,b]=[b,a%b]}return a};
class Q{constructor(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const g=gcd(a,b);this.a=a/g;this.b=b/g} static of(x){return x instanceof Q?x:new Q(x)}
add(x){x=Q.of(x);return new Q(this.a*x.b+x.a*this.b,this.b*x.b)}sub(x){x=Q.of(x);return new Q(this.a*x.b-x.a*this.b,this.b*x.b)}
mul(x){x=Q.of(x);return new Q(this.a*x.a,this.b*x.b)}div(x){x=Q.of(x);return new Q(this.a*x.b,this.b*x.a)}cmp(x){x=Q.of(x);let t=this.a*x.b-x.a*this.b;return t<0n?-1:t>0n?1:0}sq(){return this.mul(this)}}
const z=new Q(0),o=new Q(1),half=new Q(1,2),sum=a=>a.reduce((s,x)=>s.add(x),z);
const eq=(a,b)=>{assert(a.cmp(b)===0);checks++},ge=(a,b)=>{assert(a.cmp(b)>=0);checks++},ok=x=>{assert(x);checks++};
let seed=819223;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function tree(n,offset,star=false){
 const par=Array(n).fill(-1),sz=Array(n).fill(1);for(let i=1;i<n;i++)par[i]=star?0:rand(i);
 for(let i=n-1;i>0;i--)sz[par[i]]+=sz[i];
 return Array.from({length:n-1},(_,i)=>({a:offset+i+1,b:offset+par[i+1],x:new Q(n-sz[i+1],n)}));
}
function margins(E,N){const r=Array(N).fill(z);for(const e of E){r[e.a]=r[e.a].add(e.x);r[e.b]=r[e.b].add(o.sub(e.x))}return r}
function test(E,N,m,exactRatio=true){
 const a=new Q(m,m+1),b=new Q(1,m+1),e0=a.mul(a.sq().add(b.sq())),marg=margins(E,N),y=marg.map(x=>x.sub(a));
 for(const r of marg){ge(o,r);ge(r.sq(),e0)}
 const out=Array(N).fill(-1),inc=Array.from({length:N},()=>[]),dom=Array(E.length).fill(-1),tieAdj=Array.from({length:N},()=>[]);
 function assign(j,u){ok(dom[j]<0&&out[u]<0);dom[j]=u;out[u]=j}
 for(let j=0;j<E.length;j++){const e=E[j];ok(e.x.cmp(z)>0&&e.x.cmp(o)<0);if(e.x.cmp(half)>0)assign(j,e.a);else if(e.x.cmp(half)<0)assign(j,e.b);else{tieAdj[e.a].push(j);tieAdj[e.b].push(j)}}
 for(let u=0;u<N;u++)if(tieAdj[u].length){ok(tieAdj[u].length<=2);ok(out[u]<0)}
 function walk(u){while(true){const j=tieAdj[u].find(j=>dom[j]<0);if(j===undefined)return;assign(j,u);const e=E[j];u=e.a===u?e.b:e.a}}
 for(let u=0;u<N;u++)if(tieAdj[u].length===1&&out[u]<0&&dom[tieAdj[u][0]]<0)walk(u);
 for(let j=0;j<E.length;j++)if(dom[j]<0)walk(E[j].a);
 const p=Array(N).fill(z),x=Array(N).fill(z),s=Array(N).fill(z),colEnergy=Array(N).fill(z);
 let raw=z,Ndom=0;for(let j=0;j<E.length;j++){const e=E[j],u=dom[j],v=e.a===u?e.b:e.a,P=e.a===u?e.x:o.sub(e.x),small=o.sub(P);ge(P,half);ge(half,small);p[u]=P;x[u]=P.sub(a);inc[v].push(u);s[v]=s[v].add(small);colEnergy[u]=colEnergy[u].add(P.sq());colEnergy[v]=colEnergy[v].add(small.sq());raw=raw.add(P.sq()).add(small.sq());Ndom++}
 ok(Ndom===E.length);let Qtotal=z,S1=z,S2=z,W=z;let uniformAll=true;
 for(let i=0;i<N;i++){
  W=W.add(y[i].mul(colEnergy[i]));const l=inc[i].length,partner=sum(inc[i].map(j=>x[j].sq().mul(a.add(y[i]).add(x[j]))));let Qv;
  if(out[i]>=0){
   eq(y[i],x[i].add(s[i]));S1=S1.add(x[i]);S2=S2.add(x[i].sq());
   Qv=partner.add(s[i].mul(p[i].sq().sub(a.mul(b)))).add(y[i].mul(b.sq().mul(-l).add(b.mul(s[i]).mul(2))));
   let local=z;for(const j of inc[i]){
    const v=b.sub(x[j]),f=b.sub(v).sq().mul(o.sub(v)).add(y[i].mul(v.sq())).add(v.mul(p[i].sq().sub(a.mul(b))));
    const poly=b.sq().add(new Q(1,4).sub(b.mul(3)).mul(v)).add(half.add(b.mul(3)).mul(v.sq()));
    ge(f,poly);ok(poly.cmp(z)>0);local=local.add(f);insideEdges++;
   }eq(Qv,local);if(l>0)uniformAll=false;
  }else{
   ok(l>=2);eq(y[i],s[i].sub(a));const Z=b.mul(l-m);eq(y[i],Z.sub(sum(inc[i].map(j=>x[j]))));
   Qv=partner.add(b.mul(y[i].sq().mul(2).sub(y[i].mul(Z))));
   const t=y[i].div(b),h=l-m,C=new Q(m+1,2).add(t),J=C.mul(new Q(h).sub(t).sq()).div(l).add(t.sq().mul(2)).sub(t.mul(h));
   ge(Qv,J.mul(b).mul(b).mul(b));ge(J,z);
   if(l>=10*(m+1))ge(Qv,b.mul(b).mul(b).mul(new Q(l,5)));
   if(l!==m||y[i].cmp(z)!==0||inc[i].some(j=>x[j].cmp(z)!==0))uniformAll=false;sinkEdges+=l;
  }
  ge(Qv,z);Qtotal=Qtotal.add(Qv);
 }
 if(exactRatio){
  eq(new Q(E.length,N),a);eq(sum(y),z);
  eq(raw.div(N).sub(e0),W.sub(Qtotal).mul(2).div(a).div(N));
  eq(raw.div(N).sub(e0),S1.mul(a.sub(b)).mul(2).add(S2.mul(2)).div(N));
  if(y.every(v=>v.cmp(z)===0)){ge(e0,raw.div(N));if(uniformAll){eq(raw.div(N),e0);uniformStars++}else ok(e0.cmp(raw.div(N))>0)}
 }
 return Qtotal;
}
for(let m=2;m<=12;m++)for(let rep=0;rep<60;rep++){
 const n=m+1,E=tree(n,0,rep%10===0);test(E,n,m);treeBanks++;
 // Perturb actual edge masses by tiny rational amounts while preserving every two-entry row.
 const e0=new Q(m,m+1).mul(new Q(m,m+1).sq().add(new Q(1,m+1).sq()));
 const F=E.map(e=>({...e}));
 for(let j=0;j<F.length;j++){const old=F[j].x,delta=new Q(rand(9)-4,5000*(m+1));F[j].x=old.add(delta);
 const r=margins(F,n);if(F[j].x.cmp(z)<=0||F[j].x.cmp(o)>=0||r.some(x=>x.cmp(o)>0||x.sq().cmp(e0)<0))F[j].x=old}
 test(F,n,m);perturbedBanks++;
}
for(let m=4;m<=12;m++)for(let L=3;L<=7;L++){
 // L trees of m vertices and one L-cycle => total T=(m+1)L, residual ratio a.
 let E=[],off=0;for(let i=0;i<L;i++){E.push(...tree(m,off));off+=m}
 for(let r=0;r<L;r++)E.push({a:off+r,b:off+(r+1)%L,x:r%2?half:half});off+=L;
 test(E,off,m);cycleBanks++;
 const F=E.map((e,i)=>i>=E.length-L?{...e,x:new Q(3,5)}:e);test(F,off,m);cycleBanks++;
}
for(let m=2;m<=9;m++)for(let rep=0;rep<5;rep++){
 const l=10*(m+1)+rep*4,E=tree(l+1,0,true);test(E,l+1,m,false);largeStarBanks++;
}
console.log(JSON.stringify({treeBanks,perturbedBanks,cycleBanks,largeStarBanks,uniformStars,insideEdges,sinkEdges,checks},null,2));