/* Trace-flatness and comparison-graph tree-depth geometry controls. All mass checks exact integers. */
const ck=(x,m)=>{if(!x)throw Error(m)};
const pow=(a,b)=>BigInt(a)**BigInt(b);
function traces(k){
 const T=[];for(let code=0;code<3**k;code++){let p=code,yes=0,no=0,d=0;for(let j=0;j<k;j++){let v=p%3;p=Math.floor(p/3);if(v!==2){d++;if(v)yes|=1<<j;else no|=1<<j}}
 let S=[];for(let x=0;x<1<<k;x++)if((x&yes)===yes&&!(x&no))S.push(x);T.push({d,S})}return T
}
function ancestorData(parent){
 let anc=[],h=0;for(let i=0;i<parent.length;i++){let V=[],v=parent[i];while(v>=0){ck(v<i,'parents precede children');V.push(v);v=parent[v]}anc.push(V);h=Math.max(h,V.length+1)}
 let E=[];for(let v=0;v<parent.length;v++)for(let u of anc[v])E.push([u,v]);return {anc,h,E}
}
function verifySampler(parent,relations,T){
 const k=parent.length,{anc,h,E}=ancestorData(parent),W=[];
 for(let x=0;x<1<<k;x++)if(E.every(([a,b],i)=>relations[i]&(1<<(((x>>a)&1)+2*((x>>b)&1)))))W.push(x);
 if(!W.length)return {nonempty:0,checks:0};
 let mass=Array(1<<k).fill(0);
 for(let x of W){let free=0;for(let i=0;i<k;i++){
  let signs=0;for(let y of W)if(anc[i].every(v=>((x>>v)&1)===((y>>v)&1)))signs|=1<<((y>>i)&1);
  ck(signs&(1<<((x>>i)&1)),'literal extension');if(signs===3)free++
 }mass[x]=1<<(k-free)}
 ck(mass.reduce((a,b)=>a+b,0)===(1<<k),'sampler total mass');
 let checks=0;const D=1<<k;
 for(let t of T){let m=t.S.reduce((s,x)=>s+mass[x],0);if(m){checks++;ck(BigInt(m)*pow(2,h*t.d)>=BigInt(D),'tree-depth flatness')}}
 return {nonempty:1,checks}
}
let forestControls=[];
for(const parent of [[-1,0,0,0,0],[-1,0,0,1,2],[-1,0,1,0]]){
 const {h,E}=ancestorData(parent),T=traces(parent.length);let banks=0,nonempty=0,checks=0;
 function rec(R){if(R.length===E.length){banks++;let q=verifySampler(parent,R,T);nonempty+=q.nonempty;checks+=q.checks;return}for(let x of [15,14,13,11,7])rec(R.concat(x))}
 rec([]);
 let seed=0x13579bdf,multi=0,multiChecks=0;
 function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0}
 for(let z=0;z<512;z++){let R=E.map(()=>1+rand()%15),q=verifySampler(parent,R,T);multi+=q.nonempty;multiChecks+=q.checks}
 forestControls.push({parent,h,ancestorEdges:E.length,banks,nonempty,checks,additional512MultiwireBanksNonempty:multi,multiChecks})
}
// Chain exact near-optimal rational certificate. q is bracketed by two
// adjacent rationals on a 1/1000 grid, checked by the exact defining polynomial.
let chain=[];
for(let k=1;k<=64;k++){
 let s=1000n,r=BigInt(Math.ceil(1000*(1+Math.sqrt(k))));
 while(r*r-2n*r*s-BigInt(k-1)*s*s<0n)r++;
 while((r-1n)*(r-1n)-2n*(r-1n)*s-BigInt(k-1)*s*s>=0n)r--;
 const D=r*r,m=Array(k+1).fill(s*s);m[0]=m[k]=r*s;
 m[0]+=D-m.reduce((a,b)=>a+b,0n);ck(m[0]>=r*s,'chain leftover');
 let checks=0;for(let a=0;a<=k;a++)for(let b=a;b<=k;b++){
  const d=a===0&&b===k?0:a===0||b===k?1:2;
  let total=m.slice(a,b+1).reduce((a,b)=>a+b,0n);ck(total*pow(r,d)>=D*pow(s,d),'chain trace');checks++
 }
 chain.push({k,lowerNumerator:Number(r-1n),upperNumerator:Number(r),denominator:1000,traceIntervals:checks})
}
// At-most-one-zero exact bracketing and constructive weights.
let oneZero=[];
for(let k=1;k<=32;k++){
 const s=1000n;let lo=1000n,hi=BigInt((k+2)*1000),test=r=>pow(r,k)-BigInt(k)*s*pow(r,k-1)-pow(s,k);
 while(hi-lo>1n){let m=(hi+lo)>>1n;if(test(m)>=0n)hi=m;else lo=m}
 ck(test(hi)>=0n&&test(lo)<0n,'root bracket');
 let D=pow(hi,k),one=s*pow(hi,k-1),all=pow(s,k);all+=D-BigInt(k)*one-all;
 ck(all>=pow(s,k),'all-one weight');
 let checks=0;for(let d=0;d<=k;d++){
  let m=all+BigInt(k-d)*one;ck(m*pow(hi,d)>=D*pow(s,d),'all-positive trace');checks++;
  if(d>0){ck(one*pow(hi,d)>=D*pow(s,d),'specified-zero trace');checks++}
 }
 oneZero.push({k,lowerNumerator:Number(lo),upperNumerator:Number(hi),denominator:1000,traceTypes:checks})
}
// Exact q=3 weight certificate for every orientation of a star with <=6 leaves;
// exact q=21/8 (>golden-ratio squared) for the homogeneous star.
let stars=[],homogeneous=[];
for(let l=1;l<=6;l++){
 const n=l+1,T=traces(n),D=2n*pow(3,l);let checks=0;
 for(let orient=0;orient<(1<<l);orient++){
  let weights=Array(1<<n).fill(0n);
  for(let x=0;x<1<<n;x++){
   const root=x&1;let legal=true,free=0,zeros=0;
   for(let j=0;j<l;j++){let b=(x>>(j+1))&1,a=(orient>>j)&1;if(root===a){if(b===0)legal=false}else{free++;if(b===0)zeros++}}
   if(legal)weights[x]=pow(2,zeros)*pow(3,l-free)
  }
  ck(weights.reduce((a,b)=>a+b,0n)===D,'star mass');
  for(let t of T){let m=t.S.reduce((s,x)=>s+weights[x],0n);if(m){checks++;ck(m*pow(3,t.d)>=D,'star q3')}}
 }
 stars.push({leaves:l,orientations:1<<l,checks});
 const r=21n,s=8n,den=r*pow(r-s,l),w=Array(1<<n).fill(0n);let hc=0;
 for(let x=0;x<1<<n;x++){
  const root=x&1;if(!root){if((x>>1)===(1<<l)-1)w[x]=s*pow(r-s,l)}
  else{let z=0;for(let j=0;j<l;j++)if(!((x>>(j+1))&1))z++;w[x]=(r-s)*pow(s,z)*pow(r-2n*s,l-z)}
 }
 ck(w.reduce((a,b)=>a+b,0n)===den,'homogeneous star mass');
 for(let t of T){let m=t.S.reduce((z,x)=>z+w[x],0n);if(m){hc++;ck(m*pow(r,t.d)>=den*pow(s,t.d),'star 21/8')}}
 homogeneous.push({leaves:l,qNumerator:21,qDenominator:8,checks:hc})
}
console.log(JSON.stringify({forestControls,chain,oneZero,stars,homogeneous},null,2));