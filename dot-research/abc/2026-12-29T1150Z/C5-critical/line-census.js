"use strict";
function census(P0,six,four,required){
 const P=P0.map(p=>p.map(BigInt)),n=P.length,mask=I=>I.reduce((a,b)=>a|1<<b,0),D4=new Map,fm=four.map(mask),sm=six.map(mask),SI=new Map(sm.map((m,i)=>[m,i])),isCore=new Uint8Array(six.length),sgn=z=>z>0n?1:-1,abs=x=>x<0n?-x:x;
 for(let i of required)isCore[i]=1;
 function det(I,move=-1,axis=-1){let Q=I.map(i=>P[i].map((x,j)=>x+(move===i&&axis===j?1n:0n))),[a,b,c,d]=Q,sub=(b,a)=>b.map((x,j)=>x-a[j]),u=sub(b,a),v=sub(c,a),w=sub(d,a);return u[0]*(v[1]*w[2]-v[2]*w[1])-u[1]*(v[0]*w[2]-v[2]*w[0])+u[2]*(v[0]*w[1]-v[1]*w[0]);}
 const D=new Int8Array(65536);for(let q=0;q<four.length;q++){let d=det(four[q]);if(!d)throw Error("degenerate baseline");D4.set(fm[q],d);D[fm[q]]=sgn(d);}
 const tests=six.map(I=>I.map((_,skip)=>{let J=I.filter((_,i)=>i!==skip),m=mask(J);return J.map((x,j)=>[m^(1<<x),((j+I.indexOf(x))&1)?-1:1]);}));
 const affected=fm.map(m=>{let q=[],free=65535^m;for(let x=free;x;x&=x-1)for(let y=x&(x-1);y;y&=y-1)q.push(SI.get(m|(x&-x)|(y&-y)));return q});
 function hit(q,D){for(let T of tests[q]){let v=D[T[0][0]]*T[0][1];if(T.every(([i,s])=>D[i]*s===v))return true;}return false;}
 if(six.some((_,q)=>!hit(q,D)))throw Error("baseline alternating intersection");
 function gcd(a,b){a=abs(a);b=abs(b);while(b){let z=a%b;a=b;b=z;}return a;}
 function rat(a,b){if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
 function cmp(a,b){let z=a[0]*b[1]-b[0]*a[1];return z>0n?1:z<0n?-1:0;}
 let best=null,tracks=[],totalEvents=0,totalChecks=0;
 for(let i=0;i<n;i++)for(let axis=0;axis<3;axis++){
  const roots=[[],[]];for(let j=0;j<four.length;j++)if(fm[j]&(1<<i)){
   let d=D4.get(fm[j]),b=det(four[j],i,axis)-d;if(!b)continue;
   let r=rat(-d,b),dir=r[0]>0n?1:0;if(!r[0])throw Error("zero root");roots[dir].push({r:[abs(r[0]),r[1]],j});
  }
  for(let side=0;side<2;side++){
   let es=roots[side].sort((a,b)=>cmp(a.r,b.r)),groups=[];for(let e of es){if(!groups.length||cmp(e.r,groups.at(-1).r)!==0)groups.push({r:e.r,J:[e.j]});else groups.at(-1).J.push(e.j);}
   let SD=D.slice(),bad=new Uint8Array(six.length),cb=0,ab=0,local=0,valid=1;totalEvents+=groups.length;
   for(let z=0;z<groups.length;z++){
    let {r,J}=groups[z],A=new Set;for(let j of J){SD[fm[j]]*=-1;for(let q of affected[j])A.add(q);}
    for(let q of A){let newBad=hit(q,SD)?0:1,change=newBad-bad[q];if(change){ab+=change;cb+=change*isCore[q];bad[q]=newBad;}totalChecks++;}
    if(!cb){valid++;if(ab>local)local=ab;if(!best||ab>best.bad.length){
     let next=groups[z+1]?.r,disp=next?rat(r[0]*next[1]+next[0]*r[1],2n*r[1]*next[1]):[r[0]+r[1],r[1]],sign=side?1n:-1n;best={point:i,axis,displacement:[String(sign*disp[0]),String(disp[1])],bad:Array.from(bad).flatMap((b,q)=>b?[sm[q]]:[]),left:r.map(String),right:next?next.map(String):null};
    }}
   }
   tracks.push({point:i,axis,sign:side?1:-1,events:groups.length,coreValidCells:valid,maxMissing:local});
  }
 }
 return {best,tracks,totalEvents,totalChecks};
}
function combinations(n,k){let A=[];function f(s,a){if(a.length===k){A.push(a);return}for(let i=s;i<n;i++)f(i+1,[...a,i]);}f(0,[]);return A;}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs"),S=JSON.parse(fs.readFileSync(process.argv[2]||"line-input.json","utf8")),six=combinations(16,6),four=combinations(16,4),required=S.core.filter(i=>i>=672).map(i=>i-672);console.log(JSON.stringify(S.stocks.map(b=>({key:b.key,...census(b.P,six,four,required)})),null,2));}
