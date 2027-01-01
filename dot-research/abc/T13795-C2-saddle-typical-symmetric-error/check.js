// Packet 267 exact local reflection physical lift mixtures.
let assertions=0, certificates=0, failures=0, actualWords=0, rawCerts=0, queryCases=0, countLists=0;
function ok(x,m){assertions++;if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x;
function gcd(x,y){x=abs(x);y=abs(y);while(y){let t=x%y;x=y;y=t}return x||1n}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a);
const cmp=(a,b)=>{let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z===0n?0:1};
const sum=X=>X.reduce(add,R(0));
const mix=(a,b,t)=>a.map((x,i)=>add(mul(sub(R(1),t),x),mul(t,b[i])));

const b=8n,B=R(b),one=R(1);
let seed=54686717;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
function bit(){return (rand()>>>17)&1}
function bits(n){return Array.from({length:n},bit)}
function params(G){
 const v=R(1,b**BigInt(G)),C=add(one,v),S_A=mul(R(2),C),
 S_B=mul(C,add(B,R(1,b))),S_F=mul(C,add(R(b*b),R(1,b*b)));
 const S0=C,S0p=add(B,div(v,B)),S2=mul(add(B,one),add(one,div(v,B)));
 const W0=v,W1=sq(C),W2=add(B,add(mul(R(2),v),div(sq(v),B)));
 const l=div(sub(W1,W0),sub(W2,W0)),t=R(1,16);
 const E=(a,b,c)=>add(mul(sub(one,l),add(mul(sub(one,t),a),mul(t,b))),mul(l,c));
 const u=sub(E(S0,S0p,S2),S_A),D0=sub(E(sq(S0),sq(S0p),sq(S2)),sq(S_A));
 const CSW=sub(E(mul(S0,W0),mul(S0p,W0),mul(S2,W2)),mul(add(S_A,u),W1));
 const CWW=sub(E(sq(W0),sq(W0),sq(W2)),sq(W1));
 ok(cmp(l,R(3,25))>0&&cmp(l,R(3,20))<0,"lambda");
 ok(cmp(u,R(1,3))>0&&cmp(u,R(1,2))<0,"u");
 ok(cmp(D0,R(8))>0&&cmp(D0,R(14))<0,"D0");
 ok(cmp(CSW,R(-30))>0&&cmp(CSW,R(30))<0&&cmp(CWW,R(0))>=0&&cmp(CWW,R(11))<0,"cov");
 ok(cmp(mul(add(S_A,S_B),u),R(6))<0&&cmp(mul(add(S_A,S_F),u),R(22))>0,"chords");
 return {S_A,S_B,S_F,l,t,u};
}
const modifiers=[[0,0],[ -1,0],[-2,0],[0],[-1],[0,1]];
function positionMods(G){
 return [[0,G],[-1,G-1],[-2,G-2],[0],[-1],[0,G+1]];
}
function target(w,x,z,L){let i=w.findIndex((v,k)=>v!==x[k]);let k=w.length-1;while(k>=0&&w[k]===z[k])k--;
 return i>=0&&k>=0&&i+1+w.length-k===L&&w[i]===w[k];
}
function makeBaseline(x,z,a,G,filler){
 const n=x.length,w=Array(n),m=Math.max(0,G-5);
 for(let k=1;k<=n;k++){
  if(k<=a+4)w[k-1]=x[k-1];
  else if(k>=a+G)w[k-1]=z[k-1];
  else w[k-1]=filler[k-a-5];
  if(k<=a+4&&k>=a+G)ok(w[k-1]===z[k-1],"baseline overlap agreement");
 }
 ok(filler.length===m&&w.every(v=>v===0||v===1),"filler");
 return w;
}
function makeWord(w,i0,rel){let q=w.slice();for(let r of rel){let k=i0+r;ok(k>=1&&k<=w.length,"valid position");q[k-1]^=1;}return q}
function forceGood(x,z,a,G,c){for(let i=a;i<=a+4;i++){x[i-1]=c;z[i+G-1]=c}}
const mats=[[[1,0,0],[0,1,0],[0,0,1]],[[1,2,3],[0,1,-1],[1,0,2]],[[1,0,0],[0,1,0],[0,0,1000]]].map(A=>A.map(row=>row.map(v=>R(v))));
const stat=[];
for(let L of [6,7,8,11,16,25,40]){
 for(let G of [1,2,3,4,5,6,8,12,20]){
  const n=L+G-1,P=params(G);
  for(let rep=0;rep<8;rep++){
   const a=1+rand()%(L-5),i0=a+2,x=bits(n),z=bits(n),c=rep%2; forceGood(x,z,a,G,c);
   const w=makeBaseline(x,z,a,G,bits(Math.max(0,G-5))),mods=positionMods(G);
   const words=mods.map((rel,j)=>[rel,rel.map(r=>G-r)].map(rr=>{
    const v=makeWord(w,i0,rr);
    ok(target(v,x,z,L)===(j<3),"actual trace");actualWords++;return v;
   }));
   for(let mm=0;mm<mats.length;mm++){
    const M=mats[mm];
    function lift(word){
     const X=sum(word.map((v,k)=>R(v,b**BigInt(k+1)))),Y=sum(word.map((v,k)=>R(v,b**BigInt(n-k))));
     const Z=[X,Y,mul(X,Y)],p=M.map(row=>sum(row.map((v,i)=>mul(v,Z[i]))));
     return [R(1),...p,sum(p.map(sq))];
    }
    const [A,B0,F,C,Cp,Z]=words.map(pair=>mix(lift(pair[0]),lift(pair[1]),R(1,2)));
    const E=mix(mix(C,Cp,P.t),Z,P.l),
     lo=mix(A,B0,div(P.u,sub(P.S_B,P.S_A))),hi=mix(A,F,div(P.u,sub(P.S_F,P.S_A)));
    for(let j=0;j<4;j++)ok(cmp(E[j],lo[j])===0&&cmp(E[j],hi[j])===0,"physical affine moment");
    const good=cmp(lo[4],E[4])<0&&cmp(E[4],hi[4])<0;
    if(good){
     const H=mix(lo,hi,div(sub(E[4],lo[4]),sub(hi[4],lo[4])));
     for(let j=0;j<5;j++)ok(cmp(H[j],E[j])===0,"physical lift equality");
     certificates++;if(mm===0)rawCerts++;
    } else failures++;
    ok(mm!==0||good,"raw certificate");
    ok(L<40||good,"finite fixed distortion far levels");
   }
  }
 }
}
for(let L of [6,11,16,21]){
 for(let G=1;G<=9;G++){
  const n=L+G-1;
  for(let rep=0;rep<30;rep++){
   const x=bits(n),z=bits(n);
   const starts=[];
   for(let a=1;a+4<=L-1;a+=5){
    if(rand()%4!==0){let c=bit();forceGood(x,z,a,G,c);starts.push(a)}
   }
   const labels=new Map();queryCases++;
   for(let a of starts){
    const i0=a+2;
    for(let f=0;f<2**Math.max(0,G-5);f++){
     const filler=Array.from({length:Math.max(0,G-5)},(_,j)=>(f>>j)&1);
     const w=makeBaseline(x,z,a,G,filler),local=new Set();countLists++;
     for(let [j,rel] of positionMods(G).entries()){
      for(let rr of [rel,rel.map(r=>G-r)]){
       const v=makeWord(w,i0,rr),code=v.join("");
       ok(target(v,x,z,L)===(j<3),"independent count trace");
       let i=v.findIndex((p,k)=>p!==x[k])+1,k=n-1;while(k>=0&&v[k]===z[k])k--;
       let right=k>=0?L-(n-k):-1;
       ok((a<=i&&i<=a+4)||(a<=right&&right<=a+4),"split ownership");
       local.add(code);
      }
     }
     for(let code of local){
      let seen=labels.get(code)||[];
      ok(!seen.includes(a),"disjoint fillers within block");
      seen.push(a);ok(seen.length<=2,"at most two block lists");
      labels.set(code,seen);
     }
    }
   }
  }
 }
}
console.log(JSON.stringify({scope:"268 exact actual binary signs, physical paraboloid-lift intersections and filler multiplicity",certificates,rawCerts,failures,actualWords,queryCases,countLists,assertions}));
