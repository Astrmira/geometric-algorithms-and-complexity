function comp(w,l,r){let M=new Map();for(let i=l;i<=r;i++)M.set(w[i],i);let t=[],m=-1;for(let i=l;i<=r;i++){m=Math.max(m,M.get(w[i]));if(m===i&&i<r)t.push(i);}return t;}
function conflict(A,B){if(A.x===B.x)return false;if(A.x>B.x)[A,B]=[B,A];return A.l<B.l&&B.l<=A.t&&A.t<B.t&&B.t<A.r&&A.r<B.r;}
function candidates(w,used){let last=Array(used).fill(-1),V=[];for(let i=0;i<w.length;i++){let x=w[i];if(last[x]>=0)for(let t of comp(w,last[x]+1,i-1))V.push({x,l:last[x],t,r:i});last[x]=i;}return V;}
function state(w,used){
 let last=Array(used).fill(-1),fin=Array(used).fill(-1),s=Array(used).fill(0),e1=Array(used).fill(-1),e2=Array(used).fill(-1);w.forEach((x,i)=>fin[x]=i);
 let active=[],checks=0,closes=0,closedOK=true,earlyOK=true,earlyReason=[0,0,0],mark=null;
 function can(A){return !mark||(A.x>mark.lastX&&A.l>mark.lastL&&A.t>mark.lastT&&A.l<=mark.firstT&&A.t<mark.firstR);}
 for(let i=0;i<w.length;i++){
  let y=w[i];
  if(last[y]>=0){closes++;let C=comp(w,last[y]+1,i-1);if(s[y]!==Math.min(3,C.length+1)||e1[y]!== (C[0]??i-1)||(s[y]>=2&&e2[y]!== (C[1]??i-1)))throw Error('closure');
   if(s[y]>=3)closedOK=false;else if(s[y]===2){let A={x:y,l:last[y],t:e1[y],r:i};if(!can(A))closedOK=false;else if(!mark)mark={lastX:y,lastL:A.l,lastT:A.t,firstT:A.t,firstR:A.r};else {mark.lastX=y;mark.lastL=A.l;mark.lastT=A.t;}}
  }
  for(let x of active)if(x!==y){let v=last[y];if(s[x]===0||v>last[x]&&v<=e1[x]){s[x]=1;e1[x]=i;e2[x]=-1;}
   else if(s[x]===1||s[x]>=2&&v>e1[x]&&v<=e2[x]){s[x]=2;e2[x]=i;}
   else if(s[x]===2)s[x]=3;
  }
  s[y]=0;e1[y]=e2[y]=-1;last[y]=i;active=active.filter(x=>x!==y);if(fin[y]>i)active.push(y);
  let P=[];for(let x of active){let l=last[x]+1,C=comp(w,l,i),S=l>i?0:Math.min(3,C.length+1),a=S?C[0]??i:-1,b=S>=2?C[1]??i:-1;
   if(S!==s[x]||e1[x]!==a||e2[x]!==b)throw Error('state '+JSON.stringify({w,i,x,S,a,b,s,e1,e2}));checks++;
   if(s[x]>=2&&!active.some(z=>last[z]>last[x]&&last[z]<=e1[x])){
    if(s[x]>=3&&!active.some(z=>last[z]>e1[x]&&last[z]<=e2[x])){earlyOK=false;earlyReason[0]++;}
    let A={x,l:last[x],t:e1[x]};if(!can(A)){earlyOK=false;earlyReason[1]++;}P.push(A);
   }
  }
  P.sort((a,b)=>a.x-b.x);for(let j=1;j<P.length;j++)if(!(P[j].l>P[j-1].l&&P[j].t>P[j-1].t&&P[j].l<=P[0].t)){earlyOK=false;earlyReason[2]++;}
 }
 return {checks,closes,closedOK,earlyOK,earlyReason};
}
function run(n,maxLen){let words=0,clique=0,checks=0,closes=0,earlyPruned=0,earlyReasons=[0,0,0],prefixCloses=0;
 let w=[];function rec(used){if(w.length){words++;let V=candidates(w,used),a=V.every((x,i)=>V.slice(0,i).every(y=>conflict(x,y))),b=state(w,used);if(a!==b.closedOK||a&&!b.earlyOK)throw Error('ledger '+JSON.stringify({w,V,a,b}));clique+=a?1:0;checks+=b.checks;closes+=b.closes;earlyPruned+=!b.earlyOK?1:0;for(let i=0;i<3;i++)earlyReasons[i]+=b.earlyReason[i];}
  if(w.length===maxLen)return;for(let x=0;x<Math.min(n,used+1);x++){if(w.at(-1)===x)continue;let ok=true;for(let y=0;y<used;y++)if(y!==x){let z=-1,k=0;for(let a of w)if((a===x||a===y)&&a!==z){k++;z=a;}if(k+(z!==x)>4){ok=false;break;}}if(ok){w.push(x);rec(Math.max(used,x+1));w.pop();}}
 }rec(0);return{n,maxLen,words,clique,checks,closes,earlyPruned,earlyReasons};}
console.log(JSON.stringify([run(4,12),run(5,17),run(6,12)],null,2));