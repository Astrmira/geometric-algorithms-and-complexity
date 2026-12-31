function comp(w,l,r){let last=new Map();for(let i=l;i<=r;i++)last.set(w[i],i);let cuts=[],e=-1;for(let i=l;i<=r;i++){e=Math.max(e,last.get(w[i]));if(e===i&&i<r)cuts.push(i);}return cuts;}
function state(w,used){let fin=Array(used).fill(-1),recent=Array(used).fill(-1),status=Array(used).fill(0),cut=Array(used).fill(0),checks=0,dead=0,updates=0,closes=0,empty=0,single=0,multi=0;w.forEach((x,i)=>fin[x]=i);
 let active=[];for(let i=0;i<w.length;i++){
  let y=w[i],old=active.slice().sort((a,b)=>recent[a]-recent[b]),rank=Array(used).fill(-1);old.forEach((x,j)=>rank[x]=j);
  let first=recent[y]<0;if(!first){let C=comp(w,recent[y]+1,i-1);if(status[y]!==(!C.length?1:2))throw Error('close');closes++;}
  let rnew=old.length+(first&&fin[y]>i?1:0)-(!first&&fin[y]===i?1:0);
  for(let x of old)if(x!==y){if(status[x]===0||(!first&&rank[y]>rank[x]&&rank[y]<cut[x])){status[x]=1;cut[x]=rnew;}else{status[x]=2;if(!first&&rank[y]<cut[x])cut[x]--;}updates++;}
  status[y]=cut[y]=0;recent[y]=i;active=active.filter(x=>x!==y);if(fin[y]>i)active.push(y);
  let A=active.slice().sort((a,b)=>recent[a]-recent[b]);if(A.length!==rnew)throw Error('rnew');
  for(let k=0;k<A.length;k++){let x=A[k],l=recent[x]+1,r=i,S=0,cc=0;if(l<=r){let C=comp(w,l,r),e=C[0]??r;S=C.length?2:1;cc=A.filter(z=>recent[z]<=e).length;}
   if(status[x]!==S||cut[x]!==cc)throw Error('cut '+JSON.stringify({w,i,x,S,cc,status,cut,recent,A}));checks++;
   if(S===0)empty++;else if(S===1)single++;else multi++;
   if(S===2&&cc===k+1){let next=w.indexOf(x,i+1);if(next<0||!comp(w,l,next-1).length)throw Error('dead');dead++;}
  }
 }
 return {checks,dead,updates,closes,empty,single,multi};
}
function run(n,maxLen){let w=[],out={n,maxLen,words:0,checks:0,dead:0,updates:0,closes:0,empty:0,single:0,multi:0};function rec(used){if(w.length){out.words++;let a=state(w,used);for(let k of Object.keys(a))out[k]+=a[k];}if(w.length===maxLen)return;for(let x=0;x<Math.min(n,used+1);x++){if(w.at(-1)===x)continue;let ok=true;for(let y=0;y<used;y++)if(y!==x){let z=-1,k=0;for(let a of w)if((a===x||a===y)&&a!==z){k++;z=a;}if(k+(z!==x)>4){ok=false;break;}}if(ok){w.push(x);rec(Math.max(used,x+1));w.pop();}}}rec(0);return out;}
console.log(JSON.stringify([run(4,12),run(5,17),run(6,13)],null,2));