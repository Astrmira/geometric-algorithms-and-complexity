function run(n,maxLen){let nodes=0,cuts=0,edges=0,twocy=0,strictPaths=0,equalPaths=0,maxBr=0,blocks=0,marked=0,crowded=0,pureSat=0,cross=0;
 const w=[];
 function check(c){
  let pre=new Set(w.slice(0,c)),s=w.slice(c),seam=s.includes(w[c-1]);if(seam)s.unshift(w[c-1]);
  let O=new Set(s.filter(x=>pre.has(x))),F=new Set(s.filter(x=>!pre.has(x)));if(!O.size||!F.size)return;
  cuts++;let B=[];for(let i=0;i<s.length;i++){let t=pre.has(s[i])?0:1;if(!B.length||B.at(-1).t!==t)B.push({t,a:[],start:i});B.at(-1).a.push(s[i]);}
  blocks+=B.length;let E=[],indeg=new Map(),labelB=new Map(),out=new Map(),last=new Map(),first=new Map();
  for(let j=0;j<B.length;j++)for(let x of B[j].a){if(!first.has(x))first.set(x,j);last.set(x,j);}
  let b=0,crowd=0,q=0,runSS=0;
  for(let i=0;i<B.length;i++){
   let bridge=i>0&&i+1<B.length&&B[i-1].a.at(-1)===B[i+1].a[0];
   let S=new Set(B[i].a);if(!bridge){runSS=0;continue;}
   b++;if(S.size>1){crowd++;runSS=0;}else{runSS++;if(runSS>2)throw Error('singleton runs');}
   let parent=B[i-1].a.at(-1);
   for(let child of S){
    if(indeg.has(child))throw Error('indegree');indeg.set(child,parent);labelB.set(child,i);E.push([parent,child]);if(!out.has(parent))out.set(parent,[]);out.get(parent).push(child);
    if(B[i].t===1){if(first.get(child)!==i)throw Error('fresh-first');for(let j=i+1;j<last.get(parent);j++)if(B[j].a.includes(child))throw Error('fresh internal revisit');}else if(last.get(child)!==i)throw Error('old-last');
   }
  }
  marked+=b;crowded+=crowd;edges+=E.length;maxBr=Math.max(maxBr,b);
  if(3*(b-crowd)>2*(B.length-1))throw Error('singleton count');
  if(4*b>2*(s.length-1)+O.size+F.size)throw Error('total count');
  if(b===O.size+F.size)pureSat++;
  for(let [x,a] of E)if(O.has(x)){
   for(let y of out.get(a)||[]){let d=last.get(y)-last.get(x);if(d<0)throw Error('path order');if(d>0)strictPaths++;else{equalPaths++;if(labelB.get(y)!==labelB.get(a)+1)throw Error('equal block');if(B[labelB.get(y)].a[0]!==x)throw Error('equal root');}}
  }
  for(let a of indeg.keys()){let P=[a],x=indeg.get(a);while(x!==undefined&&!P.includes(x)){P.push(x);x=indeg.get(x);}
   if(x!==undefined){let k=P.length-P.indexOf(x);if(k!==2)throw Error('cycle '+k);if(x===a)twocy++;}
  }
 }
 function rec(used){nodes++;if(w.length>=2)for(let c=1;c<w.length;c++)check(c);if(w.length===maxLen)return;
  for(let x=0;x<Math.min(n,used+1);x++){if(w.at(-1)===x)continue;let ok=true;for(let y=0;y<used;y++)if(y!==x){let last=-1,r=0;for(let a of w)if((a===x||a===y)&&a!==last){r++;last=a;}if(r+(last!==x)>4){ok=false;break;}}
   if(!ok)continue;w.push(x);rec(Math.max(used,x+1));w.pop();
  }
 }
 rec(0);return{n,maxLen,nodes,cuts,blocks,marked,crowded,edges,twocy:twocy/2,strictPaths,equalPaths,maxBr,pureSat};
}
console.log(JSON.stringify([run(4,12),run(5,17),run(6,15)],null,2));