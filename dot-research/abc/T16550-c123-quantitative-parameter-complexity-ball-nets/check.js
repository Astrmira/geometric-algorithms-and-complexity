// Exact physical interval-gap certificates and exact polynomial interpolation of a genuine unit-ball rectangle bank.
const gapControl=(()=>{// Exact physical one-parameter membership intervals and endpoint-aware linear greedy.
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

let openRuns=0,closedRuns=0,greedyChecks=0,endpointTies=0;
let descriptors=0,sampleChecks=0,fullConflictChecks=0;
function verifyGreedy(cells,N){
 let L=0,M=0;
 for(let p=0;p<N;p++){let r=0,old=false;for(let a of cells){let z=(a>>p&1)!==0;if(z&&!old)r++;old=z;}L=Math.max(L,r);M+=r;}
 let cfg=new Map();
 const first=m=>{for(let j=0;j<N;j++)if(m>>j&1)return j;return -1};
 for(let S=0;S<(1<<N);S++){
  let count=0;
  for(let a=0;a<cells.length;){
   if(cells[a]&S){a++;continue;}let b=a;while(b+1<cells.length&&!(cells[b+1]&S))b++;
   let l=a?first(cells[a-1]&S):-1,r=b+1<cells.length?first(cells[b+1]&S):-1;
   let def=(l>=0?1<<l:0)|(r>=0?1<<r:0),con=0;
   if(l>=0){con|=cells[a-1]&((1<<l)-1);}
   if(r>=0){con|=cells[b+1]&((1<<r)-1);}
   for(let k=a;k<=b;k++)con|=cells[k];
   ok((def&con)===0&&(S&def)===def&&!(S&con));
   let key=[a,b,l,r].join(","),rec=cfg.get(key);if(!rec){rec={def,con,occ:new Set()};cfg.set(key,rec);}
   ok(rec.def===def&&rec.con===con);rec.occ.add(S);
   for(let k=a;k<=b;k++){ok((cells[k]&con)===cells[k]);fullConflictChecks++;}
   count++;a=b+1;
  }
  ok(count<=L*pop(S)+1);sampleChecks++;
 }
 for(let {def,con,occ} of cfg.values()){
  let b=pop(def),w=pop(con),num=0n;
  for(let S=0;S<(1<<N);S++){
   ok(occ.has(S)===((S&def)===def&&(S&con)===0));
   if(occ.has(S))num+=3n**BigInt(N-pop(S));
  }
  ok(BigInt(occ.size)===2n**BigInt(N-b-w));ok(num===3n**BigInt(w)*4n**BigInt(N-b-w));
 }
 descriptors+=cfg.size;
 return M;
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
return {assertions,banks,roots,endpointTies,openRuns,closedRuns,descriptors,sampleChecks,fullConflictChecks,rejected};
})();
const interpolationControl=(()=>{"use strict";
let assertions=0,banks=0,roots=0,configurations=0,samples=0,actualTraces=0,missedHeavyChecks=0,rejected=0;
function ok(x){assertions++;if(!x)throw Error("assertion "+assertions);}
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b){let c=a%b;a=b;b=c;}return a;}
function R(a,b=1n){if(!b)throw Error("zero");if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
function trim(a){while(a.length&&a[a.length-1][0]===0n)a.pop();return a;}
function rem(a,b){a=a.map(x=>x.slice());while(a.length>=b.length&&a.length){let off=a.length-b.length,q=div(a[a.length-1],b[b.length-1]);for(let j=0;j<b.length;j++)a[j+off]=sub(a[j+off],mul(q,b[j]));trim(a);}return a;}
function toInt(a){let l=1n;for(let x of a)l=l/gcd(l,x[1])*x[1];return a.map(x=>x[0]*(l/x[1]));}

let banksPT=0,centers=0,labelsPT=0,polynomialEqualities=0,actualSigns=0,maxDegree=0;
const D=e=>R(1n,1n<<BigInt(e)),Sqr=a=>mul(a,a),sum=(...a)=>a.reduce(add,R(0n)),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
function V(v){let z=Sqr(v),den=add(R(1n),z);return [div(sub(R(1n),z),den),div(mul(R(2n),v),den)];}
function read(s,d,B){let x=0n;for(let j=d-1;j>=0;j--)x=x*B+BigInt(s>>j&1);return x;}
function interpolate(t,y){
 let dd=y.map(a=>a.slice()),n=t.length;
 for(let j=1;j<n;j++)for(let i=n-1;i>=j;i--)dd[i]=div(sub(dd[i],dd[i-1]),sub(t[i],t[i-j]));
 let pol=Array.from({length:n},()=>R(0n)),basis=[R(1n)];
 for(let j=0;j<n;j++){
   for(let k=0;k<basis.length;k++)pol[k]=add(pol[k],mul(dd[j],basis[k]));
   if(j+1<n){let v=Array.from({length:basis.length+1},()=>R(0n));for(let k=0;k<basis.length;k++){v[k]=sub(v[k],mul(t[j],basis[k]));v[k+1]=add(v[k+1],basis[k]);}basis=v;}
 }
 return pol;
}
function evalR(p,t){let z=R(0n);for(let i=p.length-1;i>=0;i--)z=add(mul(z,t),p[i]);return z;}
for(let d=1;d<=2;d++){
 const n=1<<d,e=16+8*d,Bx=1n<<BigInt(e),aa=d*e+16+8*d,alpha=D(aa),U=[],Vv=[];
 for(let s=0;s<n;s++)U.push(mul(alpha,R(read(s,d,Bx))));
 for(let t=0;t<n;t++){let z=R(0n);for(let j=1;j<=d;j++)if(t>>(d-j)&1)z=add(z,D(4+4*j));Vv.push(z);}
 let Q=[],P=[];
 for(let s=0;s<n;s++)for(let t=0;t<n;t++)Q.push({s,t,c:[U[s],...V(Vv[t])]});
 for(let i=0;i<=d;i++)for(let a=0;a<n;a+=1<<i)for(let w=0;w<n;w+=1<<(d-i)){
  let theta=D(aa-i*e+4),h=D(4+4*i),m=sub(R(1n),mul(D(3),Sqr(h))),z=mul(D(1),Sqr(theta));
  P.push({a,w,i,p:[add(U[a],mul(theta,m)),...V(Vv[w]).map(c=>mul(z,c))]});
 }
 let tt,ee;
 for(let b=1n;b<=100n;b++){
   ee=[1n,b,b*b];tt=Q.map(q=>sum(...q.c.map((x,j)=>mul(x,R(ee[j])))));
   if(new Set(tt.map(x=>x.join("/"))).size===tt.length)break;
 }
 ok(new Set(tt.map(x=>x.join("/"))).size===tt.length);
 let poly=[0,1,2].map(j=>interpolate(tt,Q.map(q=>q.c[j])));
 for(let i=0;i<Q.length;i++){
   let proj=sum(...poly.map((p,j)=>mul(p[i],R(ee[j]))));
   ok(eq(proj,R(i===1?1n:0n)));polynomialEqualities++;
 }
 for(let i=0;i<Q.length;i++){
   let q=Q[i],center=poly.map(p=>evalR(p,tt[i]));
   for(let j=0;j<3;j++){ok(eq(center[j],q.c[j]));polynomialEqualities++;}
   for(let p of P){
    let pow=sub(sum(...p.p.map((z,j)=>Sqr(sub(z,center[j])))),R(1n));
    let hit=q.s>=p.a&&q.s<p.a+(1<<p.i)&&q.t>=p.w&&q.t<p.w+(1<<(d-p.i));
    ok(hit?pow[0]<0n:pow[0]>0n);actualSigns++;
   }
 }
 banksPT++;centers+=Q.length;labelsPT+=P.length;maxDegree=Math.max(maxDegree,Q.length-1);
}
return {assertions,banksPT,centers,labelsPT,polynomialEqualities,actualSigns,maxDegree};
})();
console.log(JSON.stringify({gapControl,interpolationControl}));
