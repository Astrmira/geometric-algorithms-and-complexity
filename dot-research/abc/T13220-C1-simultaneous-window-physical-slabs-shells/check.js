"use strict";
const abs=x=>x<0n?-x:x,sq=x=>x*x,floorDiv=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b);
function isqrt(x){if(x<2n)return x;let g=1n<<BigInt((x.toString(2).length+1)>>1);while(true){let h=(g+x/g)>>1n;if(h>=g)return g;g=h;}}
function addr(s,n){let x=0n;for(let i=n-1;i>=0;i--)x=8n*x+BigInt((s>>i)&1);return x;}
const fd=(a,b,n)=>a===b?0:n-31+Math.clz32(a^b);
let assertions=0;
function ok(v){if(!v)throw Error("assertion "+assertions);assertions++;}
let seed=0x19831231;
const rnd=m=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)%m);
const report=[];
for(let n=1;n<=4;n++){
 const begin=assertions,D=1<<n,N=D*D,P=8n**BigInt(n),R0=4096n*P*P,Cden=65536n*P*P,E=P*P*Cden;
 ok(600n*P*P<Cden);
 const A=Array.from({length:D},(_,s)=>addr(s,n)),PE=[];
 for(let s=0;s<D;s++)for(let t=0;t<D;t++) PE.push([A[s]*P*Cden,A[t]*P*Cden,A[s]*A[t]*Cden]);
 let physicalPairs=0,pathCases=0,virtualPaths=0,dupPhysical=0;
 for(let L=2;L<=2*n;L++){
  const Q=1<<L,dL=Math.min(L-1,2*n-L+1),w=N/Q,T=8n**BigInt(2*n-L);
  const hits=[];
  for(let x=0;x<D;x++)for(let y=0;y<D;y++){
   const ax=A[x],ay=A[y],nd=[-ay,-ax,P],K=nd.reduce((r,v)=>r+sq(v),0n);
   const hbits=64+10*n,scale=1n<<BigInt(hbits),rootLo=isqrt(K*scale*scale);
   ok(rootLo**2n<=K*scale*scale&&(rootLo+1n)**2n>K*scale*scale);
   const cnum=nd.map(z=>{
    ok(abs(R0*z)*scale*Cden<rootLo*(rootLo+1n));
    const num=R0*z*scale*Cden*(4n*P*K)-(4n*ax*ay-5n*T)*z*Cden*rootLo,den=rootLo*4n*P*K;
    return floorDiv(num,den);
   });
   const ce=cnum.map(z=>z*P*P),rd=3n*T*Cden/4n,rin2=sq(R0*E-rd),rout2=sq(R0*E+rd);
   let hs=[],splitCount=new Int32Array(L+1);
   for(let s=0;s<D;s++)for(let t=0;t<D;t++){
    physicalPairs++;
    const p=(A[s]-ax)*(A[t]-ay),i=fd(s,x,n),j=fd(t,y,n),target=i>0&&j>0&&i+j===L&&((s>x)===(t>y));
    const band=2n*p>T&&p<2n*T;
    ok(band===target);
    const dist2=PE[s*D+t].reduce((r,z,k)=>r+sq(z-ce[k]),0n);
    ok((dist2>rin2&&dist2<rout2)===target);
    if(target){hs.push(s*D+t);splitCount[i]++;}
   }
   for(let i=1;i<L;i++){
    let j=L-i,valid=i<=n&&j<=n,eqParity=valid&&((x>>(n-i))&1)===((y>>(n-j))&1);
    ok(splitCount[i]===(eqParity?w:0));
   }
   hits.push(hs);
  }
  const cap=Math.ceil(Q/8)-1,sets=[[]];
  if(cap>=1&&N<=16){for(let z=0;z<N;z++)sets.push([z]);}
  for(let r=0;r<64;r++){
   let size=cap>0?(r%3===0?cap:rnd(cap+1)):0,ss=new Set;
   while(ss.size<size)ss.add(rnd(N));
   sets.push([...ss]);
  }
  // Also concentrate selections in consecutive rows/columns and a diagonal.
  for(let k=0;k<Math.min(8,D);k++)if(cap>0){
   sets.push(Array.from({length:cap},(_,r)=>(r+k*D)%N));
   sets.push(Array.from({length:cap},(_,r)=>(r*D+k)%N).filter((x,i,ar)=>ar.indexOf(x)===i));
  }
  for(let S of sets){
   pathCases++;
   ok(S.length<Q/8);
   const mark=Array.from({length:L+1},()=>new Uint8Array(Q)),seen=Array.from({length:L+1},()=>new Uint8Array(Q));
   for(let b=0;b<Q;b+=2)mark[0][b]=1;
   for(let a=0;a<Q;a+=2)mark[L][a]=1;
   let dirtyTotal=0,clean=0;
   for(let i=1;i<L;i++){
    let j=L-i,Nx=1<<i,Ny=1<<j,dirty=new Set,valid=i<=n&&j<=n;
    if(valid)for(let id of S){
     let s=id>>n,t=id&(D-1),pa=s>>(n-i),pb=t>>(n-j);
     if((pa&1)===(pb&1))dirty.add((pa>>1)*(Ny>>1)+(pb>>1));
    }
    dirtyTotal+=dirty.size;
    for(let a=0;a<Nx;a++)for(let b=0;b<Ny;b++){
     let eqParity=(a&1)===(b&1),bad=dirty.has((a>>1)*(Ny>>1)+(b>>1));
     if(eqParity!==bad){mark[i][a*Ny+b]=1;if(valid&&eqParity)clean++;}
    }
    ok(mark[i].reduce((r,z)=>r+z,0)===Q/2);
   }
   ok(dirtyTotal<=dL*S.length);
   ok(clean===dL*Q/2-2*dirtyTotal);
   ok(clean>dL*Q/4);
   let totalHits=0,npaths=0,maxHit=0,qset=new Set,sel=new Set(S);
   for(let y=0;y<Q;y++)if(mark[0][y]){
    npaths++;virtualPaths++;
    let a=0,b=y,count=0;
    for(let i=0;i<=L;i++){
     let Ny=1<<(L-i),idx=a*Ny+b;
     ok(mark[i][idx]===1&&seen[i][idx]===0);seen[i][idx]=1;
     if(i>=1&&L-i>=1&&i<=n&&L-i<=n&&(a&1)===(b&1))count++;
     if(i===L)break;
     b>>=1;let nextNy=Ny>>1,idx0=(a*2)*nextNy+b,idx1=idx0+nextNy;
     ok(mark[i+1][idx0]+mark[i+1][idx1]===1);
     a=a*2+(mark[i+1][idx0]?0:1);
    }
    let xx=L<=n?a<<(n-L):a>>(L-n),yy=L<=n?y<<(n-L):y>>(L-n);
    const hs=hits[xx*D+yy];ok(hs.length===count*w);ok(hs.every(id=>!sel.has(id)));
    totalHits+=hs.length;maxHit=Math.max(maxHit,hs.length);qset.add(xx*D+yy);
   }
   for(let i=0;i<=L;i++)for(let z=0;z<Q;z++)ok(mark[i][z]===seen[i][z]);
   ok(npaths===Q/2);ok(totalHits===clean*w);ok(2*Q*maxHit>dL*N);
   dupPhysical+=npaths-qset.size;
  }
 }
 report.push({n,N,physicalPairs,pathCases,virtualPaths,duplicatePhysicalQueries:dupPhysical,assertions:assertions-begin});
}
const pre=assertions;
for(let n=2;n<=256;n++){
 const N=1n<<BigInt(2*n);
 const k=L=>{let d=Math.min(L-1,2*n-L+1),Q=1n<<BigInt(L);return (BigInt(d)*N+2n*Q-1n)/(2n*Q);};
 for(let L=2;L<2*n;L++){
  ok(k(L)>=k(L+1));ok(k(L)<=4n*k(L+1));ok(k(L+1)>=1n);
 }
 ok(k(2*n)===1n);
 if(n>=64){
  let u=k(Math.floor(n/2)),v=k(Math.ceil(3*n/2));
  ok(u**3n>N**2n);ok(v**3n<N);
 }
}
console.log(JSON.stringify({report,interpolationAssertions:assertions-pre,assertions}));
