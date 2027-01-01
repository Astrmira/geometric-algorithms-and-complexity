// All coefficients/features and margin comparisons are exact BigInt.
let seed=0x92b3d5e1>>>0;
function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
function randint(a,b){return a+rnd()%(b-a+1);}
function abs(a){return a<0n?-a:a;}
let assertions=0, groups=0, signs=0, robust=0, safe=0, zeros=0, tinyPos=0,tinyNeg=0;
function ok(v){assertions++;if(!v)throw Error("check "+assertions);}
function max(a){return a.reduce((x,y)=>x>y?x:y);}
function min(a){return a.reduce((x,y)=>x<y?x:y);}
function grid(m,D,j){
 let H=1n<<BigInt(j+2), pow=2n, E=1;while(pow<BigInt(m)*D*H){pow*=2n;E++;}
 let den=H*pow;
 // locate by exponent/mantissa, avoiding explicit palette arrays.
 function round(a,M,up){
  if(a===0n)return 0n;
  if(a*pow<M){if(up){tinyNeg++;return H;}tinyPos++;return 0n;}
  let exp=0,c=a;while(c<M){c*=2n;exp++;}
  // scaled value c/M in [1,2), exponent exp; for exact 1 exp=0.
  let mant=(c*H)/M;if(up&&(c*H)%M!==0n)mant++;
  let val=mant*(1n<<BigInt(E-exp));
  ok(val>=H && val<=den);
  return val;
 }
 return {H,den,E,round};
}
function test(V,coef,Js,physical){
 let m=coef.length,M=max(coef.map(abs));if(M===0n)return;
 let D=max(V.map(v=>(max(v)+min(v)-1n)/min(v)));
 groups++;
 for(let j of Js){
  let {H,den,E,round}=grid(m,D,j);
  let cr=coef.map(a=>a<0n?-round(-a,M,true):round(a,M,false));
  for(let i=0;i<m;i++)ok(cr[i]*M<=coef[i]*den);
  for(let v of V){
   let f=0n,S=0n,fr=0n;
   for(let i=0;i<m;i++){f+=coef[i]*v[i];S+=abs(coef[i])*v[i];fr+=cr[i]*v[i];}
   signs++;if(f===0n)zeros++;
   let loss=f*den-fr*M;
   ok(loss>=0n);
   ok(loss*H<=2n*S*den);
   if(fr>0n){safe++;ok(f>0n);}
   if(f>0n&&f*(1n<<BigInt(j))>=S){robust++;ok(fr>0n);ok(loss*(1n<<BigInt(j+1))<=S*den);}
  }
 }
}
const Js=[0,1,2,4,6,8,10];
let physStocks=0,physBalls=0,physLabels=0,independentPhysicalPowers=0;
for(let b=0;b<10;b++){
 let P=[];
 for(let i=0;i<100;i++){
  let q=Array.from({length:3},()=>BigInt(randint(-40,40)));
  if(i%5===0)q[i%3]=0n;if(i%13===0)q=[0n,0n,0n];
  P.push(q);
 }
 physStocks++;physLabels+=P.length;
 let part=new Map;
 for(let p of P){
  let key=p.map(x=>x>0n?"+":x<0n?"-":"0").join("");
  let norm=p.reduce((s,x)=>s+x*x,0n);
  let v=[1n,...p.filter(x=>x!==0n).map(abs),...(norm>0n?[norm]:[])];
  if(!part.has(key))part.set(key,[]);part.get(key).push(v);
 }
 for(let r=0;r<100;r++){
  let cen=Array.from({length:3},()=>BigInt(randint(-40,40))),r2=BigInt(randint(1,10000));
  if(r%7===0){let q=P[r%P.length];r2=q.reduce((s,x,i)=>s+(x-cen[i])**2n,0n)+1n;}
  if(r%11===0){let q=P[r%P.length];r2=q.reduce((s,x,i)=>s+(x-cen[i])**2n,0n);}
  let a=r2-cen.reduce((s,x)=>s+x*x,0n);
  physBalls++;
  for(let q of P){let direct=r2-q.reduce((s,x,i)=>s+(x-cen[i])**2n,0n);let expand=a+q.reduce((s,x,i)=>s+2n*x*cen[i]-x*x,0n);ok(direct===expand);independentPhysicalPowers++;}
  for(let [key,V]of part){
   let co=[a];for(let i=0;i<3;i++)if(key[i]!=="0")co.push(2n*cen[i]*(key[i]==="+"?1n:-1n));
   if(key!=="000")co.push(-1n);test(V,co,Js,true);
  }
 }
}
for(let b=0;b<100;b++){
 let m=1+randint(1,8),V=[];
 for(let i=0;i<20;i++){let scale=1n<<BigInt(randint(0,30));V.push(Array.from({length:m},()=>scale*BigInt(randint(1,10**5))));}
 let co=Array.from({length:m},(_,i)=>i%3===0?BigInt(randint(-2,2)):BigInt(randint(-100000,100000))*(1n<<BigInt(randint(0,15))));
 test(V,co,Js,false);
}
console.log(JSON.stringify({physStocks,physLabels,physBalls,independentPhysicalPowers,arbitraryBanks:100,groups,signs,robust,safe,zeros,tinyPos,tinyNeg,assertions},null,2));
