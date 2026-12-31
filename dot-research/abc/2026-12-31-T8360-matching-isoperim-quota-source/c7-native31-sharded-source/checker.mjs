function quota(n,base,extra,minJoint,opts={}){let L=base*n+2+extra,total=new Int16Array(n),left=new Int16Array(n),recent=new Int16Array(n).fill(-1),waive=new Int8Array(n),lastI=new Int8Array(n).fill(-1),w=new Int8Array(L),bucket=new Int16Array(L*n),F=new Int8Array(n*n),risks=[],visits=0,solutions=0,depthMax=0,hallCuts=0,scalarCuts=0,deathCuts=0,tripleCuts=0,riskAdds=0,stop=false,limit=opts.limit??Infinity,sol=[],prefixes=0,accepted=0;const begin=Date.now();
function visit(depth,used,prev,forced,remExtra,final){
 ++visits;if(visits>limit){stop=true;return}if(depth>depthMax)depthMax=depth;if(depth===(opts.splitDepth??0)){let j=prefixes++;if(j%(opts.shards??1)!==(opts.shard??0))return;accepted++;}
 if(depth===L){if(opts.triple&&risks.some(([a,b,c])=>{let E=0,bk=0,out=-1;for(let j=0;j<depth;j++){let x=w[j];if(x===a||x===b||x===c)bk++;else{if(bk>=2&&out===x)E++;bk=0;out=x}}return F[a*n+b]+F[a*n+c]+F[b*n+c]-E>2})){tripleCuts++;return}if(used!==n||remExtra||final!==prev)throw Error("terminal");++solutions;if(sol.length<1000)sol.push(Array.from(w).join(","));return}
 let active=0,past=0,future=0;const p=depth*n;
 if(opts.hall)bucket.fill(0,p,p+used);
 for(let i=0;i<used;i++)if(left[i]){active++;past+=total[i]-left[i];future+=left[i];if(opts.hall)bucket[p+lastI[i]]++}
 if(active&&(future>2*active-1+n-used||past>2*active-1+used-active)){scalarCuts++;return}
 if(opts.hall&&active){let demand=0,children=0;for(let i=0;i<used;i++){if(left[i])demand+=left[i]-1;if(demand>children+n-used){hallCuts++;return}children+=bucket[p+i]}}
 if(used===n&&remExtra)return;
 if(opts.death){
 // If all still-unintroduced labels have mandatory death flanks, the last one must be the global final label.
 if(used<n&&remExtra===0&&final>=0){deathCuts++;return}
 let cap=(base-1)*(n-used)+remExtra+(final<0?1:0);
 let demands=new Int8Array(used);
 for(let i=0;i<used;i++)if(left[i]&&i!==final&&!(waive[i]&2)){let t=left[i]>=2?used-1:lastI[i];demands[t]++}
 let need=0,avail=cap,exempt=final<0?1:0;
 for(let i=used-1;i>=0;i--){
   need+=demands[i];
   if(need>avail+exempt){deathCuts++;return}
   if(left[i])avail+=left[i]-1+(i===prev?1:0)
 }
 }
 if(opts.triple){
 for(let [a,b,c] of risks){const ids=[a,b,c],I=F[a*n+b]+F[a*n+c]+F[b*n+c];let E=0,inside=0,outside=-1,t0=0,t1=0,t2=0,p0=-1,p1=-1,p2=-1;
   for(let j=0;j<depth;j++){let x=w[j];if(x===a||x===b||x===c){inside++;
     if(x===a||x===b){if(p0>=0&&p0!==x)t0++;p0=x}
     if(x===a||x===c){if(p1>=0&&p1!==x)t1++;p1=x}
     if(x===b||x===c){if(p2>=0&&p2!==x)t2++;p2=x}
   }else{if(inside>=2&&outside===x)E++;inside=0;outside=x}}
   let R=(left[a]&&left[b]?3-t0:0)+(left[a]&&left[c]?3-t1:0)+(left[b]&&left[c]?3-t2:0);
   let O=inside&&outside>=0&&left[outside]?1:0;
   if(I-E-R-O>2){tripleCuts++;return}
 }
 }
 let latest=-1,count=used+(used<n?1:0);
 for(let x=0;x<count&&!stop;x++){
   const first=x===used;if(!first&&!left[x])continue;
   const allowed=first||latest<recent[x];latest=Math.max(latest,recent[x]);
   if(!allowed||prev===x||(forced>=0&&x!==forced))continue;
   if(!first)take(x,first,depth,used,prev,remExtra,final);
   else{for(let e=0;e<=remExtra&&!stop;e++){if(x+1===n&&e!==remExtra)continue;let s=e===0?0:e===1?1:3,t=e===1?2:s;for(let wv=s;wv<=t&&!stop;wv++){waive[x]=wv;total[x]=left[x]=base+(x===0?1:0)+e;take(x,first,depth,used,prev,remExtra-e,final);total[x]=left[x]=waive[x]=0}}}
 }}
function take(x,first,depth,used,prev,remExtra,final){let old=recent[x],oi=lastI[x];--left[x];recent[x]=depth;lastI[x]=used-(first?0:1);w[depth]=x;
 let bornFlank=first&&depth>0&&!(waive[x]&1),guard=-1;
 if(minJoint>2*(base+2)-2&&depth>=3&&w[depth-1]===w[depth-3]&&w[depth-2]===x&&!waive[x]&&!waive[w[depth-1]]){
  if(depth<4||depth+1===L||!left[w[depth-4]]){left[x]++;recent[x]=old;lastI[x]=oi;return}guard=w[depth-4]}
 let oldRisk=risks.length,edge=-1;
 if(opts.triple&&depth>=2&&w[depth-2]===x&&!waive[x]&&!waive[w[depth-1]]){
  let y=w[depth-1],a=Math.min(x,y),b=Math.max(x,y);edge=a*n+b;F[edge]++;
  for(let c=0;c<used;c++)if(c!==a&&c!==b&&!waive[c]){
   let u=Math.min(a,c),v=Math.max(a,c),r=Math.min(b,c),s=Math.max(b,c);
   if(F[edge]+F[u*n+v]+F[r*n+s]===3){risks.push([a,b,c].sort((x,y)=>x-y));riskAdds++}
  }
 }
 let ending=left[x]===0;
 if((ending&&final===x)===(depth+1===L)){if(!ending||final===x||depth+1!==L){let flank=bornFlank||(ending&&depth+1<L&&!(waive[x]&2));if((!flank||(prev>=0&&left[prev]))&&(!flank||guard<0||guard===prev))visit(depth+1,used+(first?1:0),x,flank?prev:guard,remExtra,final)}}
 if(ending&&final<0&&depth+1<L&&!stop){left[x]++;total[x]++;if((!bornFlank||(prev>=0&&left[prev]))&&(!bornFlank||guard<0||guard===prev))visit(depth+1,used+(first?1:0),x,bornFlank?prev:guard,remExtra,x);left[x]--;total[x]--;}
 if(edge>=0){F[edge]--;risks.length=oldRisk}left[x]++;recent[x]=old;lastI[x]=oi;
}
visit(0,0,-1,-1,extra,-1);return{n,L,visits,solutions,depthMax,hallCuts,scalarCuts,deathCuts,tripleCuts,riskAdds,prefixes,accepted,stop,seconds:(Date.now()-begin)/1000,sol}}


let expected=JSON.parse((await import("node:fs")).readFileSync(process.argv[2]||"controls.json","utf8"));
let checked=0;
for(let a of expected.out){let mask=a.mask,r=quota(...a.params,{hall:!!(mask&1),death:!!(mask&2),triple:!!(mask&4),limit:3000000});
 for(let k of ["visits","solutions","depthMax","hallCuts","scalarCuts","deathCuts","tripleCuts","prefixes","accepted","stop"])if(r[k]!==a[k])throw Error("control "+k);checked++}
for(let a of expected.shards){let r=quota(8,3,2,13,{hall:true,death:true,triple:true,splitDepth:8,shards:4,shard:a.shard});for(let k of ["visits","solutions","prefixes","accepted","stop"])if(r[k]!==a[k])throw Error("shard "+k);checked++}
console.log(JSON.stringify({checked,shards:expected.shards.map(x=>x.solutions)}));