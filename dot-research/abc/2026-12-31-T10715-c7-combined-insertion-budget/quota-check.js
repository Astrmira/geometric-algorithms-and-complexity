function solve(n,base,extra,minJoint,mask,useMemo,cap=0){
const L=base*n+2+extra,total=new Int16Array(n),left=new Int16Array(n),recent=new Int16Array(n).fill(-1),waive=new Uint8Array(n),lastIntro=new Int16Array(n).fill(-1),w=new Int16Array(L),lam=[0,1,4,8,12,17,22,27,32,37,42,47,53,58,64,69,75,81,86,92,98,104,109,115,121,127,133,139,144,150,156,163];
let badUsed=0,badCuts=0,comboCuts=0;
let gp=new Uint8Array(n),e1=new Int16Array(n).fill(-1),e2=new Int16Array(n).fill(-1),mark=null,checks=0,early=0,closeCuts=0;
let memo=new Map(),visits=0,hits=0,cut=0,depthMax=0,stopped=false,term=0;
function incoming(x){if(x===0)return true;for(let y=0;y<x;y++)if(lastIntro[y]>=x)return true;return false;}
function defect(x,depth,cutHere){let a=!incoming(x),b=depth+1<L&&!left.some((v,y)=>y>x&&v);if(!a&&!b)return 0;if(badUsed||(a&&b&&!left.some((v,y)=>y<x&&v)))return -1;if((mask&131072)&&(mark||cutHere)){comboCuts++;return -1;}return 1;}
function forceFinal(used){return (mask&65536)&&((badUsed&&(used<n||left[n-1]))||((mask&131072)&&mark));}

function raw2(x,depth){
 let l=recent[x]+1,r=depth-1;if(l>r)return [0,-1,-1];let c=[],top=-1;
 for(let k=l;k<=r;k++){top=Math.max(top,recent[w[k]]);if(top===k&&k<r)c.push(k);}
 return [Math.min(3,c.length+1),c[0]??r,c.length?c[1]??r:-1];
}
function can(x,l,t){if((mask&131072)&&badUsed)return false;return !mark||(x>mark.lx&&l>mark.ll&&t>mark.lt&&l<=mark.ft&&t<mark.fr);}
function earlyOK(depth,used){if((mask&131072)&&badUsed&&mark){comboCuts++;return false;}
 let A=[];for(let x=0;x<used;x++)if(left[x])A.push(x);let ft=-1,pl=-1,pt=-1,ok=true;
 for(let x of A){let [g,a,b]=raw2(x,depth);if(mask&16384){checks++;if(gp[x]!==g||e1[x]!==a||e2[x]!==b)throw Error('state');}
  if(g<2||A.some(z=>recent[z]>recent[x]&&recent[z]<=a))continue;
  if(g>=3&&!A.some(z=>recent[z]>a&&recent[z]<=b))ok=false;
  if(!can(x,recent[x],a))ok=false;
  if(ft<0)ft=a;else if(!(recent[x]>pl&&a>pt&&recent[x]<=ft))ok=false;pl=recent[x];pt=a;
 }
 if(!ok)early++;return ok;
}
function advance2(used,first,y,old,depth){
 for(let x=0;x<used;x++)if(x!==y&&left[x]){
  if(gp[x]===0||old>recent[x]&&old<=e1[x]){gp[x]=1;e1[x]=depth;e2[x]=-1;}
  else if(gp[x]===1||gp[x]>=2&&old>e1[x]&&old<=e2[x]){gp[x]=2;e2[x]=depth;}
  else if(gp[x]===2)gp[x]=3;
 }gp[y]=0;e1[y]=e2[y]=-1;
}
function addMark(x,l,t,r){if(!mark)mark={lx:x,ll:l,lt:t,ft:t,fr:r};else mark={...mark,lx:x,ll:l,lt:t};}

function key(depth,used,prev,forced,e,final){let A=[];for(let i=0;i<used;i++)if(left[i])A.push(i);let rank=new Int16Array(n).fill(-1);A.forEach((x,i)=>rank[x]=i);let enc=x=>x<0?0:rank[x]>=0?rank[x]+1:255;
 let K=[depth,used,e,enc(prev),enc(forced),enc(final),A.length];
 for(let x of A){let rec=0,co=0;for(let y of A){if(recent[y]<recent[x])rec++;if(y<=lastIntro[x])co++}K.push(left[x],total[x],waive[x],rec,co);if(mask&16384)K.push(gp[x],e1[x]+1,e2[x]+1,recent[x]+1);if(mask&65536)K.push(incoming(x)?1:0)}
 if(mask&16384){if(!mark)K.push(0,0,0,0,0);else K.push(mark.ft+1,mark.fr+1,mark.ll+1,mark.lt+1,A.filter(x=>x<=mark.lx).length);}
 if(mask&65536)K.push(badUsed,left[n-1]>0?1:0);
 let dead=new Map();for(let i=Math.max(0,depth-4);i<depth;i++){let x=w[i];if(rank[x]>=0)K.push(rank[x]+1,waive[x]===0?1:0);else{if(!dead.has(x))dead.set(x,41+dead.size);K.push(dead.get(x),waive[x]===0?1:0)}}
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
 if(forceFinal(used)&&final>=0&&final!==n-1)return 0n;
 if((mask&24576)&&!earlyOK(depth,used))return 0n;
 let K;if(useMemo){K=key(depth,used,prev,forced,e,final);if(memo.has(K)){hits++;return memo.get(K)}}
 if(!cuts(depth,used,prev,e,final)){cut++;if(useMemo)memo.set(K,0n);return 0n}
 let latest=-1,count=used+(used<n?1:0),sum=0n;
 for(let x=0;x<count&&!stopped;x++){let first=x===used;if(!first&&!left[x])continue;let allowed=first||latest<recent[x];latest=Math.max(latest,recent[x]);if(!allowed||prev===x||forced>=0&&x!==forced)continue;
 if(!first&&(mask&24576)){let [g,a]=mask&16384?[gp[x],e1[x]]:raw2(x,depth);if(g>=3||(g===2&&!can(x,recent[x],a))){closeCuts++;continue;}}
 if(!first)sum+=take(x,first,depth,used,prev,e,final);
 else for(let a=0;a<=e&&!stopped;a++){if(x+1===n&&a!==e)continue;let s=a===0?0:a===1?1:3,t=a===1?2:s;for(let wv=s;wv<=t&&!stopped;wv++){waive[x]=wv;total[x]=left[x]=base+(x===0?1:0)+a;sum+=take(x,first,depth,used,prev,e-a,final);total[x]=left[x]=waive[x]=0}}
 }
 if(useMemo&&!stopped)memo.set(K,sum);
 return sum
}
function take(x,first,depth,used,prev,e,final){
 let old=recent[x],oi=lastIntro[x],state=(mask&24576)&&!first?(mask&16384?[gp[x],e1[x]]:raw2(x,depth)):null;left[x]--;recent[x]=depth;lastIntro[x]=used-(first?0:1);w[depth]=x;let birth=first&&depth>0&&!(waive[x]&1),guard=-1,sum=0n;
 if(minJoint>2*(base+2)-2&&depth>=3&&w[depth-1]===w[depth-3]&&w[depth-2]===x&&!waive[x]&&!waive[w[depth-1]]){if(depth<4||depth+1===L||!left[w[depth-4]]){left[x]++;recent[x]=old;lastIntro[x]=oi;return 0n}guard=w[depth-4]}
 let ending=left[x]===0,def=(mask&65536)&&ending?defect(x,depth,state&&state[0]===2):0;if(def<0)badCuts++;
 function call(dd,...a){let b0=badUsed;badUsed+=dd;if(!(mask&24576)){let ret=visit(...a);badUsed=b0;return ret;}let om=mark,og=gp.slice(),o1=e1.slice(),o2=e2.slice();if(state&&state[0]===2)addMark(x,old,state[1],depth);if(mask&16384)advance2(used,first,x,old,depth);let ret=visit(...a);mark=om;gp.set(og);e1.set(o1);e2.set(o2);badUsed=b0;return ret;}
 if(def>=0&&(ending&&final===x)===(depth+1===L)){
  if(!ending||final===x||depth+1!==L){let flank=birth||ending&&depth+1<L&&!(waive[x]&2);
  if((!flank||(prev>=0&&left[prev]))&&(!flank||guard<0||guard===prev))sum+=call(def,depth+1,used+(first?1:0),x,flank?prev:guard,e,final)}
 }
 if(ending&&final<0&&depth+1<L&&!stopped&&(!forceFinal(used+(first?1:0))||x===n-1)){left[x]++;total[x]++;if((!birth||(prev>=0&&left[prev]))&&(!birth||guard<0||guard===prev))sum+=call(0,depth+1,used+(first?1:0),x,birth?prev:guard,e,x);left[x]--;total[x]--}
 left[x]++;recent[x]=old;lastIntro[x]=oi;return sum
}
let count=visit(0,0,-1,-1,extra,-1);return {n,base,extra,minJoint,mask,useMemo,complete:!stopped,count:String(count),visits,hits,memo:memo.size,cut,depthMax,term,checks,early,closeCuts,badCuts,comboCuts};
}


const cases=[[4,2,1,7,3],[5,2,4,8,3],[6,3,1,9,11],[7,3,3,9,11]];let out=[];for(let a of cases){let b=solve(...a,false),c=solve(...a.slice(0,4),a[4]|16384|65536,false),d=solve(...a.slice(0,4),a[4]|16384|65536|131072,false),m=solve(...a.slice(0,4),a[4]|16384|65536|131072,true);if(b.count!==c.count||b.count!==d.count||b.count!==m.count)throw Error("count mismatch");out.push({b,c,d,m})}console.log(JSON.stringify(out,null,2));