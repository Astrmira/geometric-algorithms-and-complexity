const S=1000000000000000000000000n;
function fl(a,b){let z=a/b;if(a<0n&&a%b)z--;return z}function ce(a,b){return-fl(-a,b)}
function rat(a,b=1){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}return[fl(a*S,b),ce(a*S,b)]}
const I=x=>[x,x],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]],sub=(a,b)=>add(a,neg(b));
function mul(a,b){let P=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]].sort((a,b)=>a<b?-1:a>b?1:0);return[fl(P[0],S),ce(P[3],S)]}
function div(a,b){if(b[0]<=0n)throw Error("division nonpositive");let P=[fl(a[0]*S,b[0]),fl(a[0]*S,b[1]),fl(a[1]*S,b[0]),fl(a[1]*S,b[1])],Q=[ce(a[0]*S,b[0]),ce(a[0]*S,b[1]),ce(a[1]*S,b[0]),ce(a[1]*S,b[1])];return[P.reduce((x,y)=>x<y?x:y),Q.reduce((x,y)=>x>y?x:y)]}
function pow(a,n){let r=rat(1);for(let j=0;j<n;j++)r=mul(r,a);return r}
function sum(L){return L.reduce(add,rat(0))}
function scale(a,k){return mul(a,rat(k))}
function logUnit(X,N=36){let z=div(sub(X,rat(1)),add(X,rat(1))),z2=mul(z,z),term=z,Y=rat(0);if(z[0]<-1n||z[1]>S/3n+3n)throw Error("unit log");
 for(let i=0;i<N;i++){Y=add(Y,div(term,rat(2*i+1)));term=mul(term,z2)}
 let lo=scale(Y,2),err=div(scale(term,2),mul(rat(2*N+1),sub(rat(1),z2)));return[lo[0],lo[1]+(err[1]>0n?err[1]:0n)]}
const LOG2=logUnit(rat(2));
function logPoint(x){if(x<=0n)throw Error("log nonpositive");let X=I(x),k=0;while(X[0]<S){X=scale(X,2);k--}while(X[1]>2n*S){X=div(X,rat(2));k++}
 if(X[0]<S||X[1]>2n*S+1n)throw Error("scaling");return add(logUnit(X),scale(LOG2,k))}
function logI(X){return[logPoint(X[0])[0],logPoint(X[1])[1]]}
function expPos(X,N=46){if(X[0]<0n)throw Error("exp neg");let T=rat(1),Y=T;for(let i=1;i<=N;i++){T=div(mul(T,X),rat(i));Y=add(Y,T)}let next=div(mul(T,X),rat(N+1)),ratio=div(X,rat(N+2));if(ratio[1]>=S)throw Error("exp tail");let tail=div(next,sub(rat(1),ratio));return[Y[0],Y[1]+tail[1]]}
const expNeg=X=>div(rat(1),expPos(X));const p=rat(13,25),q=rat(12,25),a=mul(p,q),B=pow(div(q,p),3),c=rat(4,3),P=[rat(0),rat(432,625),rat(36,625),rat(157,625)],f=[rat(0),rat(25,13),rat(25,169),rat(3925,2197)],s0=expNeg(scale(c,3));
const U0=[mul(q,q),a,a,mul(p,p)];
function uvec(r){let z=mul(a,r);return[add(U0[0],z),sub(a,z),sub(a,z),add(U0[3],z)].map(x=>[x[0]<0n?0n:x[0],x[1]<0n?0n:x[1]])}
function info(r){let U=uvec(r);return sum(U.map((x,i)=>x[1]===0n?rat(0):mul(x,logI(div(x,U0[i])))))}

