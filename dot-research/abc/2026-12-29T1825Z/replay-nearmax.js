
function lazy(n,base,extra,stopAfter=1000000, minJoint=0){
 const L=base*n+2+extra; let visits=0,depthMax=0,solutions=0,firstWord=null;const allWords=new Set();
 const total=new Int16Array(n),left=new Int16Array(n),recent=new Int16Array(n),waive=new Int8Array(n),w=new Int8Array(L);recent.fill(-1);
 function visit(depth,used,prev,forced,remExtra,final){
  ++visits;if(depth>depthMax)depthMax=depth;
  if(depth===L){if(used!==n||remExtra||final!==prev)throw new Error("bad end");++solutions;let z=Array.from(w).join(",");if(!firstWord)firstWord=z;allWords.add(z);return;}
  let active=0,past=0,future=0;for(let i=0;i<used;i++)if(left[i]){++active;past+=total[i]-left[i];future+=left[i];}
  if(active&&(future>2*active-1+n-used||past>2*active-1+used-active))return;
  if(used===n && remExtra)return;
  let latest=-1;const count=used+Number(used<n);
  for(let x=0;x<count;x++){
    const first=x===used;if(!first&&!left[x])continue;
    const allowed=first||latest<recent[x];latest=Math.max(latest,recent[x]);
    if(!allowed||prev===x||(forced>=0&&x!==forced))continue;
    if(!first){take(x,first,depth,used,prev,remExtra,final);if(solutions>=stopAfter)return;}
    else{
      for(let e=0;e<=remExtra;e++){
        if(x+1===n&&e!==remExtra)continue;
        const masks=e===0?[0]:e===1?[1,2]:[3];
        for(const wv of masks){waive[x]=wv;total[x]=left[x]=base+Number(x===0)+e;
         take(x,first,depth,used,prev,remExtra-e,final);total[x]=left[x]=waive[x]=0;if(solutions>=stopAfter)return;
        }
      }
    }
  }
 }
 function take(x,first,depth,used,prev,remExtra,final){
   const old=recent[x];--left[x];recent[x]=depth;w[depth]=x;
   const bornFlank=first&&depth>0&&!(waive[x]&1);
   let guard=-1;
   if(minJoint>2*(base+2)-2 && depth>=3 && w[depth-1]===w[depth-3] && w[depth-2]===x && !waive[x] && !waive[w[depth-1]]){
      if(depth<4 || depth+1===L || !left[w[depth-4]]){++left[x];recent[x]=old;return;}
      guard=w[depth-4];
   }
   // Normal branch: no final reservation.
   const ending=left[x]===0;
   if((ending&&final===x)===(depth+1===L)){
     // If final closes it must be at the very end; any final position must close final.
     if(!ending||final===x||depth+1!==L){
       const flank=bornFlank||(ending&&depth+1<L&&!(waive[x]&2));
       if((!flank||(prev>=0&&left[prev]))&&(!flank||guard<0||guard===prev))visit(depth+1,used+Number(first),x,flank?prev:guard,remExtra,final);
     }
   }
   // Reserve one extra final endpoint occurrence now, exactly when regular quota ends.
   if(ending&&final<0&&depth+1<L){
     ++left[x];++total[x];
     if((!bornFlank||(prev>=0&&left[prev]))&&(!bornFlank||guard<0||guard===prev))visit(depth+1,used+Number(first),x,bornFlank?prev:guard,remExtra,x);
     --left[x];--total[x];
   }
   ++left[x];recent[x]=old;
 }
 visit(0,0,-1,-1,extra,-1);
 return {n,L,visits,depthMax,solutions,firstWord,distinctWords:allWords.size,words:Array.from(allWords)};
}

const r=lazy(28,5,3,100000,12);if(r.solutions||r.visits!==484420095||r.depthMax!==78)throw new Error("near-max mismatch");
const W="ABAZACADAEAFAGAHAIAIHGFEDCZBJBKBLBMBMLKZ\\Z[Z[\\KJCNCOCPCPONJDQDRDSDSRQJETEUEUTJFVFVJVTQNKGWGWKWNWQWTRO\\LHXHXLX\\XOXRXTXWVUSP[MIYIYMY[YPYSYUYVYWYXY",a=[...new Set(W)];let pairs=0;
if(W.length!==144||a.length!==28||[...W].some((x,i)=>i&&x===W[i-1]))throw new Error("bad");
for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){const q=[...W].filter(x=>x===a[i]||x===a[j]);if(q.filter((x,k)=>!k||x!==q[k-1]).length>4)throw new Error("bad");pairs++}
console.log(JSON.stringify({near_max:r,word:W,checked_pairs:pairs},null,2));
