// Packet 263 exact physical lift convex-mixture intersections.
let assertions=0,certificates=0,failedBrackets=0,identityCases=0,wordChecks=0;
function ok(x,m){assertions++;if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let t=a%b;a=b;b=t}return a||1n}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0){a=-a;b=-b}let d=gcd(a,b);return [a/d,b/d]}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a);
const cmp=(a,b)=>{let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z===0n?0:1};
const sum=a=>a.reduce(add,R(0)),vecMix=(A,B,t)=>A.map((x,j)=>add(mul(sub(R(1),t),x),mul(t,B[j])));
const params=b=>{
 const C=R(b+1,b),SA=mul(R(2),C),SB=mul(C,add(R(b),R(1,b)));
 const S0=C,S0p=add(R(b),R(1,b*b)),V0=R(1,b),Vs=sq(C),V2=mul(R(b),sq(add(R(1),R(1,b*b))));
 const l=R(b,b*b-b+1),t=R(1,16),h=mul(mul(sub(R(1),l),t),sub(S0p,S0));
 const z=add(mul(sub(R(1),l),add(mul(sub(R(1),t),sq(S0)),mul(t,sq(S0p)))),mul(l,sq(SB)));
 const D0=sub(z,sq(SA)),Cv=sub(add(mul(sub(R(1),l),sq(V0)),mul(l,sq(V2))),sq(Vs));
 ok(cmp(add(mul(sub(R(1),l),V0),mul(l,V2)),Vs)===0,"V first moment");
 ok(cmp(add(mul(sub(R(1),l),S0),mul(l,SB)),SA)===0,"S first moment");
 ok(cmp(h,R(0))>0&&cmp(h,sub(SB,SA))<0,"mean interior");
 ok(cmp(D0,mul(add(SA,SB),h))>0,"strict lower limiting chord");
 if(b===8){ok(cmp(h,R(1,3))>0&&cmp(h,R(1,2))<0,"h bounds");ok(cmp(D0,R(10))>0&&cmp(D0,R(12))<0,"D bounds");ok(cmp(Cv,R(0))>=0&&cmp(Cv,R(10))<0,"variance bounds")}
 return {C,SA,SB,l,t,h};
};
function oddParams(b){
 const C=R(b+1,b),SA=add(R(b+2),R(1,b)),SB=mul(C,add(R(b*b),R(1,b)));
 const l=div(R(1),sub(add(R(b),R(1,b)),R(1)));
 const S2=mul(R(2),add(R(b),R(1,b))),V2=sq(add(R(b),R(1,b))),Vs=SA;
 const h=b===8?R(1):div(sub(SB,SA),R(4));
 let J=b===8?2:1,t,D0,Cv,Sfar;
 for(;;J++){
    Sfar=add(R(BigInt(b)**BigInt(J)),R(1n,BigInt(b)**BigInt(J)));
    t=div(sub(add(SA,h),R(4)),mul(sub(R(1),l),sub(Sfar,R(2))));
    D0=sub(add(mul(sub(R(1),l),add(mul(sub(R(1),t),R(4)),mul(t,sq(Sfar)))),mul(l,sq(S2))),sq(SA));
    Cv=sub(add(sub(R(1),l),mul(l,sq(V2))),sq(Vs));
    if(cmp(t,R(0))>0&&cmp(t,R(1))<0&&cmp(D0,mul(add(SA,SB),h))>0)break;
    if(b===8)throw Error("explicit odd constants");
 }
 ok(cmp(add(mul(sub(R(1),l),R(2)),mul(l,S2)),R(4))===0,"odd baseline S");
 ok(cmp(add(sub(R(1),l),mul(l,V2)),Vs)===0,"odd baseline V");
 if(b===8){ok(J===2&&cmp(D0,R(400))>0&&cmp(D0,R(420))<0,"odd D bounds");ok(cmp(Cv,R(0))>=0&&cmp(Cv,R(520))<0,"odd var")}
 return {C,SA,SB,l,t,h,J};
}
const transforms=[
 [[1,0,0],[0,1,0],[0,0,1]],
 [[1,0,0],[0,2,0],[0,0,5]],
 [[1,2,3],[0,1,-1],[1,0,2]],
 [[1,0,0],[0,1,0],[0,0,100000]],
 [[2,1,100],[3,-4,7],[1,8,-20]]
];
let stats=[];
for(let b of [2,3,8,16]){
 const Pe=params(b),Po=oddParams(b),bb=BigInt(b);
 for(let f=0;f<transforms.length;f++){
    const M=transforms[f].map(r=>r.map(x=>R(x))),T=[R(3,7),R(-2,3),R(8,5)];
    let firstPass=null,lastFail=null,firstOdd=null,lastOddFail=null;
    function lift(X,Y){
       const latent=[X,Y,mul(X,Y)];
       const phys=M.map((row,i)=>add(T[i],sum(row.map((x,j)=>mul(x,latent[j])))));
       return [R(1),...phys,sum(phys.map(sq))];
    }
    for(let n=6;n<=36;n++){
       let odd=n%2,m=Math.floor(n/2),P=odd?Po:Pe;
       if(odd&&m<P.J)continue;
       let delta=R(1n,bb**BigInt(m+odd));
       function pairLift(indices,want){
          const i=indices[0],j=indices[indices.length-1],hit=(i+n+1-j===n);
          ok(hit===want,"actual critical digital labels");wordChecks++;
          const X=sum(indices.map(k=>R(1n,bb**BigInt(k))));
          const Y=sum(indices.map(k=>R(1n,bb**BigInt(n+1-k))));
          return vecMix(lift(X,Y),lift(Y,X),R(1,2));
       }
       const A=pairLift(odd?[m+1,m+2]:[m,m+1],true),B=pairLift([m-1,m],true),F=pairLift([1,2],true);
       const U=pairLift([m+odd],false),Up=pairLift([odd?m+1-P.J:m-1],false),Z=pairLift([m,m+2],false);
       const E=vecMix(vecMix(U,Up,P.t),Z,P.l);
       const SF=mul(P.C,add(R(bb**BigInt(m-1+odd)),R(1n,bb**BigInt(m-1))));
       const lo=vecMix(A,B,div(P.h,sub(P.SB,P.SA))),hi=vecMix(A,F,div(P.h,sub(SF,P.SA)));
       for(let k=0;k<4;k++){ok(cmp(lo[k],E[k])===0&&cmp(hi[k],E[k])===0,"actual affine linear lift coordinates");}
       if(cmp(lo[4],E[4])<0&&cmp(E[4],hi[4])<0){
          const J=vecMix(lo,hi,div(sub(E[4],lo[4]),sub(hi[4],lo[4])));
          for(let k=0;k<5;k++)ok(cmp(J[k],E[k])===0,"exact physical convex hull certificate");
          certificates++;if(odd){if(firstOdd===null)firstOdd=n}else if(firstPass===null)firstPass=n;
          if(b===8&&f===0)identityCases++;
       }else{
          failedBrackets++;if(odd)lastOddFail=n;else lastFail=n;ok(!(b===8&&f===0),"base8 identity all even n>=6");
       }
    }
    stats.push({b,map:f,firstPass,lastFail,firstOdd,lastOddFail});
 }
}
ok(identityCases===31,"every tested base8 identity n");
console.log(JSON.stringify({scope:"263 actual fixed-affine saddle critical trace moment obstruction",certificates,failedBrackets,identityCases,wordChecks,stats,assertions}));
