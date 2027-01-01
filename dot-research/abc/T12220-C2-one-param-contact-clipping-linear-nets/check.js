"use strict";
let counts={assertions:0,banks:0,samples:0,actualGapRuns:0,potentialMarkedCells:0,appearanceIff:0,exactProbabilityWeights:0,missedClippedQueries:0,wholeConflictChecks:0,oppositeBlockerCompetitions:0,simultaneousEventTransitions:0,isolatedActiveRuns:0};
function ck(x,s){counts.assertions++;if(!x)throw Error(s)}
function pop(x){let n=0;while(x){x&=x-1;n++}return n}
let seed=54389;function ri(n){seed=(1664525*seed+1013904223)>>>0;return seed%n}
function test(N,T,A){
 const all=(1<<N)-1,active=(i,t)=>i<0||i===N||!!(A[i]>>t&1);
 const timeMasks=Array.from({length:T},(_,t)=>A.reduce((m,a,i)=>m|((a>>t&1)<<i),0));
 const activeRuns=A.map(a=>{let runs=0;for(let t=0;t<T;t++)if((a>>t&1)&&(!t||!(a>>(t-1)&1))){runs++;if(t===T-1||!(a>>(t+1)&1))counts.isolatedActiveRuns++}return runs});
 const s=Math.max(1,...activeRuns),bank=new Map,perSample=[];
 for(let t=1;t<T;t++)if(pop(timeMasks[t]^timeMasks[t-1])>=2)counts.simultaneousEventTransitions++;
 for(let S=0;S<=all;S++){
   counts.samples++;
   const pairsAt=Array.from({length:T},(_,t)=>{let p=[-1];for(let i=0;i<N;i++)if(active(i,t)&&(S>>i&1))p.push(i);p.push(N);return p.slice(0,-1).map((a,j)=>[a,p[j+1]])});
   let gapMap=new Map;
   for(let t=0;t<T;t++)for(let [a,b]of pairsAt[t]){
     let key=a+","+b,arr=gapMap.get(key)||[];
     if(arr.length&&arr[arr.length-1][1]===t-1)arr[arr.length-1][1]=t;
     else arr.push([t,t]);
     gapMap.set(key,arr)
   }
   let cells=[];
   for(let [key,runs]of gapMap){
     let [a,b]=key.split(",").map(Number),interior=0;
     for(let i=a+1;i<b;i++)interior|=1<<i;
     for(let [L,R]of runs){
       let D=0,Cg=0,C=0,witness=[];
       if(a>=0)D|=1<<a;if(b<N)D|=1<<b;
       for(let t=L;t<=R;t++){
         ck(active(a,t)&&active(b,t)&&!(interior&S&timeMasks[t]),"gap adjacency");
         Cg|=interior&timeMasks[t];
       }
       C=Cg;
       for(let t of [L-1,R+1]){
        if(t<0||t>=T||!active(a,t)||!active(b,t)){witness.push(-1);continue}
        const candidates=interior&timeMasks[t],blockers=candidates&S;
        ck(blockers!==0,"maximal adjacent state witness");
        let w=0;while(!(blockers>>w&1))w++;
        witness.push(w);D|=1<<w;C|=candidates&((1<<w)-1)
       }
       if(witness.every(i=>i>=0)&&witness[0]!==witness[1]){
        if(active(witness[0],R+1)||active(witness[1],L-1))counts.oppositeBlockerCompetitions++;
       }
       ck(!(D&C)&&pop(D)<=4&&(D&S)===D&&!(C&S),"disjoint exact canonical record");
       const name=[a,b,L,R,...witness].join(",");
       let old=bank.get(name);
       if(old){ck(old.D===D&&old.C===C,"canonical definition fixed");old.S.add(S)}
       else bank.set(name,{D,C,S:new Set([S])});
       cells.push({a,b,L,R,Cg,C});counts.actualGapRuns++;
     }
   }
   ck(cells.length<=(1+4*s)*pop(S)+1,"linear sample-cell bound");
   perSample.push(cells);
   for(let t=0;t<T;t++)for(let l=0;l<N;l++)for(let r=l;r<N;r++){
     let clip=((1<<(r+1))-1)^((1<<l)-1),hits=clip&timeMasks[t];if(!hits||hits&S)continue;
     let interval=0;while(!(hits>>interval&1))interval++;
     const possible=cells.filter(T=>T.L<=t&&t<=T.R&&T.a<interval&&interval<T.b);
     ck(possible.length===1,"unique gap for first hit");
     ck((hits&possible[0].Cg)===hits&&(hits&possible[0].C)===hits,"whole missed clipped trace in one C");
     counts.missedClippedQueries++;counts.wholeConflictChecks++;
   }
 }
 for(let T of bank.values()){
    counts.potentialMarkedCells++;
    for(let S=0;S<=all;S++){
      ck(T.S.has(S)===((T.D&S)===T.D&&!(T.C&S)),"exact appearance iff");counts.appearanceIff++;
    }
    for(let [p,q]of [[1n,3n],[3n,5n]]){
      let w=0n;for(let S of T.S){let z=pop(S);w+=p**BigInt(z)*(q-p)**BigInt(N-z)}
      let d=pop(T.D),c=pop(T.C);
      ck(w===p**BigInt(d)*(q-p)**BigInt(c)*q**BigInt(N-d-c),"exact Bernoulli occurrence");counts.exactProbabilityWeights++;
    }
 }
 counts.banks++;
}
// Exhaust all activity profiles of 3 labels across 4 time states.
for(let n=0;n<4096;n++)test(3,4,[n&15,(n>>4)&15,(n>>8)&15]);
// Larger arbitrary simultaneous/isolated events; time components need not be generic.
for(let N=4;N<=8;N++)for(let rep=0;rep<25;rep++)test(N,7,Array.from({length:N},()=>ri(128)));
process.stdout.write(JSON.stringify(counts)+"\n");