let seed=0xe9d11142>>>0,assertions=0,dictCases=0,dyadicLevels=0,physicalRanges=0,physicalSigns=0,intervalThresholds=0;
function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
function ri(a,b){return a+rng()%(b-a+1);}
function ok(x){assertions++;if(!x)throw Error("check "+assertions);}
function tail(A,k,S){return A.filter(a=>2*S*a.length>=k).length;}
for(let t=0;t<5000;t++){
 let N=ri(4,300),M=ri(1,100),S=ri(1,30),A=[];
 for(let j=0;j<M;j++){let n=ri(1,N),a=new Set;while(a.size<n)a.add(ri(0,N-1));A.push([...a]);}
 let W=A.reduce((s,a)=>s+a.length,0),sum=0;
 for(let k=1;k<=N;k*=2){sum+=k*tail(A,k,S);dyadicLevels++;}
 ok(sum<=4*S*W); // c=1/2
 let exact=0;for(let k=1;k<=N;k++)exact+=tail(A,k,S);
 ok(exact<=2*S*W);
 dictCases++;
}
for(let t=0;t<100;t++){
 let m=ri(5,11),S=ri(1,m),w=Array.from({length:m},()=>ri(1,15)),P=[],blocks=[];
 for(let i=0;i<m;i++){
  let B=[];for(let j=0;j<w[i];j++){B.push(P.length);P.push({x:BigInt(10000*i+j),cl:i});}blocks.push(B);
 }
 let edges=[];
 for(let a=0;a<m;a++)for(let b=a;b<m&&b<a+S;b++){
  let lo=10000n*BigInt(a)-100n,hi=10000n*BigInt(b)+100n,cen2=lo+hi,r2=(hi-lo)**2n;
  let E=[];for(let j=0;j<P.length;j++){let inBall=(2n*P[j].x-cen2)**2n<r2;ok(inBall===(P[j].cl>=a&&P[j].cl<=b));physicalSigns++;if(inBall)E.push(j);}
  physicalRanges++;edges.push({a,b,size:E.length});
 }
 let N=P.length,dy=0;
 for(let k=1;k<=N;k*=2){
  let T=edges.filter(e=>e.size>=k).sort((e,f)=>e.b-f.b),set=[],last=-1;
  for(let e of T)if(last<e.a){last=e.b;set.push(last);}
  let heavyRep=w.map((w,i)=>S*w>=k?i:-1).filter(i=>i>=0);
  ok(T.every(e=>heavyRep.some(i=>e.a<=i&&i<=e.b)));
  ok(set.length<=heavyRep.length);dy+=k*set.length;intervalThresholds++;
 }
 ok(dy<=2*S*N);
}
console.log(JSON.stringify({dictCases,dyadicLevels,physicalRanges,physicalSigns,intervalThresholds,assertions},null,2));
