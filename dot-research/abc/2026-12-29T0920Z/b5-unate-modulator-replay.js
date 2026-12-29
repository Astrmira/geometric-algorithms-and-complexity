/* Unate sign-bank flatness and signed-wedge modulator controls, exact integer probabilities. */
const ck=(x,m)=>{if(!x)throw Error(m)},pow=(a,b)=>BigInt(a)**BigInt(b);
function pc(x){let c=0;while(x){x&=x-1;c++}return c}
function traces(n){let T=[];for(let p=0;p<3**n;p++){let c=p,a=0,b=0,d=0;for(let i=0;i<n;i++){let z=c%3;c=Math.floor(c/3);if(z!==2){d++;if(z)a|=1<<i;else b|=1<<i}}let S=[];for(let x=0;x<1<<n;x++)if((x&a)===a&&!(x&b))S.push(x);T.push({d,S})}return T}
// Capacitated endpoint assignment by exact augmenting paths; assigned endpoint is tail.
function orient(n,E,D){
 let slot=Array(n*D).fill(-1),tail=Array(E.length).fill(-1);
 function aug(i,seen){for(let v of E[i])for(let j=v*D;j<(v+1)*D;j++)if(!seen.has(j)){seen.add(j);if(slot[j]<0||aug(slot[j],seen)){slot[j]=i;tail[i]=v;return true}}return false}
 for(let i=0;i<E.length;i++)if(!aug(i,new Set()))return null;
 let N=Array(n).fill(0);for(let i=0;i<E.length;i++){let [a,b]=E[i],v=tail[i];N[v]|=1<<(v===a?b:a)}
 ck(N.every(s=>pc(s)<=D),'orientation capacity');return N
}
function qRatio(D){return D===0?[2n,1n]:[pow(D+1,D+1),pow(D,D)]}
function indSampler(n,E,D){
 let N=orient(n,E,D);ck(N!==null,'orientation unavailable');
 let r=D===0?2:D+1,s=D===0?1:D,den=pow(r,n),mass=Array(1<<n).fill(0n);
 for(let marks=0;marks<1<<n;marks++){let x=0;for(let i=0;i<n;i++)if((marks&(1<<i))&&!(marks&N[i]))x|=1<<i;
  ck(E.every(([a,b])=>!((x&(1<<a))&&(x&(1<<b)))),'not independent');mass[x]+=pow(s,n-pc(marks))}
 ck(mass.reduce((a,b)=>a+b,0n)===den,'mass one');
 for(let x=0;x<1<<n;x++)ck(!!mass[x]===E.every(([a,b])=>!((x&(1<<a))&&(x&(1<<b)))),'support equality');
 return {mass,den}
}
let graphControls=[];
for(let n=1;n<=5;n++){
 let pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);
 let graphs=0,checks=0,orientCounts=Array(5).fill(0),T=traces(n);
 for(let m=0;m<1<<pairs.length;m++){let E=pairs.filter((_,i)=>(m>>i)&1),D=0;while(orient(n,E,D)===null)D++;orientCounts[D]++;graphs++;
  let {mass,den}=indSampler(n,E,D),[a,b]=qRatio(D);for(let t of T){let z=t.S.reduce((s,x)=>s+mass[x],0n);if(z){checks++;ck(z*pow(a,t.d)>=den*pow(b,t.d),'flatness of independent-set sampler')}}
 }
 graphControls.push({n,graphs,checks,orientCounts})
}
// comparison rules [i,j,a,b] forbid bits a,b on endpoints.
function badSets(n,C){
 let S=new Set(),by=Array.from({length:n},()=>[[],[]]);
 for(let [i,j,a,b] of C){by[i][a].push(j);by[j][b].push(i)}
 for(let i=0;i<n;i++)for(let u of by[i][0])for(let v of by[i][1])S.add((1<<i)|(1<<u)|(1<<v));
 return [...S]
}
function unate(n,C,R){
 let need=Array(n).fill(-1);
 for(let [i,j,a,b] of C)if(!(R&((1<<i)|(1<<j)))){if(need[i]>=0&&need[i]!==a||need[j]>=0&&need[j]!==b)return null;need[i]=a;need[j]=b}
 return need
}
function hit(S,R=0,b=Infinity){let q=S.find(x=>!(x&R));if(q===undefined)return R;if(b<=0)return null;for(let x=q;x;){let z=x&-x;x^=z;let a=hit(S,R|z,b-1);if(a!==null)return a}return null}
function mod(n,C){let S=badSets(n,C),best=0;while(hit(S,0,best)===null)best++;let R=hit(S,0,best);
 let min=Infinity;for(let q=0;q<1<<n;q++){let u=unate(n,C,q);ck((u!==null)===S.every(x=>x&q),'bad-set equivalence');if(u!==null)min=Math.min(min,pc(q))}
 ck(pc(R)===min&&min===best,'exact modulator');return R
}
function conditionalSampler(n,C,R,T){
 let W=[];for(let x=0;x<1<<n;x++)if(C.every(([i,j,a,b])=>!(((x>>i)&1)===a&&((x>>j)&1)===b)))W.push(x);if(!W.length)return 0;
 let assignments=[...new Set(W.map(x=>x&R))],need=unate(n,C,R);ck(need!==null,'residual unate');
 const D=3,r=D+1,s=D,den=BigInt(assignments.length)*pow(r,n),mass=Array(1<<n).fill(0n);
 for(let a of assignments){
  let fiber=W.filter(x=>(x&R)===a),free=[],fixed=0;
  for(let i=0;i<n;i++)if(!(R&(1<<i))){
   let v=(fiber[0]>>i)&1;if(fiber.every(x=>((x>>i)&1)===v)){if(v)fixed|=1<<i}else free.push(i)
  }
  let E=[],flip=free.map(i=>need[i]<0?0:1^need[i]); // y=x XOR flip; prohibited sign ->1
  for(let [i,j] of C){let u=free.indexOf(i),v=free.indexOf(j);if(u>=0&&v>=0&&!E.some(([a,b])=>a===u&&b===v||a===v&&b===u))E.push([u,v])}
  let S=indSampler(free.length,E,D);
  for(let y=0;y<1<<free.length;y++)if(S.mass[y]){
   let x=a|fixed;for(let i=0;i<free.length;i++)if(((y>>i)&1)^flip[i])x|=1<<free[i];
   ck(fiber.includes(x),'conditional unate support');mass[x]+=S.mass[y]*pow(r,n-free.length)
  }
 }
 ck(mass.reduce((a,b)=>a+b,0n)===den,'mixture mass');
 for(let x of W)ck(mass[x]>0n,'complete mixture support');
 const [qa,qb]=qRatio(D);let checks=0;
 for(let t of T){let z=t.S.reduce((m,x)=>m+mass[x],0n);if(z){checks++;ck(z*pow(2,pc(R))*pow(qa,t.d)>=den*pow(qb,t.d),'modulated trace flatness')}}
 return checks
}
const n=4,pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);let modCounts=Array(5).fill(0),modChecks=0,mixChecks=0,nonempty=0,T=traces(n);
for(let p=0;p<5**pairs.length;p++){
 let c=p,C=[];for(let [i,j] of pairs){let z=c%5;c=Math.floor(c/5);if(z<4)C.push([i,j,z&1,z>>1])}
 let R=mod(n,C);modCounts[pc(R)]++;modChecks++;
 // Every 31st bank additionally checks the exact probability construction.
 if(p%31===0){let q=conditionalSampler(n,C,R,T);if(q)nonempty++;mixChecks+=q}
}
let seed=0x519f728e;const rand=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0};
let multiChecks=0,multiMix=0;
for(let z=0;z<512;z++){let C=[];for(let [i,j] of pairs){let m=rand()&15;for(let d=0;d<4;d++)if(m&(1<<d))C.push([i,j,d&1,d>>1])}
 let R=mod(n,C);multiChecks++;let q=conditionalSampler(n,C,R,T);if(q)multiMix+=q
}
let chain=[];for(let k=1;k<=128;k++){let S=Array.from({length:Math.max(0,k-2)},(_,i)=>[i,i+1,i+2]),R=new Set();for(let i=2;i<k;i+=3)R.add(i);
 ck(S.every(Q=>Q.some(v=>R.has(v)))&&R.size===Math.floor(k/3),'chain modulator hitting');chain.push({k,minimum:Math.floor(k/3)})}
console.log(JSON.stringify({graphControls,modulator:{singleWireBanks:modChecks,sizeDistribution:modCounts,mixtureNonempty:nonempty,mixtureTraceChecks:mixChecks,multiWireBanks:multiChecks,multiWireMixtureChecks:multiMix},chain},null,2));