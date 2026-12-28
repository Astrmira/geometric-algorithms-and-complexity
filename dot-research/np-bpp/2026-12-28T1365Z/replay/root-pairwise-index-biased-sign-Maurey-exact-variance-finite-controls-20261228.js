// Exact integer scaled pairwise-index / independent biased sign check, pure finite controls.
let cases=0,seedChecks=0,pairChecks=0,signChecks=0;
for(const Q of [7,11,13])for(const q of [2,3,4,5]){if(q>Q)continue;for(let t=0;t<4;t++){
 let counts=[1+t,2,q===5?2:1];counts.push(Q-counts.reduce((s,v)=>s+v,0));if(counts[3]<0)continue;
 let J=[];for(let i=0;i<4;i++)for(let j=0;j<counts[i];j++)J.push(i);
 // Each atom squared norm <=25 (scale 5), sign positive probability bias[i]/10.
 let U=[[3,4],[5,0],[0,-5],[-4,3]],bias=[1+t,6,9-t,5],mu=[0n,0n],second=0n;
 for(let i=0;i<4;i++){for(let c=0;c<2;c++)mu[c]+=BigInt(counts[i]*(2*bias[i]-10)*U[i][c]);second+=BigInt(100*Q*counts[i]*(U[i][0]**2+U[i][1]**2))}
 // mean atom numerator / (10 Q), second moment numerator normalized same denominator squared.
 let den=BigInt(10*Q),variance=second-mu[0]**2n-mu[1]**2n;
 let moment=0n,total=0n,best=null;let hist=Array.from({length:q},()=>[0,0,0,0]);let pairs=Array.from({length:q},()=>Array.from({length:q},()=>Array(16).fill(0)));
 for(let A=0;A<Q;A++)for(let B=0;B<Q;B++){let ix=Array.from({length:q},(_,i)=>J[(A*i+B)%Q]);seedChecks++;
 for(let i=0;i<q;i++){hist[i][ix[i]]++;for(let j=i+1;j<q;j++)pairs[i][j][4*ix[i]+ix[j]]++}
 for(let mask=0;mask<(1<<q);mask++){let w=1n,s=[0n,0n];for(let i=0;i<q;i++){let plus=(mask>>i)&1,j=ix[i],sgn=plus?1:-1;w*=BigInt(plus?bias[j]:10-bias[j]);s[0]+=BigInt(sgn*U[j][0]);s[1]+=BigInt(sgn*U[j][1])}let dist=(s[0]*den-BigInt(q)*mu[0])**2n+(s[1]*den-BigInt(q)*mu[1])**2n;
 moment+=w*dist;total+=w;signChecks++;if(best===null||dist<best)best=dist}
 }
 for(let i=0;i<q;i++){for(let a=0;a<4;a++)if(hist[i][a]!==Q*counts[a])throw Error("marginal");
 for(let j=i+1;j<q;j++)for(let a=0;a<4;a++)for(let b=0;b<4;b++){if(pairs[i][j][4*a+b]!==counts[a]*counts[b])throw Error("pairs");pairChecks++}}
 // E distance numerator for q-sample mean = q * variance numerator, same denominator (q den)^2.
 if(moment!==BigInt(q)*variance*total||best*total>moment)throw Error("variance/exists");
 cases++
}}
console.log({cases,seedChecks,pairChecks,signChecks,exactVariance:true,scope:"pure finite abstract rational-scaled controls; not actual B2"});
