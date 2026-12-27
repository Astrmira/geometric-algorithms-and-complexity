// Independent actual seven-root d2 semantic policy, soft unit paid choices.
function run(){
const opts=[[1,5],[0,6],[5,0],[5,0],[5,0]],weights=Array(1024).fill(0);
function matches(p,x){for(let i=0;i<5;i++){const o=(p>>(2*i))&3,xi=(x>>i)&1;if(o>=2){if(xi!==o-2)return false}else{const j=opts[i][o],xj=j===5?1:j===6?0:((x>>j)&1);if(xi===xj)return false}}return true}
for(let p=0;p<1024;p++)for(let x=0;x<32;x++)if(matches(p,x))weights[p]++;
let histories=0,zero=0,minNum=1,minDen=1,singleMinNum=1,singleMinDen=1,Z=weights.reduce((s,w)=>s+w,0);
for(let i=0;i<5;i++)for(let p=0;p<1024;p++){if((p>>(2*i))&3)continue;let w=Array.from({length:4},(_,o)=>weights[p|(o<<(2*i))]),sum=w.reduce((s,v)=>s+v,0);if(!sum){zero++;continue}histories++;let num=w[2]+w[3];if(3*num<sum||6*w[2]<sum||6*w[3]<sum)throw Error("tail inequality");if(num*minDen<minNum*sum){minNum=num;minDen=sum}if(Math.min(w[2],w[3])*singleMinDen<singleMinNum*sum){singleMinNum=Math.min(w[2],w[3]);singleMinDen=sum}}
return {Z,totalPolicies:1024,totalAssignments:32,positiveFullHistories:histories,zeroHistories:zero,minimumPaid:[minNum,minDen],minimumOnePhase:[singleMinNum,singleMinDen],scope:"actual semantic d2 owner graph, finite unit-soft weights; no full physical completion rerun"}
}
run()
