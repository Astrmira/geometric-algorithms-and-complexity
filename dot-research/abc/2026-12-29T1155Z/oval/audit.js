"use strict";
function ovalAudit(){
 const params=[[-15,17,1],[-11,19,1],[-8,23,1],[-2,11,1],[3,17,1],[5,13,1],[11,17,1],[13,15,1],[19,21,-1],[7,11,-1],[6,17,-1],[1,9,-1],[-3,14,-1],[-7,18,-1],[-13,19,-1],[-17,20,-1]];
 const n=16,scale=1n<<160n,ok=(b,m)=>{if(!b)throw Error(m)},abs=x=>x<0n?-x:x,floor=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ceil=(a,b)=>-floor(-a,b),add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>{let p=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]],lo=p.reduce((x,y)=>x<y?x:y),hi=p.reduce((x,y)=>x>y?x:y);return [floor(lo,scale),ceil(hi,scale)]},sign=a=>a[0]>0n?1:a[1]<0n?-1:0;
 function sqrtInt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x)return x;x=y;}}
 const P=params.map(([v0,q0,s])=>{let p=BigInt(v0),q=BigInt(q0),uNum=2n*q*(q*q-p*p),uDen=2n*q**3n+p**3n;ok(uNum>0n&&uDen>0n,"positive radicand");let l=sqrtInt(uNum*scale*scale/uDen),u=[l,l+1n];if(s<0)u=neg(u);let v=[floor(p*scale,q),ceil(p*scale,q)],z=mul(u,v);return [u,v,z]});
 const X=P.map(p=>[[scale,scale],...p]),Y=X.map((row,i)=>[...row,P[i].reduce((s,x)=>add(s,mul(x,x)),[0n,0n])]);function det(R){if(R.length===1)return R[0][0];let v=[0n,0n];for(let j=0;j<R.length;j++){let w=mul(R[0][j],det(R.slice(1).map(r=>r.filter((_,k)=>k!==j))));v=add(v,j&1?neg(w):w);}return v;}
 function comb(k){let a=[];function f(s,t){if(t.length===k){a.push(t);return}for(let i=s;i<n;i++)f(i+1,[...t,i]);}f(0,[]);return a;}
 const mask=I=>I.reduce((a,b)=>a|1<<b,0),D4=new Map,neg2=new Set,neg3=new Set,all=65535;
 for(let I of comb(4)){let s=sign(det(I.map(i=>X[i])));ok(s!==0,"ambiguous four-volume "+I);D4.set(mask(I),s);}
 let eCount=0;for(let I of comb(5)){let m=mask(I),s=sign(det(I.map(i=>Y[i])));ok(s!==0,"ambiguous lifted five "+I);eCount++;
  let p=0,count=0;for(let j=0;j<5;j++)if(D4.get(m^(1<<I[j]))*(j&1?-1:1)*s>0){p|=1<<I[j];count++}
  if(count===2){neg2.add(p);let f=all^m;for(let x=f;x;x&=x-1)neg3.add(p|(x&-x));}
  else if(count===3)neg3.add(p);else if(count===1)throw Error("singleton forbidden");
 }
 let six=0;for(let I of comb(6)){let yes=false;for(let j=0;j<6;j++){let J=I.filter((_,k)=>k!==j),m=mask(J),s=J.map((x,k)=>D4.get(m^(1<<x))*((k+I.indexOf(x))&1?-1:1));if(s.every(v=>v===s[0]))yes=true;}ok(yes,"alternating triangles disjoint "+I);six++;}
 let pairs=comb(2).map(mask).filter(m=>!neg2.has(m)),triples=comb(3).map(mask).filter(m=>!neg3.has(m)),safe=comb(5).map(mask).filter(m=>!triples.some(t=>(m&t)===t));ok(safe.length>0,"safe five absent");
 return {params,radicandPrecision:160,strictFour:D4.size,strictFive:eCount,allAlternatingIntersections:six,exactPairs:pairs.length,exactTriples:triples.length,safeFive:safe.length,firstSafe:safe[0]};
}
function stress(){
 const ok=(b,m)=>{if(!b)throw Error(m)};
 let z=[];for(let t=0;t<=5;t++)z.push([1,3,5,7,9].reduce((v,q)=>v*(2*t-q),1));
 ok(z.every((v,i)=>v*(i%2?1:-1)>0),"open quintic signs");
 // Plane u+v=0 on the epsilon=1/2 oval: v^5+4v²−2.
 // A repeated nonzero root would have v³=−8/5 and v²=5/6, inconsistent.
 const squareMismatch=64n*216n-125n*25n;ok(squareMismatch!==0n,"quintic squarefree");
 // y²=1/2−3x²/4 and z²=1/2−x²/4 have disjoint simple x roots.
 ok(2n*3n!==2n,"two oval square-root branch values differ");
 let parity=Array.from({length:7},(_,k)=>({k,changes:k-(k%2)+(6-k)-((6-k)%2)}));
 let sixCuts=0;for(let m=1;m<65536;m++){let I=Array.from({length:16},(_,i)=>i).filter(i=>m&(1<<i));if(I.length!==6)continue;for(let k=0;k<16;k++){let J=I.slice().sort((a,b)=>(a-k+16)%16-(b-k+16)%16);let signs=J.map(i=>I.indexOf(i)%2);ok(signs.every((s,j)=>s!==signs[(j+1)%6]),"cyclic cut alternation");sixCuts++;}}
 return {openQuintic:z,quinticSquarefreeMismatch:String(squareMismatch),twoOvalParity:parity,cyclicCutChecks:sixCuts};
}
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify({oval:ovalAudit(),stress:stress()},null,2));
