
"use strict";
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},sum=a=>a.reduce((s,x)=>s+x,0);
const sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],det=(a,b,c)=>dot(a,cross(b,c)),neg=a=>a.map(x=>-x),abs=x=>x<0n?-x:x;
function triples(W){
  const arr=[];
  for(let i=0;i<W.length;i++)for(let j=i+1;j<W.length;j++)for(let k=j+1;k<W.length;k++)arr.push([W[i],W[j],W[k]]);
  return arr;
}
function orientedFacets(P,S){
  let out=[];
  for(const f of triples(S)){
    const [i,j,k]=f,n=cross(sub(P[j],P[i]),sub(P[k],P[i]));
    assert(n.some(x=>x!==0n),"generic triple");
    const signs=S.filter(x=>!f.includes(x)).map(x=>dot(n,sub(P[x],P[i])));
    assert(signs.every(x=>x!==0n),"generic quadruple");
    let v=null;if(signs.every(x=>x<0n))v=n;else if(signs.every(x=>x>0n))v=neg(n);
    if(v){
      const C=P.map((p,x)=>dot(v,sub(p,P[i]))>0n?x:-1).filter(i=>i>=0);
      out.push({f,v,C});
    }
  }
  return out;
}
function conic(U,N){
  for(let i=0;i<N.length;i++){
    const a=N[i],c=cross(a,U);
    if(c.every(x=>x===0n)&&dot(a,U)>0n)return [i];
  }
  for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){
    const a=N[i],b=N[j],c=cross(a,b),d=dot(c,c);
    if(d===0n||dot(c,U)!==0n)continue;
    const A=dot(cross(U,b),c),B=dot(cross(a,U),c);
    if(A>=0n&&B>=0n)return [i,j];
  }
  for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++)for(let k=j+1;k<N.length;k++){
    const a=N[i],b=N[j],c=N[k],d=det(a,b,c);
    if(d===0n)continue;
    const A=det(U,b,c),B=det(a,U,c),C=det(a,b,U);
    if(A*d>=0n&&B*d>=0n&&C*d>=0n)return [i,j,k];
  }
  throw Error("no cone certificate");
}
function RNG(seed){let x=seed>>>0;return n=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return (x>>>8)%n};}
function hullBank(){
  const n=22,labels=Array.from({length:n},(_,i)=>i),seed=[0,7,14,21],variants=[];
  // All four-point determinants retain the Vandermonde sign: a
  // tiny relative perturbation of cubic values plus different y shears.
  for(const r of [-7n,-2n,0n,3n,11n]){
    let P=labels.map(i=>{const t=BigInt(i+1),z=BigInt((i*17)%11-5);return [t,t*t,1000000n*t**3n+r*z]});
    variants.push(P);
  }
  let generic=0,facetCount=0,coneChecks=0,covered=0,conflictChecks=0,probabilityChecks=0,maxCone=0,misses=0,maxHullEulerGap=0;
  const R=RNG(71);
  for(const P of variants){
    for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let l=k+1;l<n;l++){
      assert(det(sub(P[j],P[i]),sub(P[k],P[i]),sub(P[l],P[i]))!==0n);generic++;
    }
    // Exact facet probability ratio for each oriented stock triple
    // with no seed on exterior side, p=1/4 versus p/2=1/8.
    for(const f of triples(labels))for(const sign of [1n,-1n]){
      const [i,j,k]=f,N=cross(sub(P[j],P[i]),sub(P[k],P[i])).map(x=>x*sign);
      const C=labels.filter(x=>dot(N,sub(P[x],P[i]))>0n);
      if(C.some(x=>seed.includes(x)))continue;
      const z=BigInt(C.length),r=BigInt(f.filter(x=>!seed.includes(x)).length);
      // p^r (1-p)^z / [(p/2)^r (1-p/2)^z]
      // = 2^r (6/7)^z <= 8 (7/8)^z <= 8 exp(-pz/2).
      assert((2n**r)*(6n**z)*(8n**z)<=8n*(7n**z)*(7n**z),"exact probability-ratio bound");probabilityChecks++;
    }
    for(let rep=0;rep<7;rep++){
      const S=labels.filter(x=>seed.includes(x)||R(4)===0),F=orientedFacets(P,S);facetCount+=F.length;
      assert(F.length<=2*S.length-4,"Euler facet bound");maxHullEulerGap=Math.max(maxHullEulerGap,2*S.length-4-F.length);
      const k=3,repair=new Set(S);
      for(const f of F)if(f.C.length>=k/3){for(const x of f.C)repair.add(x);conflictChecks++;}
      const norms=[];
      for(let a=0;a<60;a++)norms.push([BigInt(R(41)-20),BigInt(R(41)-20),BigInt(R(9)-4)]);
      // Include normals of actual exterior points and adjacent face sums
      // to exercise both one- and multi-facet certificates.
      for(const f of F)norms.push(f.v);
      for(let a=1;a<F.length;a++){
        const fs=F[a-1],ft=F[a];if(fs.f.some(x=>ft.f.includes(x)))norms.push(fs.v.map((x,j)=>x+ft.v[j]));
      }
      for(const U of norms){
        if(U.every(x=>x===0n))continue;
        let m=S[0];for(const x of S)if(dot(U,P[x])>dot(U,P[m]))m=x;
        const t=dot(U,P[m]),hit=labels.filter(i=>dot(U,P[i])>t);
        if(hit.length<k)continue;
        assert(hit.every(x=>!S.includes(x)),"query misses initial sample");misses++;
        const FF=F.filter(f=>f.f.includes(m)),N=FF.map(f=>f.v);
        const ids=conic(U,N);maxCone=Math.max(maxCone,ids.length);coneChecks++;
        for(const i of hit){
          assert(ids.some(j=>FF[j].C.includes(i)),"conic union actual point");covered++;
        }
        assert(ids.some(j=>hit.filter(x=>FF[j].C.includes(x)).length>=k/3),"one actual conflict repair");
        assert(hit.some(x=>repair.has(x)),"joint finite repaired coverage");
      }
    }
  }
  return {variants:variants.length,n,generic,facetCount,coneChecks,covered,conflictChecks,probabilityChecks,maxCone,misses,maxHullEulerGap};
}
function ratioBand(v,u){
  let a=abs(v),b=abs(u);if(a<=b)return {B:1n,h:0,small:true};
  let h=a.toString(2).length-b.toString(2).length;
  if(a<b*(1n<<BigInt(h)))h--;
  const B=1n<<BigInt(h);assert(a>=b*B&&a<2n*b*B);
  return {B,h,small:false};
}
function grid(v,u,E){
  const rb=ratioBand(v,u),stepNum=rb.B,stepDen=4n*E;
  let vn=v*stepDen,ud=u*stepNum;
  if(ud<0n){vn=-vn;ud=-ud}
  const a=abs(vn),q=(2n*a+ud)/(2n*ud),ln=(vn<0n?-q:q)*stepNum,ld=stepDen;
  assert(abs(v*ld-u*ln)*2n<=abs(u)*stepNum,"nearest integer ratio grid");
  return {ln,ld,h:rb.h,small:rb.small};
}
function shearBank(){
  // Exact mean-error stock with dyadic groups; huge tangential coordinate
  // magnitude lets near-normal ratios create nontrivial strict traces.
  const gamma=16n,N=80,P=[],E=Array.from({length:8},(_,i)=>1n<<BigInt(i));
  for(let i=0;i<N;i++){
    const j=i<48?0:i<64?1:i<72?2:i<76?3:i<78?4:i<79?5:6;
    const z=(i%2?1n:-1n)*(j===0?8n:E[j]*gamma),t=BigInt(i-40);
    P.push({y:[t*(1n<<520n),t*t*(1n<<460n),BigInt((i*37)%79-39)*(1n<<430n)],z,j});
  }
  let Q=[];
  const R=RNG(4),bands=new Set();
  for(const h of [0,1,7,30,120,500,510])for(let q=0;q<9;q++){
    const U=[BigInt(R(11)-5),BigInt(R(11)-5),BigInt(R(11)-5)];
    if(U.every(x=>x===0n))U[0]=1n;
    const v=(1n<<BigInt(h))*BigInt(q%2===0?1:-1), D=sumBig(U.map(abs))+abs(v);
    const scores=P.map(p=>dot(U,p.y)+v*p.z),sorted=[...scores].sort((a,b)=>a<b?-1:a>b?1:0);
    let gaps=[];for(let i=1;i<N;i++)if(sorted[i]-sorted[i-1]>=2n*gamma*D)gaps.push(i);
    if(!gaps.length)continue;
    const i=gaps[Math.floor(gaps.length/2)],b=-(sorted[i]+sorted[i-1])/2n;
    Q.push({U,v,D,b});
  }
  let checks=0,maxErrorUnits=0,hits=0,marginChecks=0,variantSlots=new Set();
  for(const q of Q){
    const {U,v,D,b}=q;
    let l=0;for(let j=1;j<3;j++)if(abs(U[j])>abs(U[l]))l=j;
    for(const p of P){
      const F=dot(U,p.y)+v*p.z+b;
      assert(abs(F)>=gamma*D,"actual separated score");
      const G=grid(v,U[l],E[p.j]),M=(dot(U,p.y)+b)*G.ld+U[l]*G.ln*p.z;
      const err=abs(M-F*G.ld);
      assert(4n*err<=gamma*D*G.ld,"literal shear sign margin bound");
      assert((M>0n)===(F>0n),"exact mapped halfspace sign");checks++;marginChecks++;
      if(F>0n)hits++;
      bands.add(G.small?"small":String(G.h));variantSlots.add(l+":"+p.j+":"+String(G.ln)+"/"+String(G.ld));
      maxErrorUnits=Math.max(maxErrorUnits,Number(err*1000000n/(gamma*D*G.ld))/1000000);
    }
  }
  const sumE=totalE(P.map(p=>E[p.j])),sumAbsZ=totalE(P.map(p=>abs(p.z)));
  return {N,queries:Q.length,maxRatioBits:Math.max(...Q.map(q=>abs(q.v).toString(2).length)),checks,marginChecks,hits,bands:[...bands],variantSlots:variantSlots.size,maxErrorUnits,meanErrorUnits:Number(sumAbsZ)/Number(BigInt(N)*gamma),layerMassWeight:Number(sumE)/N};
}
function sumBig(a){return a.reduce((s,x)=>s+x,0n)}function totalE(a){return sumBig(a)}
console.log(JSON.stringify({jointHull:hullBank(),transverseShear:shearBank()},null,2));
