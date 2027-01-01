"use strict";
let assertions=0;
function ok(x){if(!x)throw Error("assertion "+assertions);assertions++;}
let rng=0x5eeda117>>>0;
function rand(){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return rng>>>0;}
const m=20,mask=(1<<m)-1,MAX=4096;
function addr(x){let a=0n;for(let j=m-1;j>=0;j--)a=8n*a+BigInt((x>>j)&1);return a;}
function fd(x,y){return x===y?0:m-31+Math.clz32(x^y);}
const data=[],keys=new Set;
while(data.length<MAX){let x=rand()&mask,y=rand()&mask,k=x+","+y;if(keys.has(k))continue;keys.add(k);data.push([x,y,addr(x),addr(y)]);}
let report=[];
for(const N of [16,32,64,128,256,512,1024,4096]){
 const start=assertions,lmax=Math.floor(Math.log2(N));let goodEvents=0,weightedCases=0,directTraceChecks=0,virtualPaths=0,lipschitzChecks=0,theoremCases=0;
 for(let L=2;L<=lmax;L++){
  const Q=1<<L,d=L-1,cap=Math.ceil(32*N/Q),weights=[],gCounts=[],rows=[];
  let I=0,F=0;
  function features(p,i){
   let a=p[0]>>(m-i),b=p[1]>>(m-(L-i)),Ny=1<<(L-i);
   if((a&1)!==(b&1))return null;
   return [((a^1)*Ny+(b^1)),(a>>1)*(Ny>>1)+(b>>1)];
  }
  for(let i=1;i<L;i++){
   let W=new Int32Array(Q),G=new Int32Array(Q/4),rr=[];
   for(let s=0;s<N;s++){let v=features(data[s],i);rr.push(v);if(v){W[v[0]]++;G[v[1]]++;I++;}}
   let sf=0,sg=0;for(let x of W)sf+=x;for(let x of G){sg+=x;F+=Math.max(0,x-cap);}
   ok(sf===sg);weights[i]=W;gCounts[i]=G;rows[i]=rr;
  }
  const good=(3*I>=N*d&&48*F<=N*d);if(good)goodEvents++;
  for(let z=0;z<12;z++){
   let j=rand()%N,p=[rand()&mask,rand()&mask],df=0;
   for(let i=1;i<L;i++){
    let old=rows[i][j],nu=features(p,i),G=gCounts[i];
    if(old?.[1]===nu?.[1])continue;
    if(old){let k=old[1];df+=Math.max(0,G[k]-1-cap)-Math.max(0,G[k]-cap);}
    if(nu){let k=nu[1];df+=Math.max(0,G[k]+1-cap)-Math.max(0,G[k]-cap);}
   }
   ok(Math.abs(df)<=2*d);lipschitzChecks++;
  }
  let sets=[[]];
  const smallCap=Math.ceil(Q/3168)-1;
  const draws=N<=512?12:6;
  for(let z=0;z<draws;z++){
   let size=z%3===0?smallCap:Math.min(N-1,Math.floor(Q/8)+(rand()%(Math.max(1,Q/8)))),sel=new Set;
   while(sel.size<size)sel.add(rand()%N);
   sets.push([...sel]);
  }
  for(let S of sets){
   weightedCases++;
   const theorem=good&&3168*S.length<Q;if(theorem)theoremCases++;
   let mark=[],seen=[],dirtyCount=0,dirtyWeight=0,cleanWeight=0;
   for(let i=0;i<=L;i++){mark[i]=new Uint8Array(Q);seen[i]=new Uint8Array(Q);}
   for(let b=0;b<Q;b+=2)mark[0][b]=1;
   for(let a=0;a<Q;a+=2)mark[L][a]=1;
   for(let i=1;i<L;i++){
    const Nx=1<<i,Ny=1<<(L-i),dirty=new Set,rr=rows[i],G=gCounts[i];
    for(let z of S){if(rr[z])dirty.add(rr[z][1]);}
    dirtyCount+=dirty.size;
    for(let g of dirty)dirtyWeight+=G[g];
    for(let a=0;a<Nx;a++)for(let b=0;b<Ny;b++){
     let group=(a>>1)*(Ny>>1)+(b>>1),eq=(a&1)===(b&1);
     if(eq!==dirty.has(group)){mark[i][a*Ny+b]=1;if(eq)cleanWeight+=weights[i][a*Ny+b];}
    }
   }
   ok(dirtyCount<=d*S.length);ok(dirtyWeight<=cap*d*S.length+F);ok(cleanWeight===I-dirtyWeight);
   if(theorem)ok(4*cleanWeight>N*d);
   let totalWeight=0,maxWeight=-1,paths=0,maxQ=null;
   let sel=new Set(S),qset=new Set;
   function direct(x,y,expect,all){
    const ax=x<<(m-L),ay=y<<(m-L),X=addr(ax),Y=addr(ay),T=8n**BigInt(2*m-L);
    let hit=0;
    for(let s=0;s<N;s++){
     if(!all&&!sel.has(s)&&s%17!==0)continue;
     const p=data[s],i=fd(p[0],ax),j=fd(p[1],ay),target=i>0&&j>0&&i+j===L&&((p[0]>ax)===(p[1]>ay));
     const prod=(p[2]-X)*(p[3]-Y);
     ok((2n*prod>T&&prod<2n*T)===target);directTraceChecks++;
     if(sel.has(s))ok(!target);
     if(target)hit++;
    }
    if(all)ok(hit===expect);
   }
   for(let y=0;y<Q;y++)if(mark[0][y]){
    let a=0,b=y,count=0;
    paths++;virtualPaths++;
    for(let i=0;i<=L;i++){
     let Ny=1<<(L-i),idx=a*Ny+b;
     ok(mark[i][idx]&&!seen[i][idx]);seen[i][idx]=1;
     if(i>0&&i<L&&(a&1)===(b&1))count+=weights[i][idx];
     if(i===L)break;
     b>>=1;let nextNy=Ny>>1,z0=2*a*nextNy+b,z1=z0+nextNy;
     ok(mark[i+1][z0]+mark[i+1][z1]===1);
     a=2*a+(mark[i+1][z0]?0:1);
    }
    ok(!qset.has(a*Q+y));qset.add(a*Q+y);
    totalWeight+=count;if(count>maxWeight){maxWeight=count;maxQ=[a,y,count];}
    if(N<=128||paths<=8)direct(a,y,count,true);
   }
   ok(paths===Q/2);ok(totalWeight===cleanWeight);
   for(let i=0;i<=L;i++)for(let j=0;j<Q;j++)ok(seen[i][j]===mark[i][j]);
   if(theorem)ok(2*Q*maxWeight>N*d);
   direct(...maxQ,true);
  }
 }
 report.push({N,levels:lmax-1,goodEvents,lipschitzChecks,weightedCases,theoremCases,virtualPaths,directTraceChecks,assertions:assertions-start});
}
const pre=assertions;let expectationCases=0,nonzeroOverflowCases=0;
for(const N of [64,128,192,256,512,1024]){
 for(let L=2;(1<<L)<=N;L++){
  let Q=1<<L,B=Math.ceil(32*N/Q),num=0n,choose=1n;
  for(let j=0;j<=N;j++){
   if(j>B)num+=BigInt(j-B)*choose*2n**BigInt(j)*BigInt(Q-2)**BigInt(N-j);
   if(j<N)choose=choose*BigInt(N-j)/BigInt(j+1);
  }
  ok(num*BigInt(Q)*500n<=BigInt(N)*BigInt(Q)**BigInt(N));
  expectationCases++;if(num>0n)nonzeroOverflowCases++;
 }
}
let thresholdCases=0;
for(let N=4;N<=10000;N++){
 let lm=Math.floor(Math.log2(N)),k=L=>Math.ceil(N*(L-1)/(2*(1<<L)));
 ok((1<<lm)>N/2&& (1<<lm)<=N);
 ok(2*k(lm)>=lm-1&&k(lm)<=lm);
 for(let L=2;L<lm;L++){ok(k(L)>=k(L+1)&&k(L)<=2*k(L+1));thresholdCases++;}
}
console.log(JSON.stringify({report,expectationCases,nonzeroOverflowCases,thresholdCases,expectationAndThresholdAssertions:assertions-pre,assertions}));
