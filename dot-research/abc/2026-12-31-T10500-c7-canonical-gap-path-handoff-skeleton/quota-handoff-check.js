function capacityHall(c,B,D){
 let b=0,S=0;for(let x=0;x<c.length;x++){b+=B[x];if(b>S)return false;S+=c[x];}
 let d=0,T=0;for(let x=c.length-1;x>=0;x--){d+=D[x];if(d>T)return false;T+=c[x];}
 return b+d<=S;
}
function exactMatch(c,B,D){
 let slot=[];c.forEach((k,x)=>{for(let j=0;j<k;j++)slot.push(x);});
 let list=[];B.forEach((k,x)=>{for(let j=0;j<k;j++)list.push([0,x]);});D.forEach((k,x)=>{for(let j=0;j<k;j++)list.push([1,x]);});
 let owner=Array(slot.length).fill(-1);
 function aug(i,seen){let [side,x]=list[i];for(let j=0;j<slot.length;j++)if(!seen[j]&&(side?slot[j]>x:slot[j]<x)){seen[j]=true;if(owner[j]<0||aug(owner[j],seen)){owner[j]=i;return true;}}return false;}
 return list.every((_,i)=>aug(i,Array(slot.length).fill(false)));
}
function options(e){return e===0?[0]:e===1?[1,2]:[3];}
function futureFlankDP(st){
 let {n,base,used,remExtra:E,left,waive,lastIntro,prev,final}=st,u=n-used;
 let candidates=[];if(final>=0)candidates.push(final);else{for(let x=0;x<used;x++)if(left[x])candidates.push(x);if(u)candidates.push(-2);}
 for(let f of candidates){
  let F=f===-2?1:0,CO=0,oldC=Array(used).fill(0),oldD=Array(used).fill(0),Od=0,CF=(base-1)*u+E+F+(!used&&u?1:0);
  for(let x=0;x<used;x++)if(left[x]){
   oldC[x]=left[x]-1+(x===prev?1:0)+(final<0&&f===x?1:0);CO+=oldC[x];
   if(x!==f&&!(waive[x]&2)){let t=left[x]>=2?used-1:lastIntro[x];if(t<0||t>=used)throw Error('old cutoff');oldD[t]++;Od++;}
  }
  for(let DT=Math.max(0,u-E-F);DT<=u;DT++){
   let need=DT,avail=CF,ok=true;for(let x=used-1;x>=0;x--){need+=oldD[x];if(need>avail){ok=false;break;}avail+=oldC[x];}if(!ok)continue;
   let states=new Map();states.set('0,0,0,0',[0,0,0,0]);
   for(let j=0;j<u;j++){
    let next=new Map();for(let [eu,bp,dp,fp] of states.values()){
     let cpre=(base-1)*j+eu+fp+(!used&&j?1:0);
     for(let e=0;e<=E-eu;e++){if(j+1===u&&eu+e!==E)continue;for(let wv of options(e))for(let ff=0;ff<=(F&&!fp?1:0);ff++){
      if(j+1===u&&F&&!fp&&!ff)continue;
      let birth=(used+j>0&&!(wv&1))?1:0,death=(!ff&&!(wv&2))?1:0,c=base-1+e+ff+(!used&&!j?1:0);
      if(bp+birth>CO+cpre||DT-dp>CF-cpre-c||dp+death>DT)continue;
      let K=[eu+e,bp+birth,dp+death,fp+ff];next.set(K.join(','),K);
     }}
    }states=next;if(!states.size)break;
   }
   for(let [eu,bp,dp,fp] of states.values())if(eu===E&&dp===DT&&fp===F&&bp+DT+Od<=CO+CF)return true;
  }
 }
 return false;
}
function bruteAllocation(st){
 let {n,base,used,remExtra:E,left,waive,lastIntro,prev,final}=st,u=n-used;
 let candidates=[];if(final>=0)candidates.push(final);else{for(let x=0;x<used;x++)if(left[x])candidates.push(x);for(let x=used;x<n;x++)candidates.push(x);}
 for(let f of candidates){
  let C=Array(n).fill(0),B=Array(n).fill(0),D=Array(n).fill(0);
  for(let x=0;x<used;x++)if(left[x]){
   C[x]=left[x]-1+(x===prev?1:0)+(final<0&&f===x?1:0);
   if(x!==f&&!(waive[x]&2))D[left[x]>=2?used-1:lastIntro[x]]++;
  }
  function alloc(x,eleft){
   if(x===n)return eleft===0&&exactMatch(C,B,D);
   for(let e=0;e<=eleft;e++)if(x+1<n||e===eleft)for(let wv of options(e)){
    C[x]=base-1+e+(x===0?1:0)+(final<0&&f===x?1:0);B[x]=(x>0&&!(wv&1))?1:0;D[x]=(f!==x&&!(wv&2))?1:0;
    if(alloc(x+1,eleft-e))return true;
   }
   return false;
  }
  if(alloc(used,E))return true;
 }
 return false;
}
function oldDeath(st){let {n,base,used,remExtra:e,left,waive,lastIntro,prev,final}=st;
 if(used<n&&!e&&final>=0)return false;
 let demand=Array(used).fill(0),avail=(base-1)*(n-used)+e+(final<0?1:0),need=0,exempt=final<0?1:0;
 for(let i=0;i<used;i++)if(left[i]&&i!==final&&!(waive[i]&2))demand[left[i]>=2?used-1:lastIntro[i]]++;
 for(let i=used-1;i>=0;i--){need+=demand[i];if(need>avail+exempt)return false;if(left[i])avail+=left[i]-1+(i===prev?1:0);}
 return true;
}
function unitControls(){let seed=1013;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}let H=0,Hyes=0,J=0,Jyes=0,oldOnly=0;
 for(let z=0;z<30000;z++){let n=1+rand(7),c=[],B=[],D=[];for(let x=0;x<n;x++){c.push(rand(4));B.push(rand(3));D.push(rand(3));}let a=capacityHall(c,B,D),b=exactMatch(c,B,D);if(a!==b)throw Error('Hall');H++;Hyes+=a?1:0;}
 for(let z=0;z<12000;z++){let n=2+rand(7),used=rand(n+1),base=2+rand(3),E=rand(4),left=[],waive=[],lastIntro=[],active=[];
  for(let x=0;x<used;x++){left.push(rand(4));waive.push(rand(4));lastIntro.push(x+rand(used-x));if(left[x])active.push(x);}
  if(used===n&&E)E=0;let prev=active.length&&rand(2)?active[rand(active.length)]:-1,final=active.length&&rand(2)?active[rand(active.length)]:-1;
  let st={n,base,used,remExtra:E,left,waive,lastIntro,prev,final},a=futureFlankDP(st),b=bruteAllocation(st);
  if(a!==b||b!==closedFutureFlank(st)||b!==linearFutureFlank(st))throw Error('alloc '+JSON.stringify({st,a,b}));J++;Jyes+=a?1:0;oldOnly+=oldDeath(st)&&!a?1:0;
 }
 return{H,Hyes,J,Jyes,oldOnly};
}
function closedFutureFlank(st){
 let {n,base,used,remExtra:E,left,waive,lastIntro,prev,final}=st,u=n-used;
 let candidates=[];if(final>=0)candidates.push(final);else{for(let x=0;x<used;x++)if(left[x])candidates.push(x);if(u)candidates.push(-2);}
 for(let f of candidates){
  let F=f===-2?1:0,CO=0,oldC=Array(used).fill(0),oldD=Array(used).fill(0),Od=0,CF=(base-1)*u+E+F+(!used&&u?1:0);
  for(let x=0;x<used;x++)if(left[x]){
   oldC[x]=left[x]-1+(x===prev?1:0)+(final<0&&f===x?1:0);CO+=oldC[x];
   if(x!==f&&!(waive[x]&2)){let t=left[x]>=2?used-1:lastIntro[x];oldD[t]++;Od++;}
  }
  if(!u&&E)continue;
  let B0=u-(!used&&u?1:0),D0=u-F,rb=(u&&used&&!CO)?1:0,rd=(u&&!F)?1:0;
  if(E<rb+rd)continue;
  let wd=Math.min(D0,E-rb),wb=Math.min(B0,E-wd),DT=D0-wd,BT=B0-wb;
  if(DT+BT+Od>CO+CF)continue;
  let need=DT,avail=CF,ok=true;for(let x=used-1;x>=0;x--){need+=oldD[x];if(need>avail){ok=false;break;}avail+=oldC[x];}if(ok)return true;
 }
 return false;
}
function linearFutureFlank(st){
 let {n,base,used,remExtra:E,left,waive,lastIntro,prev,final}=st,u=n-used,CO=0,Od=0,C=Array(used).fill(0),D=Array(used).fill(0),active=0;
 for(let x=0;x<used;x++)if(left[x]){active++;C[x]=left[x]-1+(x===prev?1:0);CO+=C[x];if(x!==final&&!(waive[x]&2)){let t=left[x]>=2?used-1:lastIntro[x];D[t]++;Od++;}}
 function params(F,oldExtra){
  if(!u&&E)return null;
  let oc=CO+oldExtra,cf=(base-1)*u+E+F+(!used&&u?1:0),B0=u-(!used&&u?1:0),D0=u-F,rb=(u&&used&&!oc)?1:0,rd=(u&&!F)?1:0;
  if(E<rb+rd)return null;
  let wd=Math.min(D0,E-rb),wb=Math.min(B0,E-wd);return {oc,cf,dt:D0-wd,bt:B0-wb};
 }
 function fixed(F){
  let P=params(F,0);if(!P||P.dt+P.bt+Od>P.oc+P.cf)return false;
  let need=P.dt,avail=P.cf;for(let x=used-1;x>=0;x--){need+=D[x];if(need>avail)return false;avail+=C[x];}return true;
 }
 if(final>=0)return fixed(0);
 if(u&&fixed(1))return true;
 if(!active)return false;
 let P=params(0,1);if(!P)return false;
 let need=P.dt,avail=P.cf,t1=-1,t2=-1;
 for(let x=used-1;x>=0;x--){need+=D[x];let g=need-avail;if(g>=3)return false;if(g>=2)t2=Math.max(t2,x);if(g>=1)t1=Math.max(t1,x);avail+=C[x];}
 for(let f=0;f<used;f++)if(left[f]){
  let ex=!(waive[f]&2)?1:0;
  if(P.dt+P.bt+Od-ex>P.oc+P.cf)continue;
  if(ex){let t=left[f]>=2?used-1:lastIntro[f];if(t>=t1&&f>t2)return true;}
  else if(t2<0&&f>t1)return true;
 }
 return false;
}
function solve(n,base,extra,minJoint,mask,useMemo,cap=0){
const L=base*n+2+extra,total=new Int16Array(n),left=new Int16Array(n),recent=new Int16Array(n).fill(-1),waive=new Uint8Array(n),lastIntro=new Int16Array(n).fill(-1),w=new Int16Array(L),lam=[0,1,4,8,12,17,22,27,32,37,42,47,53,58,64,69,75,81,86,92,98,104,109,115,121,127,133,139,144,150,156,163];
let memo=new Map(),visits=0,hits=0,cut=0,depthMax=0,stopped=false,term=0;
function key(depth,used,prev,forced,e,final){let A=[];for(let i=0;i<used;i++)if(left[i])A.push(i);let rank=new Int16Array(n).fill(-1);A.forEach((x,i)=>rank[x]=i);let enc=x=>x<0?0:rank[x]>=0?rank[x]+1:255;
 let K=[depth,used,e,enc(prev),enc(forced),enc(final),A.length];
 for(let x of A){let rec=0,co=0;for(let y of A){if(recent[y]<recent[x])rec++;if(y<=lastIntro[x])co++}K.push(left[x],total[x],waive[x],rec,co)}
 let dead=new Map();for(let i=Math.max(0,depth-4);i<depth;i++){let x=w[i];if(rank[x]>=0)K.push(rank[x]+1,waive[x]===0?1:0);else{if(!dead.has(x))dead.set(x,41+dead.size);K.push(dead.get(x),waive[x]===0?1:0)}}
 return String.fromCharCode(...K);
}
function cuts(depth,used,prev,e,final){let active=0,past=0,future=0,bucket=new Int16Array(n);
 for(let i=0;i<used;i++)if(left[i]){active++;past+=total[i]-left[i];future+=left[i];if(mask&257)bucket[lastIntro[i]]++}
 if(active&&(future>2*active-1+n-used||past>2*active-1+used-active))return false;
 if((mask&257)&&active){let demand=0,children=0;for(let i=0;i<used;i++){if(left[i])demand+=left[i]-1+((mask&256)&&i===prev?1:0);if(demand>children+n-used)return false;children+=bucket[i]}}
 if(mask&8){let u=n-used,ff=base*u+e;if(ff>lam[u]+active)return false;let nr=0,nl=0,fw=0,mr=100000;for(let x=used-1;x>=0;x--)if(left[x]){nr++;fw+=left[x];if(recent[x]>mr)nl++;mr=Math.min(mr,recent[x]);if(ff+fw>lam[nr+u]+active-2*nr-nl+1)return false}}
 if(used===n&&e)return false;
 if(mask&2){if(used<n&&!e&&final>=0)return false;let demand=new Int16Array(n),avail=(base-1)*(n-used)+e+(final<0?1:0),need=0,exempt=final<0?1:0;
 for(let i=0;i<used;i++)if(left[i]&&i!==final&&!(waive[i]&2)){let t=left[i]>=2?used-1:lastIntro[i];demand[t]++}
 for(let i=used-1;i>=0;i--){need+=demand[i];if(need>avail+exempt)return false;if(left[i])avail+=left[i]-1+(i===prev?1:0)}
 }
 if((mask&128)&&!linearFutureFlank({n,base,used,remExtra:e,left,waive,lastIntro,prev,final}))return false;
 if((mask&512)&&!linearCoupledFlank({n,base,used,remExtra:e,left,waive,lastIntro,prev,final}))return false;
 return true
}
function visit(depth,used,prev,forced,e,final){
 if(stopped)return 0n;if(cap&&visits>=cap){stopped=true;return 0n}visits++;depthMax=Math.max(depthMax,depth);
 if(depth===L){if(used!==n||e||final!==prev)throw Error("terminal");term++;return 1n}
 let K;if(useMemo){K=key(depth,used,prev,forced,e,final);if(memo.has(K)){hits++;return memo.get(K)}}
 if(!cuts(depth,used,prev,e,final)){cut++;if(useMemo)memo.set(K,0n);return 0n}
 let latest=-1,count=used+(used<n?1:0),sum=0n;
 for(let x=0;x<count&&!stopped;x++){let first=x===used;if(!first&&!left[x])continue;if((mask&1024)&&first&&prev>=0&&!left[prev])continue;let allowed=first||latest<recent[x];latest=Math.max(latest,recent[x]);if(!allowed||prev===x||forced>=0&&x!==forced)continue;
 if(!first)sum+=take(x,first,depth,used,prev,e,final);
 else for(let a=0;a<=e&&!stopped;a++){if(x+1===n&&a!==e)continue;let s=a===0?0:a===1?1:3,t=a===1?2:s;for(let wv=s;wv<=t&&!stopped;wv++){waive[x]=wv;total[x]=left[x]=base+(x===0?1:0)+a;sum+=take(x,first,depth,used,prev,e-a,final);total[x]=left[x]=waive[x]=0}}
 }
 if(useMemo&&!stopped)memo.set(K,sum);
 return sum
}
function take(x,first,depth,used,prev,e,final){
 let old=recent[x],oi=lastIntro[x];left[x]--;recent[x]=depth;lastIntro[x]=used-(first?0:1);w[depth]=x;let birth=first&&depth>0&&!(waive[x]&1),guard=-1,sum=0n;
 if(minJoint>2*(base+2)-2&&depth>=3&&w[depth-1]===w[depth-3]&&w[depth-2]===x&&!waive[x]&&!waive[w[depth-1]]){if(depth<4||depth+1===L||!left[w[depth-4]]){left[x]++;recent[x]=old;lastIntro[x]=oi;return 0n}guard=w[depth-4]}
 let ending=left[x]===0;
 if((ending&&final===x)===(depth+1===L)){
  if(!ending||final===x||depth+1!==L){let flank=birth||ending&&depth+1<L&&!(waive[x]&2);
  if((!flank||(prev>=0&&left[prev]))&&(!flank||guard<0||guard===prev))sum+=visit(depth+1,used+(first?1:0),x,flank?prev:guard,e,final)}
 }
 if(ending&&final<0&&depth+1<L&&!stopped){left[x]++;total[x]++;if((!birth||(prev>=0&&left[prev]))&&(!birth||guard<0||guard===prev))sum+=visit(depth+1,used+(first?1:0),x,birth?prev:guard,e,x);left[x]--;total[x]--}
 left[x]++;recent[x]=old;lastIntro[x]=oi;return sum
}
let count=visit(0,0,-1,-1,extra,-1);return {n,base,extra,minJoint,mask,useMemo,complete:!stopped,count:String(count),visits,hits,memo:memo.size,cut,depthMax,term};
}


