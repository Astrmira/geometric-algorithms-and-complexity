// Two exhaustive and independently formulated enumerators, no dependencies.
function canonical(n){
 let counts=[],longest=[],mx=0,calls=0;
 const run=Array.from({length:n},()=>Array(n).fill(0)),last=Array.from({length:n},()=>Array(n).fill(-1)),W=[];
 function go(k){calls++;if(k===n){let L=W.length;counts[L]=(counts[L]||0)+1;if(L>mx){mx=L;longest=[]}if(L===mx)longest.push(W.join(""))}
 for(let x=0;x<Math.min(n,k+1);x++){
  if(x===W.at(-1))continue;let log=[],good=true;
  for(let y=0;y<n;y++)if(y!==x){let a=Math.min(x,y),b=Math.max(x,y);if(last[a][b]!==x){log.push([a,b,last[a][b]]);last[a][b]=x;run[a][b]++;if(run[a][b]>4)good=false}}
  if(good){W.push(x);go(Math.max(k,x+1));W.pop()}
  for(let [a,b,v] of log){run[a][b]--;last[a][b]=v}
 }
 }go(0);return{counts,longest:longest.sort(),mx,calls};
}
// Independent breadth-first DP tracks greedily matched prefixes of each forbidden ordered 5-subsequence.
// A state records no actual prior word string. The transition is accepted against automata, not run counters.
function automata(n){
 let init=Array(n*n).fill(0);let key=(k,l,s)=>[k,l,...s].join(",");
 let curr=new Map([[key(0,-1,init),{k:0,l:-1,s:init,num:1}]]),counts=[],states=0;
 for(let L=0;curr.size;L++){
  let next=new Map;
  for(let {k,l,s,num} of curr.values()){
   states++;if(k===n)counts[L]=(counts[L]||0)+num;
   for(let x=0;x<Math.min(n,k+1);x++)if(x!==l){
    let t=s.slice(),good=true;
    for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(a!==b){let h=a*n+b,need=(s[h]%2===0?a:b);
     if(x===need){t[h]++;if(t[h]>=5)good=false}}
    if(!good)continue;let k1=Math.max(k,x+1),ky=key(k1,x,t);
    let old=next.get(ky);if(old)old.num+=num;else next.set(ky,{k:k1,l:x,s:t,num});
   }
  }curr=next;
 }return{counts,states};
}
for(let n=1;n<=5;n++){let a=canonical(n),b=automata(n);
 if(a.counts.join(",")!==b.counts.join(","))throw Error("independent counts disagree");
 let total=a.counts.reduce((x,y)=>x+y,0);if(n===5&&(total!==17421||a.longest.join(",")!=="01020303214142434"))throw Error("fifth maximum");
 console.log(JSON.stringify({effective_labels:n,all_canonical_words:total,abstract_max:a.mx,number_of_maxima:a.longest.length,
 maxima:a.longest,counts_by_length:Object.fromEntries(a.counts.flatMap((v,i)=>v?[[i,v]]:[])),dfs_nodes:a.calls,independent_automaton_states:b.states}));}
