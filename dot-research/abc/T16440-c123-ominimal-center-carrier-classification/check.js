// Piecewise C^3 semialgebraic center curve with local span ranks 2,3,4:
// c(t)=(t,(t_+)^4,((t-1)_+)^4), t in [-1,2]. Exact rational root controls.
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

let rootChecks=0,wronskianChecks=0,localPieceChecks=0,stockCount=0;
const Q=8n,poly=[
 [[-1n,1n],[0n],[0n]],
 [[0n,1n],[0n,0n,0n,0n,1n],[0n]],
 [[1n,1n],[1n,4n,6n,4n,1n],[0n,0n,0n,0n,1n]]
];
function pder(c,k){let z=c.slice();while(k--){z=z.slice(1).map((q,i)=>q*BigInt(i+1));if(!z.length)z=[0n];}return z;}
function val(c,x,d){return R(evalI(c,x,d),d**BigInt(c.length-1));}
function det(a){if(a.length===1)return a[0][0];let z=R(0n);for(let j=0;j<a.length;j++){let b=a.slice(1).map(r=>r.filter((_,k)=>k!==j));let v=mul(a[0][j],det(b));z=add(z,j%2?neg(v):v);}return z;}
for(let h=0;h<3;h++){
 let basis=[[1n],...poly[h].slice(0,h+1)];
 for(let x=1n;x<16n;x++)for(let m=1;m<=h+2;m++){
  let mat=[];for(let k=0;k<m;k++)mat.push(basis.slice(0,m).map(c=>val(pder(c,k),x,16n)));
  ok(det(mat)[0]!==0n);wronskianChecks++;
 }
 for(let j=h+1;j<3;j++){ok(poly[h][j].every(x=>x===0n));localPieceChecks++;}
}
for(let trial=0;trial<48;trial++){
 const N=8,P=[];
 for(let i=0;i<N;i++)P.push([rnd(25)-8,rnd(25)-8,rnd(25)-8].map(BigInt));
 if(new Set(P.map(p=>p.join(","))).size!==N)continue;
 stockCount++;
 for(let h=0;h<3;h++){
  const f=P.map(a=>{
    let c=[a.reduce((s,x)=>s+x*x,0n),0n,0n,0n,0n];
    for(let j=0;j<3;j++)for(let k=0;k<poly[h][j].length;k++)c[k]-=2n*Q*a[j]*poly[h][j][k];
    return c;
  });
  for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){
    const c=f[i].map((x,k)=>x-f[j][k]);
    if(c.every(x=>x===0n))continue;
    let iso;try{iso=isolate(c);}catch(e){if(e.message==="degenerate"){rejected++;continue;}throw e;}
    ok(iso.length<=h+1);roots+=iso.length;rootChecks++;
  }
  for(let x=1n;x<8n;x++){
    // Actual center coordinates at t=x/8+h-1 on the corresponding piece.
    let d=8n,dd=d**4n,coord=poly[h].map(c=>evalI(c,x,d)*d**BigInt(5-c.length));
    let dist=P.map(a=>a.reduce((z,v,j)=>{let y=v*dd-Q*coord[j];return z+y*y;},0n));
    let fv=f.map(q=>evalI(q,x,d));
    let cn=Q*Q*coord.reduce((z,v)=>z+v*v,0n);
    for(let i=0;i<N;i++)ok(dist[i]===cn+fv[i]*dd);
    // Any score order exactly physical distance order, including ties.
    for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)ok((fv[i]<fv[j])===(dist[i]<dist[j])&&(fv[i]===fv[j])===(dist[i]===dist[j]));
    actualTraces++;
  }
 }
}
console.log(JSON.stringify({assertions,stockCount,rootChecks,roots,wronskianChecks,localPieceChecks,physicalCenterEvaluations:actualTraces,rejected}));