function coupledFlank(st){
 let {n,base,used,remExtra:E,left,waive,lastIntro,prev,final}=st,u=n-used;
 let candidates=[];if(final>=0)candidates.push(final);else{for(let x=0;x<used;x++)if(left[x])candidates.push(x);if(u)candidates.push(-2);}
 for(let f of candidates){
  let F=f===-2?1:0,CO=0,Od=0,d=Array(used).fill(0),Hi=Array(used).fill(0),Lo=Array(used).fill(0),CF=(base-1)*u+E+F+(!used&&u?1:0);
  for(let x=0;x<used;x++)if(left[x]){
   d[x]=left[x]-1+(x===prev?1:0)+(final<0&&f===x?1:0);CO+=d[x];
   let mandatory=x!==f&&!(waive[x]&2);
   if(mandatory)Od++;
   if(x===f)continue;
   let t=lastIntro[x];if(mandatory&&d[x]===0)Hi[t]++;else Lo[t]++;
  }
  if(!u&&E)continue;
  let B0=u-(!used&&u?1:0),D0=u-F,rb=(u&&used&&!CO)?1:0,rd=(u&&!F)?1:0;
  if(E<rb+rd)continue;
  let wd=Math.min(D0,E-rb),wb=Math.min(B0,E-wd),DT=D0-wd,BT=B0-wb;
  let hi=BT,lo=u-BT,M=0,ok=true;
  for(let x=0;x<used;x++){
   let take=Math.min(hi,d[x]);hi-=take;M+=take;let rem=d[x]-take;
   if(rem>lo){ok=false;break;}lo-=rem;
   hi+=Hi[x];lo+=Lo[x];
  }
  if(ok&&Od+BT+DT-M<=CF)return true;
 }
 return false;
}
function bruteCoupled(st){
 let {n,base,used,remExtra:E,left,waive,lastIntro,prev,final}=st;
 let candidates=[];if(final>=0)candidates.push(final);else{for(let x=0;x<used;x++)if(left[x])candidates.push(x);for(let x=used;x<n;x++)candidates.push(x);}
 for(let f of candidates){
  let C=Array(n).fill(0),B=Array(n).fill(0),D=Array(n).fill(0),slots=[],child=[],prio=new Set(),deaths=new Map();
  for(let x=0;x<used;x++)if(left[x]){
   let d=left[x]-1+(x===prev?1:0)+(final<0&&f===x?1:0);for(let i=0;i<d;i++)slots.push(x);
   if(x!==f){child.push(x);if(!(waive[x]&2)){deaths.set(x,left[x]>=2?used-1:lastIntro[x]);D[deaths.get(x)]++;if(!d)prio.add(x);}}
  }
  for(let j=used;j<n;j++)child.push(j);
  if(slots.length>child.length)continue;
  function match(i,live){
   if(i===slots.length)return exactMatch(C,B,D);
   let x=slots[i];for(let k=0;k<live.length;k++){let y=live[k];if(y<used&&lastIntro[y]>=x)continue;
    let oldPr=y<used&&prio.has(y),newPr=y>=used&&B[y]>0;
    if(oldPr)D[deaths.get(y)]--;if(newPr)B[y]--;
    let ok=match(i+1,live.filter((_,j)=>j!==k));
    if(oldPr)D[deaths.get(y)]++;if(newPr)B[y]++;
    if(ok)return true;
   }return false;
  }
  function alloc(x,eleft){
   if(x===n)return eleft===0&&match(0,child);
   for(let e=0;e<=eleft;e++)if(x+1<n||e===eleft)for(let wv of options(e)){
    C[x]=base-1+e+(x===0?1:0)+(final<0&&f===x?1:0);B[x]=(x>0&&!(wv&1))?1:0;D[x]=(f!==x&&!(wv&2))?1:0;
    if(alloc(x+1,eleft-e))return true;
   }
   return false;
  }
  if(alloc(used,E))return true;
 }
 return false;
}
function coupledUnits(){let seed=7119;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}let J=0,Jyes=0,jointOnly=0;
 for(let z=0;z<15000;z++){let n=2+rand(7),used=rand(n+1),base=2+rand(4),E=rand(4),left=[],waive=[],lastIntro=[],active=[];
  for(let x=0;x<used;x++){left.push(rand(4));waive.push(rand(4));lastIntro.push(x+rand(used-x));if(left[x])active.push(x);}
  if(used===n&&E)E=0;let prev=active.length&&rand(2)?active[rand(active.length)]:-1,final=active.length&&rand(2)?active[rand(active.length)]:-1;
  let st={n,base,used,remExtra:E,left,waive,lastIntro,prev,final},a=coupledFlank(st),b=bruteCoupled(st),c=linearFutureFlank(st);
  if(a!==b||a!==linearCoupledFlank(st)||a&&!c)throw Error('coupled '+JSON.stringify({st,a,b,c}));J++;Jyes+=a?1:0;jointOnly+=c&&!a?1:0;
 }
 return{J,Jyes,jointOnly};
}
function linearCoupledFlank(st){
 let {n,base,used,remExtra:E,left,waive,lastIntro,prev,final}=st,u=n-used,CO=0,Od=0,active=0,d=Array(used).fill(0),H=Array(used).fill(0),S=Array(used).fill(0),isHi=Array(used).fill(false),isMand=Array(used).fill(false);
 for(let x=0;x<used;x++)if(left[x]){
  active++;d[x]=left[x]-1+(x===prev?1:0);CO+=d[x];if(x===final)continue;
  isMand[x]=!(waive[x]&2);Od+=isMand[x]?1:0;isHi[x]=isMand[x]&&!d[x];S[lastIntro[x]]++;if(isHi[x])H[lastIntro[x]]++;
 }
 function params(F,ex){
  if(!u&&E)return null;let oc=CO+ex,cf=(base-1)*u+E+F+(!used&&u?1:0);
  let B0=u-(!used&&u?1:0),D0=u-F,rb=(u&&used&&!oc)?1:0,rd=(u&&!F)?1:0;
  if(E<rb+rd)return null;let wd=Math.min(D0,E-rb),wb=Math.min(B0,E-wd);
  return{oc,cf,dt:D0-wd,bt:B0-wb};
 }
 function fixed(F){
  let p=params(F,0);if(!p)return false;let dd=0,ss=u,hh=p.bt,L=0;
  for(let k=0;k<used;k++){dd+=d[k];if(dd>ss)return false;L=Math.max(L,dd-hh);ss+=S[k];hh+=H[k];}
  return Od+p.bt+p.dt-p.oc+L<=p.cf;
 }
 if(final>=0)return fixed(0);
 if(u&&fixed(1))return true;
 if(!active)return false;
 let p=params(0,1);if(!p)return false;
 let A=[p.cf-Od-p.bt-p.dt+p.oc,p.cf-Od-p.bt-p.dt+p.oc+1],dd=0,ss=u,hh=p.bt,k0=-1,k1=-1,top=-1e9,a0=[-1,-1],a1=[-1,-1];
 for(let k=0;k<used;k++){
  dd+=d[k];let X=dd-ss,Y=dd-hh;if(X>0)return false;
  if(X>=0)k0=k;if(X>=-1)k1=k;top=Math.max(top,Y);
  for(let ex=0;ex<2;ex++){if(Y>=A[ex])a0[ex]=k;if(Y>=A[ex]-1)a1[ex]=k;}
  ss+=S[k];hh+=H[k];
 }
 for(let f=0;f<used;f++)if(left[f]){
  let ex=isMand[f]?1:0,t=lastIntro[f];
  if(f<=k0||t<k1||A[ex]<0||top>A[ex]||f<=a0[ex]||(isHi[f]&&t<a1[ex]))continue;
  return true;
 }
 return false;
}

const cases=[[4,2,2,8,3],[5,3,0,9,3],[6,3,2,10,11],[7,3,4,10,11],[4,2,1,7,3],[5,2,4,8,3],[6,3,1,9,11]];let out=[];for(let a of cases){let L=a[0]*a[1]+2+a[2],U=[0,1,4,8,12,17,22,27][a[0]];if(U-L<0||U-L>1)throw Error("bad scope");let b=solve(...a,false),c=solve(...a.slice(0,4),a[4]|1024,false);if(b.count!==c.count)throw Error("count mismatch");out.push({b,c})}console.log(JSON.stringify(out,null,2));