function coeffs(row){
 let z=[rat(1),rat(row.x,1e6),rat(row.x,1e6),rat(row.y,1e6)],t=rat(row.t,1e6),Z=z.map(logI),pol=[];
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++){
 let a=(i>>1)+(j>>1)+(k>>1),b=(i&1)+(j&1)+(k&1),v=mul(mul(f[a],f[b]),mul(mul(z[i],z[j]),mul(z[k],pow(t,Number(a===2)+Number(b===2)))));
 if(v[1]>0n)pol.push({w:[i,j,k],v});
 }
 return{Z,T:logI(t),pol}
}
function A(r,PAR){let U=uvec(r);return sum(PAR.pol.map(t=>mul(t.v,mul(mul(U[t.w[0]],U[t.w[1]]),U[t.w[2]]))))}
function test(row){
 let lo=rat(row.lo,row.den),hi=rat(row.hi,row.den),PAR=coeffs(row),d=div(sub(hi,lo),rat(3)),V=[A(lo,PAR),A(add(lo,d),PAR),A(add(lo,scale(d,2)),PAR),A(hi,PAR)];
 let w1=sub(sub(scale(V[1],27),scale(V[0],8)),V[3]),w2=sub(sub(scale(V[2],27),V[0]),scale(V[3],8)),b1=div(sub(scale(w1,2),w2),rat(18)),b2=div(sub(scale(w2,2),w1),rat(18)),upper=[V[0],V[3],b1,b2].reduce((a,b)=>a>b[1]?a:b[1],0n);
 let intercept=r=>neg(scale(sum(uvec(r).map((u,i)=>mul(u,PAR.Z[i]))),3)),i0=intercept(lo)[1],i1=intercept(hi)[1],E=add(add(logI(I(upper)),I(i0>i1?i0:i1)),neg(scale(mul(P[2],PAR.T),2)));
 return info(lo)[0]-mul(c,I(E[1]>0n?E[1]:0n))[1]
}
function check(rows){
 let prev=1,den=8,mi=null;for(let row of rows){
 if(row.lo*den!==prev*row.den||row.t<1e6||row.x<=0||row.y<=0)throw Error("tile coverage");
 let M=test(row);if(M<=0n)throw Error("tile fails "+JSON.stringify(row));mi=mi===null||M<mi?M:mi;prev=row.hi;den=row.den;
 }if(prev!==den)throw Error("end");let low=sub(scale(pow(a,2),8),div(mul(c,B),rat(8)));if(low[0]<=0n)throw Error("low gap");
 let Q=Array.from({length:4},(_,j)=>mul(rat([1,3,3,1][j]),mul(pow(p,j),pow(q,3-j)))),D=sum(P.map((v,j)=>v[1]===0n?rat(0):mul(v,logI(div(v,Q[j]))))),H=neg(sum([p,q].map(v=>mul(v,logI(v))))),detect=sub(mul(rat(5,3),D),H);
 if(detect[0]<=0n)throw Error("detect");
 return {scale:S.toString(),tiles:rows.length,minMarginScaled:mi.toString(),smallMargin:low.map(String),degree5FitMargin:detect.map(String),rows};
}

