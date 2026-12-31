function solve(n,base,extra,minJoint,mask,useMemo,cap=0){
const L=base*n+2+extra,total=new Int16Array(n),left=new Int16Array(n),recent=new Int16Array(n).fill(-1),waive=new Uint8Array(n),lastIntro=new Int16Array(n).fill(-1),w=new Int16Array(L),lam=[0,1,4,8,12,17,22,27,32,37,42,47,53,58,64,69,75,81,86,92,98,104,109,115,121,127,133,139,144,150,156,163];
let tripleForces=0,tripleCuts=0;
let memo=new Map(),visits=0,hits=0,cut=0,depthMax=0,stopped=false,term=0;
function key(depth,used,prev,forced,e,final){let A=[];for(let i=0;i<used;i++)if(left[i])A.push(i);let rank=new Int16Array(n).fill(-1);A.forEach((x,i)=>rank[x]=i);let enc=x=>x<0?0:rank[x]>=0?rank[x]+1:255;
 let K=[depth,used,e,enc(prev),enc(forced),enc(final),A.length];
 for(let x of A){let rec=0,co=0;for(let y of A){if(recent[y]<recent[x])rec++;if(y<=lastIntro[x])co++}K.push(left[x],total[x],waive[x],rec,co)}
 let dead=new Map();for(let i=Math.max(0,depth-((mask&2048)?7:4));i<depth;i++){let x=w[i];if(rank[x]>=0)K.push(rank[x]+1,waive[x]===0?1:0);else{if(!dead.has(x))dead.set(x,41+dead.size);K.push(dead.get(x),waive[x]===0?1:0)}}
 return String.fromCharCode(...K);
}
function cuts(depth,used,prev,e,final){let active=0,past=0,future=0,bucket=new Int16Array(n);
 for(let i=0;i<used;i++)if(left[i]){active++;past+=total[i]-left[i];future+=left[i];if(mask&1)bucket[lastIntro[i]]++}
 if(active&&(future>2*active-1+n-used||past>2*active-1+used-active))return false;
 if((mask&1)&&active){let demand=0,children=0;for(let i=0;i<used;i++){if(left[i])demand+=left[i]-1;if(demand>children+n-used)return false;children+=bucket[i]}}
 if(mask&8){let u=n-used,ff=base*u+e;if(ff>lam[u]+active)return false;let nr=0,nl=0,fw=0,mr=100000;for(let x=used-1;x>=0;x--)if(left[x]){nr++;fw+=left[x];if(recent[x]>mr)nl++;mr=Math.min(mr,recent[x]);if(ff+fw>lam[nr+u]+active-2*nr-nl+1)return false}}
 if(used===n&&e)return false;
 if(mask&2){if(used<n&&!e&&final>=0)return false;let demand=new Int16Array(n),avail=(base-1)*(n-used)+e+(final<0?1:0),need=0,exempt=final<0?1:0;
 for(let i=0;i<used;i++)if(left[i]&&i!==final&&!(waive[i]&2)){let t=left[i]>=2?used-1:lastIntro[i];demand[t]++}
 for(let i=used-1;i>=0;i--){need+=demand[i];if(need>avail+exempt)return false;if(left[i])avail+=left[i]-1+(i===prev?1:0)}
 }
 return true
}
function visit(depth,used,prev,forced,e,final){
 if(stopped)return 0n;if(cap&&visits>=cap){stopped=true;return 0n}visits++;depthMax=Math.max(depthMax,depth);
 if(depth===L){if(used!==n||e||final!==prev)throw Error("terminal");term++;return 1n}
 let K;if(useMemo){K=key(depth,used,prev,forced,e,final);if(memo.has(K)){hits++;return memo.get(K)}}
 if(!cuts(depth,used,prev,e,final)){cut++;if(useMemo)memo.set(K,0n);return 0n}
 let latest=-1,count=used+(used<n?1:0),sum=0n;
 for(let x=0;x<count&&!stopped;x++){let first=x===used;if(!first&&!left[x])continue;let allowed=first||latest<recent[x];latest=Math.max(latest,recent[x]);if(!allowed||prev===x||forced>=0&&x!==forced)continue;
 if(!first)sum+=take(x,first,depth,used,prev,e,final);
 else for(let a=0;a<=e&&!stopped;a++){if(x+1===n&&a!==e)continue;let s=a===0?0:a===1?1:3,t=a===1?2:s;for(let wv=s;wv<=t&&!stopped;wv++){waive[x]=wv;total[x]=left[x]=base+(x===0?1:0)+a;sum+=take(x,first,depth,used,prev,e-a,final);total[x]=left[x]=waive[x]=0}}
 }
 if(useMemo&&!stopped)memo.set(K,sum);
 return sum
}
function take(x,first,depth,used,prev,e,final){
 let old=recent[x],oi=lastIntro[x];left[x]--;recent[x]=depth;lastIntro[x]=used-(first?0:1);w[depth]=x;let birth=first&&depth>0&&!(waive[x]&1),guard=-1,sum=0n;
 if(minJoint>2*(base+2)-2&&depth>=3&&w[depth-1]===w[depth-3]&&w[depth-2]===x&&!waive[x]&&!waive[w[depth-1]]){if(depth<4||depth+1===L||!left[w[depth-4]]){left[x]++;recent[x]=old;lastIntro[x]=oi;return 0n}guard=w[depth-4]}
 if((mask&2048)&&depth>=6){
  let a=w[depth-6],z=w[depth-5],b=w[depth-3],f=(a!==b&&a!==z&&b!==z&&w[depth-4]===a&&w[depth-2]===a&&w[depth-1]===b&&x===z);
  let zz=w[depth-6],aa=w[depth-5],bb=w[depth-4],g=(aa!==bb&&aa!==zz&&bb!==zz&&w[depth-3]===aa&&w[depth-2]===bb&&w[depth-1]===zz&&x===bb);
  if(g){a=aa;b=bb;z=zz;}
  if((f||g)&&!waive[a]&&!waive[b]&&!waive[z]){
   let q=depth>=7?w[depth-7]:-1;
   if(q<0||q===a||q===b||q===z||depth+1===L||!left[q]||(guard>=0&&guard!==q)){tripleCuts++;left[x]++;recent[x]=old;lastIntro[x]=oi;return 0n;}
   tripleForces++;guard=q;
  }
 }

 let ending=left[x]===0;
 if((ending&&final===x)===(depth+1===L)){
  if(!ending||final===x||depth+1!==L){let flank=birth||ending&&depth+1<L&&!(waive[x]&2);
  if((!flank||(prev>=0&&left[prev]))&&(!flank||guard<0||guard===prev))sum+=visit(depth+1,used+(first?1:0),x,flank?prev:guard,e,final)}
 }
 if(ending&&final<0&&depth+1<L&&!stopped){left[x]++;total[x]++;if((!birth||(prev>=0&&left[prev]))&&(!birth||guard<0||guard===prev))sum+=visit(depth+1,used+(first?1:0),x,birth?prev:guard,e,x);left[x]--;total[x]--}
 left[x]++;recent[x]=old;lastIntro[x]=oi;return sum
}
let count=visit(0,0,-1,-1,extra,-1);return {n,base,extra,minJoint,mask,useMemo,complete:!stopped,count:String(count),visits,hits,memo:memo.size,cut,depthMax,term,tripleForces,tripleCuts};
}

const cases=[[5,3,0,9,3],[6,3,2,10,11],[7,3,4,10,11]];let out=[];for(let a of cases){let n=a[0],B=a[1],L=B*n+2+a[2],U=[0,1,4,8,12,17,22,27];if(L!==U[n]||L-U[n-3]<=3*(B+2)-3)throw Error("scope");let b=solve(...a,false),c=solve(...a.slice(0,4),a[4]|2048,false),m=solve(...a.slice(0,4),a[4]|2048,true);if(b.count!==c.count||b.count!==m.count)throw Error("count mismatch");out.push({b,c,m})}console.log(JSON.stringify(out,null,2));