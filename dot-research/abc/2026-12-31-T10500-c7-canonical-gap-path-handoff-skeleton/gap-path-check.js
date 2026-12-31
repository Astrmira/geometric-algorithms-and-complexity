function run(n,maxLen){
 let nodes=0,words=0,arcsTotal=0,edgesTotal=0,pathTotal=0,handoffs=0,normal=0,short=0,normal3=0,highWords=0,highPaths=0,highShort=0,nonNormalEndpoints=0,wrap=0,unwrapped=0,wrapNodes=0,rankPairs=0,zeroCross=0;
 const w=[];
 function check(used){
  if(!w.length)return;words++;let P=Array.from({length:used},()=>[]);w.forEach((x,i)=>P[x].push(i));
  let first=P.map(a=>a[0]),last=P.map(a=>a.at(-1)),pr=Array(w.length).fill(-1),nx=Array(w.length).fill(-1),arcs=[],start=Array(w.length).fill(-1),end=Array(w.length).fill(-1);
  for(let x=0;x<used;x++)for(let j=0;j+1<P[x].length;j++){let l=P[x][j],r=P[x][j+1],id=arcs.length;nx[l]=r;pr[r]=l;start[l]=end[r]=id;arcs.push({x,l,r,prev:-1,next:-1});}
  arcsTotal+=arcs.length;
  let pairs=new Set(),deg=Array(arcs.length).fill(0);
  for(let i=0;i<arcs.length;i++)for(let j=0;j<arcs.length;j++)if(i!==j){let a=arcs[i],b=arcs[j];if(a.l<b.l&&b.l<a.r&&a.r<b.r){
    if(!(a.x<b.x&&last[a.x]<last[b.x]))throw Error('cross rank');let key=a.x+','+b.x;if(pairs.has(key))throw Error('double pair');pairs.add(key);deg[i]++;deg[j]++;
    if(b.l===a.r-1){if(a.next>=0||b.prev>=0)throw Error('canonical degree');a.next=j;b.prev=i;edgesTotal++;}
   }}
  rankPairs+=pairs.size;zeroCross+=deg.filter(x=>!x).length;
  let firstBad=0,lastBad=0,h=0;
  for(let x=0;x<used;x++){
   let a=first[x],b=last[x];if(a>0&&(a+1>=w.length||w[a-1]!==w[a+1]))firstBad++;if(b+1<w.length&&(b===0||w[b-1]!==w[b+1]))lastBad++;
  }
  for(let i=1;i<w.length;i++)if(i===first[w[i]]&&i-1===last[w[i-1]])h++;
  handoffs+=h;let seen=new Set(),paths=0,badEnds=0,high=P.every(a=>a.length>=3);
  if(high)highWords++;
  for(let i=0;i<arcs.length;i++){
   let a=arcs[i];if((a.prev<0)!==(pr[a.l+1]<0)||(a.next<0)!==(nx[a.r-1]<0))throw Error('boundary bijection');
   if(a.prev>=0)continue;let list=[],j=i;
   while(j>=0){if(seen.has(j))throw Error('repeat');seen.add(j);list.push(j);j=arcs[j].next;}
   paths++;if(high)highPaths++;let f=arcs[list[0]],l=arcs[list.at(-1)],sf=f.r===f.l+2,sl=l.r===l.l+2;badEnds+=!sf?1:0;badEnds+=!sl?1:0;
   for(let k=1;k+1<list.length;k++){let m=arcs[list[k]];if(m.r===m.l+2)throw Error('internal singleton');}
   if(sf&&sl){normal++;if(list.length===3)normal3++;if(high&&(list.length===1||list.length===3))throw Error('high short normal');
    if(list.length===2){short++;if(high)highShort++;let a=f.x,b=l.x;if(f.l+1!==l.l||l.r!==f.r+1||first[b]!==l.l||last[a]!==f.r)throw Error('double');
     if(high&&f.l>0&&l.r+1<w.length&&w[f.l-1]===w[l.r+1]){let z=w[f.l-1],outer=start[f.l-1];if(outer<0||arcs[outer].r!==l.r+1||!(a<z&&z<b)||arcs[outer].prev<0||arcs[outer].next<0||arcs[arcs[outer].prev].x!==a||arcs[arcs[outer].next].x!==b)throw Error('wrap path');wrap++;wrapNodes++;
     }else if(high)unwrapped++;
    }
   }
  }
  if(seen.size!==arcs.length||paths!==used-1-h)throw Error('path count');pathTotal+=paths;
  if(P.every(a=>a.length>=2)){if(badEnds!==firstBad+lastBad-2*h)throw Error('bad endpoint identity');nonNormalEndpoints+=badEnds;}
 }
 function rec(used){nodes++;check(used);if(w.length===maxLen)return;for(let x=0;x<Math.min(n,used+1);x++){if(w.at(-1)===x)continue;let ok=true;for(let y=0;y<used;y++)if(y!==x){let last=-1,r=0;for(let a of w)if((a===x||a===y)&&a!==last){r++;last=a;}if(r+(last!==x)>4){ok=false;break;}}if(ok){w.push(x);rec(Math.max(used,x+1));w.pop();}}}
 rec(0);return {n,maxLen,nodes,words,arcsTotal,edgesTotal,pathTotal,handoffs,normal,short,normal3,highWords,highPaths,highShort,nonNormalEndpoints,wrap,unwrapped,wrapNodes,rankPairs,zeroCross};
}
console.log(JSON.stringify([run(4,12),run(5,17),run(6,14)],null,2));