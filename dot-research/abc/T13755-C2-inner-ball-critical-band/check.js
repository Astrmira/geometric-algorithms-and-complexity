// Packet 267 exact local reflection physical lift mixtures.
let assertions=0,certificates=0,failedBrackets=0,identityWindows=0,wordChecks=0;
function ok(x,m){assertions++;if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x;
function gcd(x,y){x=abs(x);y=abs(y);while(y){let t=x%y;x=y;y=t}return x||1n}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a);
const cmp=(a,b)=>{let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z===0n?0:1};
const sum=X=>X.reduce(add,R(0));
const mix=(a,b,t)=>a.map((x,i)=>add(mul(sub(R(1),t),x),mul(t,b[i])));
function parameters(b){
 const C=R(b+1,b),A=mul(R(2),C),B=mul(C,add(R(b),R(1,b)));
 const l=R(b,b*b-b+1),t=R(1,16),S0=C,S0p=add(R(b),R(1,b*b)),V0=R(1,b),V1=sq(C),V2=mul(R(b),sq(add(R(1),R(1,b*b))));
 const u=mul(mul(sub(R(1),l),t),sub(S0p,S0));
 const D0=sub(add(mul(sub(R(1),l),add(mul(sub(R(1),t),sq(S0)),mul(t,sq(S0p)))),mul(l,sq(B))),sq(A));
 const Cvv=sub(add(mul(sub(R(1),l),sq(V0)),mul(l,sq(V2))),sq(V1));
 ok(cmp(u,R(0))>0&&cmp(u,sub(B,A))<0&&cmp(D0,mul(add(A,B),u))>0,"strict lower chord");
 let J=2,F;const bb=BigInt(b);
 while(true){F=mul(C,add(R(bb**BigInt(J)),R(1n,bb**BigInt(J))));if(cmp(D0,mul(add(A,F),u))<0)break;J++}
 if(b===8){ok(J===2,"five run");ok(cmp(u,R(1,3))>0&&cmp(u,R(1,2))<0,"u exact");ok(cmp(D0,R(10))>0&&cmp(D0,R(12))<0&&cmp(Cvv,R(0))>=0&&cmp(Cvv,R(10))<0,"moment bounds");}
 return {C,A,B,F,l,t,u,J};
}
const matrices=[[[1,0,0],[0,1,0],[0,0,1]],[[1,2,3],[0,1,-1],[1,0,2]],[[1,0,0],[0,1,0],[0,0,1000]]];
const stats=[];
for(let b of [2,3,8]){
 const P=parameters(b),bb=BigInt(b);
 for(let k=0;k<matrices.length;k++){
   let M=matrices[k].map(row=>row.map(x=>R(x))),firstFullPass=null,lastFail=null,localPass=0,localFail=0;
   for(let n=Math.max(6,2*P.J+2);n<=30;n++){
      let allPass=true;
      for(let i0=P.J+1;i0+P.J<=n-1;i0++){
         function lift(rel,want){
            const inds=rel.map(r=>i0+r);
            ok(inds.every(x=>x>=1&&x<=n),"actual positions");
            const hit=inds[0]+n+1-inds[inds.length-1]===n;
            ok(hit===want,"actual digital critical sign");wordChecks++;
            const X=sum(inds.map(i=>R(1n,bb**BigInt(i)))),Y=sum(inds.map(i=>R(1n,bb**BigInt(n+1-i))));
            const Z=[X,Y,mul(X,Y)],p=M.map(row=>sum(row.map((x,i)=>mul(x,Z[i]))));
            return [R(1),...p,sum(p.map(sq))];
         }
         function pair(rel,want){return mix(lift(rel,want),lift(rel.map(r=>1-r).sort((a,b)=>a-b),want),R(1,2))}
         const A=pair([0,1],true),B=pair([-1,0],true),F=pair([-P.J,1-P.J],true),
               C=pair([0],false),Cp=pair([-1],false),Z=pair([0,2],false);
         const E=mix(mix(C,Cp,P.t),Z,P.l),
               lo=mix(A,B,div(P.u,sub(P.B,P.A))),hi=mix(A,F,div(P.u,sub(P.F,P.A)));
         for(let j=0;j<4;j++)ok(cmp(E[j],lo[j])===0&&cmp(E[j],hi[j])===0,"local physical affine moments");
         if(cmp(lo[4],E[4])<0&&cmp(E[4],hi[4])<0){
            const L=mix(lo,hi,div(sub(E[4],lo[4]),sub(hi[4],lo[4])));
            for(let j=0;j<5;j++)ok(cmp(L[j],E[j])===0,"exact local lift convex intersection");
            certificates++;localPass++;if(b===8&&k===0)identityWindows++;
         }else{
            failedBrackets++;localFail++;allPass=false;
            ok(!(b===8&&k===0),"all base8 identity windows valid");
         }
      }
      if(allPass){if(firstFullPass===null)firstFullPass=n;}else{lastFail=n;}
   }
   stats.push({b,map:k,J:P.J,firstFullPass,lastFail,localPass,localFail});
 }
}
ok(identityWindows===325,"all n6..30 identity windows");
console.log(JSON.stringify({scope:"267 local reflection on actual saddle words; exact lift-moment brackets",certificates,failedBrackets,identityWindows,wordChecks,stats,assertions}));
