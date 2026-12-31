function replay(){
 const stats={banks:0,bySources:[0,0,0,0],skeletons:0,cutAllocations:0,oracleNodes:0,intervalDPUpdates:0,costComparisons:0,symbolicTies:0,certifiedUnequal:0};
 let seed=1458529;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(n*seed/4294967296)},ck=(b,s)=>{if(!b)throw Error(s)};
 const hull=P=>{P.sort((p,q)=>p[0]-q[0]||p[1]-q[1]);let tr=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);function half(T){let a=[];for(let t of T){while(a.length>1&&tr(a.at(-2),a.at(-1),t)<=0)a.pop();a.push(t)}return a.slice(0,-1)}return half(P).concat(half(P.slice().reverse()))};
 function sqrt(n){let x=n,y=(x+1n)/2n;while(y<x){x=y;y=(x+n/x)/2n}return x}
 function solve(P){let n=P.length;if(n<4||n>8)return;
 let E=[],idx=P.map(()=>[]),D=P.map(p=>P.map(q=>(p[0]-q[0])**2+(p[1]-q[1])**2));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){idx[a][b]=idx[b][a]=E.length;E.push([a,b])}let m=E.length;
 let F=0;for(let t=0;t<n;t++){let d=Math.min(...D[t].filter(x=>x>0));for(let s=0;s<n;s++)if(D[t][s]===d)F|=1<<idx[s][t]}
 const serves=(e,s,t)=>{let [a,b]=E[e],u=a===s?b:b===s?a:-1;return u>=0&&D[u][t]<D[s][t]};
 let S=[],rr=[];for(let s=0;s<n;s++){let rows=[];for(let d=1;d<n;d++){let t=(s+d)%n;if(!E.some((_,e)=>(F&(1<<e))&&serves(e,s,t)))rows.push(t)}if(rows.length){S.push(s);rr.push(rows)}}
 let p=S.length;if(p>3||stats.bySources[p]>=55)return;stats.banks++;stats.bySources[p]++;if(!p)return;
 let sf=[],lo=[],hi=[];for(let [a,b] of E){let d=D[a][b],c=1,f=d;for(let i=2;i*i<=f;i++)while(f%(i*i)===0){f/=i*i;c*=i}
 let sq=BigInt(d)*100000000000000n,z=sqrt(sq);sf.push([f,c]);lo.push(Number(z));hi.push(Number(z+(z*z===sq?0n:1n)))}
 let cache=new Map([[0,[0,0]]]);function interval(mask){if(cache.has(mask))return cache.get(mask);let f=mask&(-mask),e=31-Math.clz32(f),z=interval(mask^f),t=[z[0]+lo[e],z[1]+hi[e]];cache.set(mask,t);return t}
 function cmp(a,b){if(a===b)return 0;if(a===null)return 1;if(b===null)return -1;stats.costComparisons++;let x=interval(a),y=interval(b);if(x[1]<y[0]){stats.certifiedUnequal++;return -1}if(y[1]<x[0]){stats.certifiedUnequal++;return 1}
 let M=new Map();for(let i=0;i<m;i++){let k=((a>>i)&1)-((b>>i)&1);if(k){let [f,c]=sf[i];M.set(f,(M.get(f)||0)+k*c)}}ck([...M.values()].every(x=>!x),'uncertified tiny separation');stats.symbolicTies++;return 0}
 let nodecross=(a,b,u,v)=>{if(a>b)[a,b]=[b,a];if(u>v)[u,v]=[v,u];return a<u&&u<b&&b<v||u<a&&a<v&&v<b};
 let crosses=E.map(([a,b])=>E.reduce((m,[u,v],i)=>m|(nodecross(a,b,u,v)?1<<i:0),0));
 let C=E.map((_,e)=>e).filter(e=>!(F&(1<<e))&&!(crosses[e]&F)&&rr.some((ts,i)=>ts.some(t=>serves(e,S[i],t))));
 let allrows=rr.flatMap((ts,i)=>ts.map(t=>C.reduce((z,e)=>z|(serves(e,S[i],t)?1<<e:0),0)));
 // Oracle recursively chooses an edge of an uncovered individual row; every feasible plane solution is represented.
 let oracle=null,V=new Set;function go(G){if(V.has(G))return;V.add(G);stats.oracleNodes++;if(oracle!==null&&cmp(G,oracle)>=0)return;
 let missing=allrows.filter(m=>!(m&G));if(!missing.length){oracle=G;return}let opts=null;for(let r of missing){let a=C.filter(e=>(r&(1<<e))&&!(crosses[e]&G));if(!a.length)return;if(!opts||a.length<opts.length)opts=a}
 for(let e of opts)go(G|(1<<e))}
 go(0);ck(oracle!==null,'no plane all-row solution');
 let arc=Array.from({length:p},()=>[]),location=[];for(let j=0;j<p;j++){let t=(S[j]+1)%n;while(t!==S[(j+1)%p]){location[t]=[j,arc[j].length];arc[j].push(t);t=(t+1)%n}}
 let sk=[],finder=new Map,emap=[];for(let e of C){let [a,b]=E[e],i=S.indexOf(a),k=S.indexOf(b);if(i<0){[a,b]=[b,a];[i,k]=[k,i]}let central=k>=0,g=central?-1:location[b][0],x=2*i,y=central?2*k:2*g+1,key=[Math.min(x,y),Math.max(x,y)].join(',');
 if(!finder.has(key)){finder.set(key,sk.length);sk.push({x,y,i,k,g,central,edge:e})}emap[e]=[finder.get(key),i,central?-1:location[b][1]]}
 let best=null;function skwalk(at,chosen,center){if(at<sk.length){skwalk(at+1,chosen,center);let a=sk[at];if(chosen.every(j=>!nodecross(sk[j].x,sk[j].y,a.x,a.y)))skwalk(at+1,chosen.concat(at),center|(a.central?1<<a.edge:0));return}stats.skeletons++;
 let sets=new Set(chosen),lims=Array.from({length:p},()=>Array(p)),cuts=0,groups=arc.map((T,g)=>chosen.filter(j=>sk[j].g===g).map(j=>sk[j].i).sort((i,j)=>(g-i+p)%p-(g-j+p)%p));
 for(let a of groups)cuts+=Math.max(0,a.length-1);ck(cuts<=2*p-2,'cut count');
 function gaps(g){if(g===p){stats.cutAllocations++;let mask=center;for(let i=0;i<p;i++){
 let need=rr[i].filter(t=>!C.some(e=>(center&(1<<e))&&serves(e,S[i],t)));
 let dp=Array(need.length+1).fill(null);dp[0]=0;
 for(let k=0;k<need.length;k++)if(dp[k]!==null)for(let e of C){let [j,is,v]=emap[e],o=sk[j];if(o.central||!sets.has(j)||is!==i)continue;let [l,h]=lims[o.g][i];if(v<l||v>h||!serves(e,S[i],need[k]))continue;let u=k+1;while(u<need.length&&serves(e,S[i],need[u]))u++;
 let cand=dp[k]|(1<<e);if(cmp(cand,dp[u])<0){dp[u]=cand;stats.intervalDPUpdates++}}
 if(dp.at(-1)===null)return;mask|=dp.at(-1)}
 ck(allrows.every(r=>r&mask)&&C.every(e=>!(mask&(1<<e))||!(crosses[e]&(mask|F))),'physical decoding');if(cmp(mask,best)<0)best=mask;return}
 let sources=groups[g],N=arc[g].length;if(!sources.length){gaps(g+1);return}
 function split(k,left){if(k===sources.length-1){lims[g][sources[k]]=[left,N-1];gaps(g+1);return}for(let right=left;right<N;right++){lims[g][sources[k]]=[left,right];split(k+1,right)}}
 split(0,0)}
 gaps(0)}
 skwalk(0,[],0);ck(best!==null&&cmp(best,oracle)===0,'optimizer disagreement')
 }
 solve([[16,30],[152,3],[312,27],[336,108],[216,126],[64,123]]);for(let i=0;i<4000&&stats.bySources.some(v=>v<55);i++){let sx=1+rnd(9),sy=1+rnd(9);solve(hull(Array.from({length:8+rnd(17)},()=>[sx*rnd(29),sy*rnd(29)])))}
 return stats
}
function skeletonReplay(){let out={triangulations:0,sourceChoices:0,arcGroups:0,sharedContactSeparators:0,maxCuts:0,ratioEquality:0};function ck(x,m){if(!x)throw Error(m)}
 function tri(I){if(I.length<3)return [[]];let out=[];for(let k=1;k<I.length-1;k++){let A=tri(I.slice(0,k+1)),B=tri(I.slice(k));for(let a of A)for(let b of B)out.push(a.concat(b,[[I[0],I[k]],[I[k],I.at(-1)],[I[0],I.at(-1)]]))}return out}
 const cross=(a,b,c,d)=>{if(a>b)[a,b]=[b,a];if(c>d)[c,d]=[d,c];return a<c&&c<b&&b<d||c<a&&a<d&&d<b};
 for(let n=4;n<=8;n++)for(let T of tri([...Array(n).keys()])){let ed=[...new Set(T.map(([a,b])=>a*n+b))].map(k=>[Math.floor(k/n),k%n]);out.triangulations++;
 for(let mask=1;mask<(1<<n);mask++){let S=[...Array(n).keys()].filter(i=>mask&(1<<i)),p=S.length,L=[],H=new Set,A=Array.from({length:p},()=>Array.from({length:p},()=>[]));
 for(let g=0;g<p;g++){let x=(S[g]+1)%n,col=0;while(x!==S[(g+1)%p]){L[x]=[g,col++];x=(x+1)%n}}
 for(let [a,b] of ed){let i=S.indexOf(a),j=S.indexOf(b);if(i<0&&j<0)continue;if(i<0){[a,b]=[b,a];[i,j]=[j,i]}let x=2*i,y;
 if(j>=0)y=2*j;else{let [g,c]=L[b];y=2*g+1;A[g][i].push(c)}
 H.add(Math.min(x,y)*2*p+Math.max(x,y))}
 let sk=[...H].map(k=>[Math.floor(k/(2*p)),k%(2*p)]);for(let [a,b] of sk)for(let [c,d] of sk)ck(!cross(a,b,c,d),'skeleton');
 let cuts=0;for(let g=0;g<p;g++){let old=-1,d=0;for(let k=0;k<p;k++){let i=(g-k+p)%p,T=A[g][i];if(!T.length)continue;d++;let lo=Math.min(...T),hi=Math.max(...T);ck(lo>=old,'separators');if(lo===old)out.sharedContactSeparators++;old=hi}
 if(d)out.arcGroups++;cuts+=Math.max(0,d-1)}
 ck(cuts<=2*p-2,'count');out.maxCuts=Math.max(out.maxCuts,cuts);if(p>=2&&cuts===2*p-2)out.ratioEquality++;out.sourceChoices++}}
 return out
}
console.log(JSON.stringify({geometry:replay(),skeleton:skeletonReplay()},null,2));
