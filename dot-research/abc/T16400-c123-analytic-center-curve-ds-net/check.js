// Exact rational/BigInt physical c(t)=(t,t^2,t^3) control for envelope configuration certificates.
// Root isolation via exact Sturm sequences, not sampled approximate intersections.
"use strict";
let assertions=0,banks=0,roots=0,configurations=0,samples=0,actualTraces=0,missedHeavyChecks=0,rejected=0;
function ok(x){assertions++;if(!x)throw Error("assertion "+assertions);}
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b){let c=a%b;a=b;b=c;}return a;}
function R(a,b=1n){if(!b)throw Error("zero");if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
function trim(a){while(a.length&&a[a.length-1][0]===0n)a.pop();return a;}
function rem(a,b){a=a.map(x=>x.slice());while(a.length>=b.length&&a.length){let off=a.length-b.length,q=div(a[a.length-1],b[b.length-1]);for(let j=0;j<b.length;j++)a[j+off]=sub(a[j+off],mul(q,b[j]));trim(a);}return a;}
function toInt(a){let l=1n;for(let x of a)l=l/gcd(l,x[1])*x[1];return a.map(x=>x[0]*(l/x[1]));}
function sturm(c){let a=trim(c.map(x=>R(x))),b=trim(a.slice(1).map((x,i)=>mul(x,R(BigInt(i+1)))));if(!a.length)throw Error("degenerate");let S=[a];if(!b.length)return S.map(toInt);S.push(b);for(;;){let r=rem(a,b).map(neg);if(!r.length){if(b.length>1)throw Error("degenerate");break;}S.push(r);a=b;b=r;}return S.map(toInt);}
function evalI(c,x,d){let z=c[c.length-1],q=d;for(let i=c.length-2;i>=0;i--){z=z*x+c[i]*q;q*=d;}return z;}
function variation(S,x,d){let v=0,z=0;for(let p of S){let u=evalI(p,x,d),w=u>0n?1:u<0n?-1:0;if(w){if(z&&z!==w)v++;z=w;}}return v;}
const DEN=1n<<25n;
function isolate(c){let S=sturm(c);if(evalI(S[0],0n,DEN)===0n||evalI(S[0],DEN,DEN)===0n)throw Error("degenerate");
 let got=[];function go(l,r,vl,vr){let cnt=vl-vr;if(!cnt)return;if(r-l===1n){if(cnt!==1)throw Error("degenerate");got.push([l,r]);return;}let mid=(l+r)>>1n;if(evalI(S[0],mid,DEN)===0n)throw Error("degenerate");let vm=variation(S,mid,DEN);go(l,mid,vl,vm);go(mid,r,vm,vr);}
 go(0n,DEN,variation(S,0n,DEN),variation(S,DEN,DEN));return got;
}
let seed=987654321;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n;}
function pop(x){let k=0;while(x){k+=x&1;x>>=1;}return k;}
for(let tries=0;tries<500&&banks<12;tries++){
 const N=7,Q=8n,P=[],f=[];
 for(let i=0;i<N;i++){const a=[rnd(15)-3,rnd(15)-3,rnd(15)-3].map(BigInt);P.push(a);f.push([a.reduce((s,x)=>s+x*x,0n),-2n*Q*a[0],-2n*Q*a[1],-2n*Q*a[2]]);}
 let ev=[];try{
  for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){let c=f[i].map((x,k)=>x-f[j][k]);for(let [l,r] of isolate(c))ev.push({l,r,i,j});}
  ev.sort((a,b)=>a.l<b.l?-1:a.l>b.l?1:0);
  let prev=0n;for(let e of ev){if(e.l<=prev)throw Error("degenerate");prev=e.r;}
  if(prev>=DEN)throw Error("degenerate");
 }catch(e){if(e.message!=="degenerate")throw e;rejected++;continue;}
 if(ev.length<5)continue;
 let orders=[],d=2n*DEN;
 for(let h=0;h<=ev.length;h++){
  let x=(h?ev[h-1].r:0n)+(h<ev.length?ev[h].l:DEN);
  let vals=f.map(p=>evalI(p,x,d)); // f_p scaled Q^2, polynomial denominator d^3
  let dd=d*d*d,coord=[x*d*d,x*x*d,x*x*x];
  let dist=P.map(a=>a.reduce((z,v,j)=>{let y=v*dd-Q*coord[j];return z+y*y;},0n));
  // distance numerator over Q^2*d^6 = Q^2*nc^2 + f numerator*d^3
  let cn=Q*Q*coord.reduce((z,v)=>z+v*v,0n);
  for(let i=0;i<N;i++)ok(dist[i]===cn+vals[i]*dd);
  let ord=[...Array(N).keys()].sort((i,j)=>vals[i]<vals[j]?-1:1);
  for(let i=1;i<N;i++)ok(vals[ord[i-1]]<vals[ord[i]]);
  for(let k=1;k<=N;k++){
   let rad2=k<N?dist[ord[k-1]]+dist[ord[k]]:2n*dist[ord[k-1]]+1n;
   ok(rad2>0n);
   for(let j=0;j<N;j++)ok((2n*dist[ord[j]]<rad2)===(j<k));
   actualTraces++;
  }
  orders.push(ord);
 }
 for(let h=0;h<ev.length;h++){
  let a=orders[h],b=orders[h+1],i=ev[h].i,j=ev[h].j,aa=a.indexOf(i),bb=a.indexOf(j);
  ok(Math.abs(aa-bb)===1);
  let x=a.slice();[x[aa],x[bb]]=[x[bb],x[aa]];
  ok(x.every((v,k)=>v===b[k]));
 }
 let cfg=new Map();
 for(let A=1;A<(1<<N);A++){
  const own=orders.map(o=>o.find(p=>(A>>p)&1));samples++;
  for(let l=0;l<own.length;){
   let r=l;while(r+1<own.length&&own[r+1]===own[l])r++;const a=own[l],b=l?own[l-1]:-1,c=r+1<own.length?own[r+1]:-1,key=[l,r,a,b,c].join(",");
   let def=1<<a;if(b>=0)def|=1<<b;if(c>=0)def|=1<<c;
   let con=0;for(let h=l;h<=r;h++){let o=orders[h];for(let j=0;o[j]!==a;j++)con|=1<<o[j];}
   ok((def&con)===0);ok((A&def)===def&&(A&con)===0);
   let rec=cfg.get(key);if(!rec){rec={def,con,occ:new Set()};cfg.set(key,rec);}
   ok(rec.def===def&&rec.con===con);rec.occ.add(A);
   for(let h=l;h<=r;h++){let mask=0;for(let k=1;k<=N;k++){mask|=1<<orders[h][k-1];if(!(mask&A)){ok((mask&con)===mask);missedHeavyChecks++;}}}
   l=r+1;
  }
 }
 for(let rec of cfg.values()){
  let {def,con,occ}=rec,b=pop(def),w=pop(con),num=0n;
  for(let A=0;A<(1<<N);A++){
   ok(occ.has(A)===((A&def)===def&&(A&con)===0));
   if(occ.has(A))num+=3n**BigInt(N-pop(A));
  }
  ok(BigInt(occ.size)===2n**BigInt(N-b-w));
  ok(num===3n**BigInt(w)*4n**BigInt(N-b-w));
 }
 configurations+=cfg.size;roots+=ev.length;banks++;
}
ok(banks===12);
console.log(JSON.stringify({assertions,banks,roots,configurations,samples,actualTraces,missedHeavyChecks,rejected}));
