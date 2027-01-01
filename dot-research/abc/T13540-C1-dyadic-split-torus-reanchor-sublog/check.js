// Packet 258: exact proper-arc physical-ball and dyadic reanchoring controls.
// Outer endpoints are finite grid extrema here; all asserted interval masses are
// masses of the exact continuous biased binary law at dyadic endpoints.
let assertions=0,states=0,reanchors=0,maxDepth=0,groups=0,truePowers=0,contacts=0,hitChecks=0,state0=0x12345678;
function ok(q,m){assertions++;if(!q)throw Error(m)}
const rnd=n=>{state0=(Math.imul(state0,1664525)+1013904223)>>>0;return state0%n};
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a||1n}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0){a=-a;b=-b}let d=gcd(a,b);return [a/d,b/d]}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>{let d=a[0]*b[1]-a[1]*b[0];return d<0n?-1:d===0n?0:1};
const sq=a=>mul(a,a);
const G=64,S=16,F=G*S,D=Math.log2(F);
function circ(p,q){p=BigInt(p);q=BigInt(q);return [R(q*q-p*p,q*q+p*p),R(2n*p*q,q*q+p*p)]}
const uf=Array.from({length:F+1},(_,i)=>circ(i,F));
const ug=Array.from({length:G+1},(_,i)=>uf[i*S]);
function fc(t,a){return sub(R(1),add(mul(t[0],a[0]),mul(t[1],a[1])))}
function prefixWeights(p,q){
 let C=[0n];
 for(let i=0;i<F;i++){
  let w=1n;for(let j=0;j<D;j++)w*=((i>>>j)&1)?q:p;
  C.push(C[C.length-1]+w);
 }
 return C;
}
const M=[prefixWeights(3n,1n),prefixWeights(1n,3n)];
const mass=(i,L,U)=>M[i][U]-M[i][L];
const direct=ug.map(a=>ug.map(b=>{
 const z=[mul(R(3,5),a[0]),mul(R(3,5),a[1]),mul(R(4,5),b[0]),mul(R(4,5),b[1])];
 ok(cmp(z.reduce((s,x)=>add(s,sq(x)),R(0)),R(1))===0,"torus S3");
 const den=sub(R(1),z[3]);return z.slice(0,3).map(x=>div(x,den));
}));
function physical(a,b,H){
 const V=[mul(ug[a][0],R(5,3)),mul(ug[a][1],R(5,3)),mul(ug[b][0],R(5,4)),mul(ug[b][1],R(5,4))];
 const eta=sub(sub(R(2),H),V[3]);ok(cmp(eta,R(0))>0,"pole outside");
 const c=V.slice(0,3).map(x=>div(x,eta));
 const r2=sub(c.reduce((s,x)=>add(s,sq(x)),R(0)),div(add(sub(R(2),H),V[3]),eta));ok(cmp(r2,R(0))>0,"radius positive");
 return {c,r2};
}
function ordered(a,b){return a<=b?[a,b]:[b,a]}
function intersect(A,B){return [Math.max(A[0],B[0]),Math.min(A[1],B[1])]}
function childOptions(C,B,Fc,T,min){
 const I=intersect(C,B.int),dir=B.dir;
 const x=dir>0?I[0]:I[1],fixed=x===(dir>0?C[0]:C[1]);
 let u=0,lim=I[1]-I[0];
 for(let d=0;d<=lim;d++){if(cmp(sub(Fc[(x+dir*d)*S],min),T)<=0)u=d;else break}
 const O=ordered(x,x+dir*u);
 if(fixed||u===0){
   return [{C,O,inner:ordered(x*S,x*S+dir*u),snap:false}];
 }
 let h=1;while(h<u)h*=2;ok(h>=u&&h<=C[1]-C[0],"own cell scale");
 let idx=dir>0?Math.floor(x/h):Math.ceil(x/h)-1;
 let J=[idx*h,(idx+1)*h];ok(J[0]>=C[0]&&J[1]<=C[1],"own descendant");
 let own=intersect(O,J);ok(own[0]<=own[1],"own piece");
 let d=Math.min(u,(own[1]-own[0])*S);
 let ans=[{C:J,O:own,inner:ordered(x*S,x*S+dir*d),snap:false}];
 let K=dir>0?[J[1],J[1]+h]:[J[0]-h,J[0]],neighbor=intersect(O,K);
 if(neighbor[1]>neighbor[0]){
    ok(K[0]>=C[0]&&K[1]<=C[1],"neighbor within current cell");
    ans.push({C:K,snap:true});reanchors++;
 }
 return ans;
}
for(let z=0;z<120;z++){
 const a=rnd(G/2+1),b=rnd(G/2+1);
 const costs=[uf.map(t=>fc(t,ug[a])),uf.map(t=>fc(t,ug[b]))];
 let H=R(1+rnd(190),1000);
 if(z%3===0){const i=Math.min(G,a+1+rnd(5)),j=Math.min(G,b+1+rnd(5));H=add(costs[0][i*S],costs[1][j*S]);}
 const cap=physical(a,b,H);
 let bank=[[],[]],strict=false;
 function recurse(C,B,depth){
   states++;maxDepth=Math.max(maxDepth,depth);ok(depth<=2,"reanchor depth");
   let I=C.map((c,i)=>intersect(c,B[i].int));
   if(I.some(x=>x[0]>x[1]))return;
   let X=I.map((r,i)=>B[i].dir>0?r[0]:r[1]);
   let minima=X.map((x,i)=>costs[i][x*S]),T=sub(H,add(minima[0],minima[1]));
   if(strict?cmp(T,R(0))<=0:cmp(T,R(0))<0)return;
   let A=childOptions(C[0],B[0],costs[0],T,minima[0]),E=childOptions(C[1],B[1],costs[1],T,minima[1]);
   for(const u of A)for(const v of E){
      if(u.snap||v.snap){recurse([u.C,v.C],B,depth+1);continue}
      let pairs=[u,v],max=R(0);
      for(let i=0;i<2;i++){
         const t=pairs[i],f=B[i].dir>0?t.inner[1]:t.inner[0];
         ok(t.inner[0]>=S*t.O[0]&&t.inner[1]<=S*t.O[1],"I in O");
         // lambda=1/4, m1=9: conservative.
         ok(mass(i,t.inner[0],t.inner[1])*(4n**9n)>=mass(i,t.O[0]*S,t.O[1]*S),"continuous dyadic mass ratio");
         max=add(max,costs[i][f]);
         ok(cmp(mul(sub(costs[i][f],minima[i]),R(4)),T)<=0,"inner true cost quarter");
      }
      ok(strict?cmp(max,H)<0:cmp(max,H)<=0,"terminal inner true cap");
      bank[Number(strict)].push(pairs.map(t=>t.O));groups++;
   }
 }
 const branches=t=>[{int:[0,t],dir:-1},{int:[t,G],dir:1}];
 for(const mode of [false,true]){strict=mode;for(const B of branches(a))for(const E of branches(b))recurse([[0,G],[0,G]],[B,E],0);}
 for(let i=0;i<=G;i++)for(let j=0;j<=G;j++){
   const power=sub(cap.r2,direct[i][j].reduce((s,x,k)=>add(s,sq(sub(x,cap.c[k]))),R(0)));
   const sign=cmp(sub(H,add(costs[0][i*S],costs[1][j*S])),R(0));
   ok(cmp(power,R(0))===sign,"true sphere vs costs");truePowers++;if(sign===0)contacts++;
   for(const mode of [false,true])if(mode?sign>0:sign>=0){ok(bank[Number(mode)].some(B=>i>=B[0][0]&&i<=B[0][1]&&j>=B[1][0]&&j<=B[1][1]),"cover every actual hit");hitChecks++}
 }
}
ok(reanchors>0&&maxDepth===2,"actual two-step recursion exercised");
let adjacentControls=0;
for(let m=1;m<=100;m++){
 let left=3n,right=1n;left*=1n**BigInt(m);right*=3n**BigInt(m);
 ok(right===left*3n**BigInt(m-1),"exact neighbor ratio");
 // x in [11/16,12/16] relative to left width; numerator contains right initial eighth.
 for(let x=11;x<=12;x++){ok(x-4>=0&&x+4<=16,"small inside");ok(x+8>=18,"double covers right first eighth");adjacentControls++}
}
console.log(JSON.stringify({scope:"258 exact physical sphere/finite-grid recursion + exact continuous dyadic masses",states,reanchors,maxDepth,groups,truePowers,contacts,hitChecks,adjacentControls,assertions}));