const ROWS=[
  {
    "lo": 16,
    "hi": 23,
    "den": 128,
    "x": 1031374,
    "y": 1002064,
    "t": 1004467
  },
  {
    "lo": 23,
    "hi": 30,
    "den": 128,
    "x": 1055241,
    "y": 1003409,
    "t": 1010324
  },
  {
    "lo": 30,
    "hi": 37,
    "den": 128,
    "x": 1084956,
    "y": 1004901,
    "t": 1019443
  },
  {
    "lo": 37,
    "hi": 44,
    "den": 128,
    "x": 1120536,
    "y": 1006481,
    "t": 1032405
  },
  {
    "lo": 44,
    "hi": 51,
    "den": 128,
    "x": 1162289,
    "y": 1008110,
    "t": 1049882
  },
  {
    "lo": 51,
    "hi": 58,
    "den": 128,
    "x": 1210817,
    "y": 1009759,
    "t": 1072729
  },
  {
    "lo": 58,
    "hi": 65,
    "den": 128,
    "x": 1267055,
    "y": 1011413,
    "t": 1102098
  },
  {
    "lo": 65,
    "hi": 72,
    "den": 128,
    "x": 1332353,
    "y": 1013064,
    "t": 1139602
  },
  {
    "lo": 72,
    "hi": 79,
    "den": 128,
    "x": 1408618,
    "y": 1014710,
    "t": 1187596
  },
  {
    "lo": 79,
    "hi": 86,
    "den": 128,
    "x": 1498530,
    "y": 1016360,
    "t": 1249651
  },
  {
    "lo": 172,
    "hi": 179,
    "den": 256,
    "x": 1577139,
    "y": 1017611,
    "t": 1308727
  },
  {
    "lo": 179,
    "hi": 186,
    "den": 256,
    "x": 1636006,
    "y": 1018458,
    "t": 1356015
  },
  {
    "lo": 186,
    "hi": 193,
    "den": 256,
    "x": 1700929,
    "y": 1019325,
    "t": 1411386
  },
  {
    "lo": 193,
    "hi": 200,
    "den": 256,
    "x": 1772809,
    "y": 1020220,
    "t": 1476968
  },
  {
    "lo": 200,
    "hi": 207,
    "den": 256,
    "x": 1852647,
    "y": 1021159,
    "t": 1555734
  },
  {
    "lo": 414,
    "hi": 421,
    "den": 512,
    "x": 1918368,
    "y": 1021906,
    "t": 1625965
  },
  {
    "lo": 421,
    "hi": 428,
    "den": 512,
    "x": 1965178,
    "y": 1022431,
    "t": 1679424
  },
  {
    "lo": 428,
    "hi": 435,
    "den": 512,
    "x": 2014470,
    "y": 1022985,
    "t": 1739281
  },
  {
    "lo": 435,
    "hi": 442,
    "den": 512,
    "x": 2066251,
    "y": 1023575,
    "t": 1806710
  },
  {
    "lo": 442,
    "hi": 449,
    "den": 512,
    "x": 2120417,
    "y": 1024211,
    "t": 1883174
  },
  {
    "lo": 898,
    "hi": 905,
    "den": 1024,
    "x": 2162449,
    "y": 1024726,
    "t": 1947526
  },
  {
    "lo": 905,
    "hi": 912,
    "den": 1024,
    "x": 2191032,
    "y": 1025091,
    "t": 1994262
  },
  {
    "lo": 912,
    "hi": 919,
    "den": 1024,
    "x": 2219960,
    "y": 1025477,
    "t": 2044424
  },
  {
    "lo": 919,
    "hi": 926,
    "den": 1024,
    "x": 2249116,
    "y": 1025885,
    "t": 2098356
  },
  {
    "lo": 926,
    "hi": 933,
    "den": 1024,
    "x": 2278347,
    "y": 1026320,
    "t": 2156435
  },
  {
    "lo": 933,
    "hi": 940,
    "den": 1024,
    "x": 2307458,
    "y": 1026786,
    "t": 2219072
  },
  {
    "lo": 940,
    "hi": 947,
    "den": 1024,
    "x": 2336210,
    "y": 1027286,
    "t": 2286706
  },
  {
    "lo": 947,
    "hi": 954,
    "den": 1024,
    "x": 2364310,
    "y": 1027826,
    "t": 2359803
  },
  {
    "lo": 954,
    "hi": 961,
    "den": 1024,
    "x": 2391409,
    "y": 1028412,
    "t": 2438838
  },
  {
    "lo": 961,
    "hi": 968,
    "den": 1024,
    "x": 2417099,
    "y": 1029049,
    "t": 2524282
  },
  {
    "lo": 968,
    "hi": 975,
    "den": 1024,
    "x": 2440921,
    "y": 1029745,
    "t": 2616575
  },
  {
    "lo": 975,
    "hi": 982,
    "den": 1024,
    "x": 2462375,
    "y": 1030506,
    "t": 2716090
  },
  {
    "lo": 982,
    "hi": 989,
    "den": 1024,
    "x": 2480943,
    "y": 1031341,
    "t": 2823092
  },
  {
    "lo": 989,
    "hi": 996,
    "den": 1024,
    "x": 2496122,
    "y": 1032256,
    "t": 2937695
  },
  {
    "lo": 996,
    "hi": 1003,
    "den": 1024,
    "x": 2507466,
    "y": 1033259,
    "t": 3059814
  },
  {
    "lo": 1003,
    "hi": 1010,
    "den": 1024,
    "x": 2514632,
    "y": 1034353,
    "t": 3189135
  },
  {
    "lo": 505,
    "hi": 512,
    "den": 512,
    "x": 2517159,
    "y": 1036176,
    "t": 3395347
  }
];
const W=[0n,4225n,325n,3925n];
function exactControls(){
 // Uniform named d-regular slot configurations: every word gets same stub multiplicity.
 // Independent paired-type word recursion ignores names and sums exactly over allowed
 // type arrangements, retaining both replica type-two frequencies.
 let records=[],assertions=0;
 for(let d of [2,3,4]){
 let n=3,N=n*d,m=N/3,labels=[1,2,3,4,5,6,7],left=Array(n).fill(d),word=[];
 let counts=Array.from({length:labels.length},()=>Array.from({length:labels.length},()=>new Map()));
 let words=0n,distinct=0n;
 function visit(){
  if(word.length===N){words++;let ok=true;for(let j=0;j<N;j+=3)if(word[j]===word[j+1]||word[j]===word[j+2]||word[j+1]===word[j+2])ok=false;if(ok)distinct++;
   let r=labels.map(s=>{let w=1n,k=0;for(let j=0;j<N;j+=3){let t=((s>>word[j])&1)+((s>>word[j+1])&1)+((s>>word[j+2])&1);w*=W[t];k+=t===2}return{w,k}});
   for(let a=0;a<labels.length;a++)for(let b=0;b<labels.length;b++){
    let key=r[a].k+","+r[b].k,M=counts[a][b];let o=M.get(key)||[0n,0n,0n,0n];o[0]++;o[1]+=r[a].w*r[b].w;if(ok){o[2]++;o[3]+=r[a].w*r[b].w}M.set(key,o);
   }return;
  }
  for(let v=0;v<n;v++)if(left[v]){left[v]--;word.push(v);visit();word.pop();left[v]++}
 }
 visit();
 for(let a=0;a<labels.length;a++)for(let b=0;b<labels.length;b++){
  let group=[0,0,0,0];for(let i=0;i<n;i++)group[2*((labels[a]>>i)&1)+((labels[b]>>i)&1)]++;
  let initial=group.map(g=>g*d),memo=new Map();
  function dp(left){let key=left.join(",");if(memo.has(key))return memo.get(key);let sum=left.reduce((s,x)=>s+x,0);
   if(sum===0)return new Map([["0,0",[1n,1n]]]);let M=new Map();for(let i=0;i<4;i++)if(left[i]){left[i]--;for(let j=0;j<4;j++)if(left[j]){left[j]--;for(let k=0;k<4;k++)if(left[k]){left[k]--;let p=(i>>1)+(j>>1)+(k>>1),q=(i&1)+(j&1)+(k&1);for(let [code,v] of dp(left)){let [x,y]=code.split(",").map(Number),K=(x+Number(p===2))+","+(y+Number(q===2)),r=M.get(K)||[0n,0n];r[0]+=v[0];r[1]+=v[1]*W[p]*W[q];M.set(K,r)}left[k]++}left[j]++}left[i]++}
   memo.set(key,M);return M}
  let X=dp(initial.slice()),named=counts[a][b];
  let fact=k=>{let x=1n;for(let i=2;i<=k;i++)x*=BigInt(i);return x},mult=group.reduce((s,g)=>s*fact(g*d)/(fact(d)**BigInt(g)),1n);
  if(X.size!==named.size)throw Error("type table size");
  for(let [key,v] of X){let o=named.get(key);if(!o||v[0]*mult!==o[0]||v[1]*mult!==o[1])throw Error("named/paired-type mismatch");assertions+=2}
 }
 records.push({n,d,m,words:words.toString(),withinSlotDistinctWords:distinct.toString(),labelPairs:labels.length**2});
 }
 return{records,assertions};
}
function run(){return{certificate:check(ROWS),exactNamedControls:exactControls()}}
if(typeof module!=="undefined")module.exports={run};
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(run(),null,2));
