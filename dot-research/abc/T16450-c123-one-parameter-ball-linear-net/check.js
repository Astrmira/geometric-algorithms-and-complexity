// Two independent physical controls: one-parameter interval cover and regular-arc unit singleton bank.
const intervalControl=(()=>{"use strict";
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

let openRuns=0,closedRuns=0,greedyChecks=0,endpointTies=0;
function verifyGreedy(cells,N){
 let pieces=[];for(let p=0;p<N;p++)for(let i=0;i<cells.length;){
   if(!(cells[i]>>p&1)){i++;continue;}let j=i;while(j+1<cells.length&&(cells[j+1]>>p&1))j++;
   pieces.push([i,j,p]);i=j+1;
 }
 for(let k=1;k<=N;k++){
   let covered=Array(cells.length).fill(false),chosen=0,labels=0,charged=new Set();
   for(;;){let i=cells.findIndex((a,j)=>pop(a)>=k&&!covered[j]);if(i<0)break;
    let cand=pieces.map((r,z)=>({r,z})).filter(o=>o.r[0]<=i&&o.r[1]>=i);
    ok(cand.length===pop(cells[i]));ok(cand.length>=k);
    for(let z of cand){ok(!charged.has(z.z));charged.add(z.z);}
    cand.sort((a,b)=>b.r[1]-a.r[1]);let [l,r,p]=cand[0].r;
    for(let z=l;z<=r;z++)covered[z]=true;labels|=1<<p;chosen++;
   }
   ok(chosen*k<=pieces.length);ok(pop(labels)<=chosen);
   for(let i=0;i<cells.length;i++)if(pop(cells[i])>=k)ok((cells[i]&labels)!==0);
   greedyChecks++;
 }
 return pieces.length;
}
for(let tries=0;tries<500&&banks<20;tries++){
 const N=8,Q=8n,P=[],F=[];
 for(let i=0;i<N;i++){let a=[rnd(11),rnd(11),rnd(11)].map(BigInt);P.push(a);F.push([a.reduce((s,x)=>s+x*x,0n)-4n,-2n*Q*a[0]-4n,Q*Q-2n*Q*a[1]-1n,-2n*Q*a[2],Q*Q,0n,Q*Q]);}
 if(new Set(P.map(p=>p.join(","))).size!==N)continue;
 let ev=[];try{
  for(let i=0;i<N;i++)for(let [l,r] of isolate(F[i]))ev.push({l,r,i});
  ev.sort((a,b)=>a.l<b.l?-1:1);let prev=0n;for(let e of ev){if(e.l<=prev)throw Error("degenerate");prev=e.r;}if(prev>=DEN)throw Error("degenerate");
 }catch(e){if(e.message!=="degenerate")throw e;rejected++;continue;}
 if(ev.length===0)continue;
 let masks=[],d=2n*DEN;
 function maskAt(x){
   let g=0,dd=d*d*d,coord=[x*d*d,x*x*d,x*x*x],rn=(2n*d+x)*d*d;
   for(let i=0;i<N;i++){
    const pow=P[i].reduce((z,a,j)=>{let v=a*dd-Q*coord[j];return z+v*v;},0n)-rn*rn;
    const fv=evalI(F[i],x,d);ok(pow===fv); // full denominator Q^2*d^6
    if(pow<0n)g|=1<<i;ok(pow!==0n);
   }
   return g;
 }
 let first=maskAt(0n),last=maskAt(d);
 for(let h=0;h<=ev.length;h++)masks.push(maskAt((h?ev[h-1].r:0n)+(h<ev.length?ev[h].l:DEN)));
 let open=[first,masks[0]],closed=[first,masks[0]];
 for(let h=0;h<ev.length;h++){
  const bit=1<<ev[h].i;ok((masks[h]^masks[h+1])===bit);
  // At the isolated algebraic root this one membership is equality; other signs persist.
  open.push(masks[h]&~bit,masks[h+1]);closed.push(masks[h]|bit,masks[h+1]);endpointTies++;
 }
 open.push(last);closed.push(last);
 openRuns+=verifyGreedy(open,N);closedRuns+=verifyGreedy(closed,N);roots+=ev.length;banks++;
}
ok(banks===20);
return {assertions,banks,roots,endpointTies,openRuns,closedRuns,greedyChecks,rejected};
})();
const privateControl=(()=>{"use strict";
const B=512n,S=1n<<B;
let assertions=0,banks=0,queries=0,labels=0,signs=0,inside=0,outside=0,sphericalSigns=0;
function ok(x){assertions++;if(!x)throw new Error("assertion "+assertions);}
function floor(a,b){if(b<=0n)throw new Error("bad denominator");let q=a/b;return a<0n&&a%b!==0n?q-1n:q;}
function ceil(a,b){return -floor(-a,b);}
const I=x=>[BigInt(x)*S,BigInt(x)*S], D=e=>{const x=1n<<(B-BigInt(e));return [x,x];};
const min=a=>a.reduce((p,q)=>p<q?p:q),max=a=>a.reduce((p,q)=>p>q?p:q);
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1]], neg=a=>[-a[1],-a[0]],minus=(a,b)=>plus(a,neg(b));
function mul(a,b){const v=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]];return [floor(min(v),S),ceil(max(v),S)];}
function div(a,b){if(b[0]<=0n)throw new Error("nonpositive interval divide");const l=[],h=[];for(let u of a)for(let v of b){l.push(floor(u*S,v));h.push(ceil(u*S,v));}return [min(l),max(h)];}
function sqrtInt(n){if(n<0n)throw new Error("negative root");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)>>1n;if(y>=x)return x;x=y;}}
function sqrt(a){if(a[0]<0n)throw new Error("negative interval root");let lo=sqrtInt(a[0]*S),hi=sqrtInt(a[1]*S);if(hi*hi<a[1]*S)hi++;return [lo,hi];}
const sq=x=>mul(x,x),rat=(a,b)=>div(I(a),I(b)),sum=(...a)=>a.reduce(plus,I(0));

let singletonBanks=0,singletonSigns=0;
for(let m=1;m<=6;m++){
 const n=1<<m,C=[],P=[],eta=D(2*m+20);
 for(let i=0;i<n;i++){
   const t=mul(I(i),D(m+6)),t2=sq(t),t3=mul(t2,t),c=[t,t2,t3];
   const v=[mul(I(6),t2),neg(mul(I(6),t)),I(2)],norm=sqrt(sum(...v.map(sq))),nn=v.map(x=>div(x,norm));
   const p=c.map((x,j)=>plus(x,mul(minus(I(1),eta),nn[j])));
   C.push(c);P.push(p);
 }
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   const z=minus(sum(...P[i].map((x,k)=>sq(minus(x,C[j][k])))),I(1));
   ok(i===j?z[1]<0n:z[0]>0n);singletonSigns++;
 }
 singletonBanks++;
}
return {assertions,singletonBanks,singletonSigns,intervalPrecisionBits:Number(B)};
})();
console.log(JSON.stringify({intervalControl,privateControl}));
