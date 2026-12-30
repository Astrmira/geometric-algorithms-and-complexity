function make(m){
 let rows=[],names=[],vmap=new Map();function v(s){if(!vmap.has(s)){vmap.set(s,names.length);names.push(s);}return vmap.get(s);}
 let g=v('g'),h=v('h'),blocks=[];
 for(let j=0;j<m;j++){let a=v('a'+j),b=v('b'+j),c=v('c'+j),d=v('d'+j);blocks.push([a,b,c,d]);rows.push([a,c,b],[a,d,g],[c,d,g]);}rows.push([g,g,h]);
 let R=rows.length,occ=Array.from({length:names.length},()=>[]),payload=Array.from({length:3*R},()=>[]),native=payload,meta=[];
 function mat(kind,v,gr){let id=meta.length;meta.push({kind,v,gr});return id;}
 for(let r=0;r<R;r++)for(let j=0;j<3;j++)occ[rows[r][j]].push([r,j]);
 let groups=[];
 for(let i=0;i<occ.length;i++){let d=occ[i].length,L=Array.from({length:d},()=>[]),H=Array.from({length:d},()=>[]);
  for(let a=0;a<d;a++)for(let r=0;r<3;r++){let id=mat('clone',i,null);payload[3*occ[i][a][0]+r].push(id);L[a].push(id);H[(a+r)%d].push(id);}
  for(let A of [L,H])for(let ids of A){let gr=groups.length,p=mat('p',i,gr),q=mat('q',i,gr);if(ids.length!==3)throw Error('cloud');groups.push({v:i,p,q,ids});for(let x of ids)native.push([x,p,q]);}
 }
 let N=native.length;if(N!==21*R||meta.length!==N)throw Error('size');let col=Array.from({length:N},()=>[]);
 for(let r=0;r<N;r++){if(native[r].length!==3||new Set(native[r]).size!==3)throw Error('row');native[r].forEach(e=>col[e].push(r));}if(col.some(a=>a.length!==3))throw Error('degree');
 let seen=new Set([0]),queue=[0];for(let j=0;j<queue.length;j++){let r=queue[j];if(r<N){for(let e of native[r])if(!seen.has(N+e)){seen.add(N+e);queue.push(N+e);}}else for(let u of col[r-N])if(!seen.has(u)){seen.add(u);queue.push(u);}}if(seen.size!==2*N)throw Error('conn');
 let set=new Set();for(let r of native){let s=[...r].sort((a,b)=>a-b).join(',');if(set.has(s))throw Error('duplicate row');set.add(s);}
 return{m,R,N,rows,native,meta,groups,col,names,g,h,blocks,occ};
}
function rank2(rows,n){let piv=new Map();for(let R of rows){let x=R.reduce((z,e)=>z^(1n<<BigInt(e)),0n);while(x){let j=x.toString(2).length-1;if(!piv.has(j)){piv.set(j,x);break;}x^=piv.get(j);}}return piv.size;}
function run(m,forced){
 let A=make(m),{R,N,native,meta,groups,names,g,h,blocks,occ}=A;
 let dlog=names.length-rank2(A.rows,names.length),dphys=N-rank2(native,N);if(dlog!==m+1||dphys!==m+1+groups.length)throw Error('rank');
 // Fixed deterministic mixed-sign objective. Each chosen block has the exact all-private/clone sign event.
 let seed=(0x7be31a81^m)>>>0;function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0;}
 let w=meta.map(a=>(rand()%2?1:-1)*(1+rand()%97));
 for(let j=0;j<forced;j++){let[a,b,c,d]=blocks[j];for(let e=0;e<N;e++)if([a,b,c,d].includes(meta[e].v)){let z=meta[e],up=z.v===a||z.v===c;let positive=up?(z.kind==='clone'):(z.kind!=='clone');w[e]=(positive?1:-1)*(1+rand()%97);}}
 let slopes=Array(names.length).fill(0),constant=0;
 for(let e=0;e<N;e++)if(meta[e].kind==='clone')slopes[meta[e].v]+=w[e];for(let G of groups){let mx=Math.max(w[G.p],w[G.q]);constant+=mx;slopes[G.v]-=mx;}
 // Logical half-unit t_i and g independently range in {0,1/2} at an optimum. Exact LP objective affine in each.
 let tau=blocks.map(([a,b,c,d])=>slopes[a]+slopes[c]-2*slopes[b]-slopes[d]),gg=slopes[g]-2*slopes[h]-blocks.reduce((s,[a,b,c,d])=>s+slopes[d],0);
 let realbits=new Int8Array(names.length);realbits[g]=gg>0?1:0;realbits[h]=2-2*realbits[g];
 let exactbits=new Int8Array(names.length);exactbits[g]=0;exactbits[h]=2;
 let ev=0,eventIdx=[];
 for(let j=0;j<m;j++){let[a,b,c,d]=blocks[j],t=tau[j]>0?1:0;realbits[a]=realbits[c]=t;realbits[b]=2-2*t;realbits[d]=2-realbits[g]-t;exactbits[a]=exactbits[c]=0;exactbits[b]=exactbits[d]=2;
  let isevent=meta.every((z,e)=>{if(![a,b,c,d].includes(z.v))return true;let up=z.v===a||z.v===c,p=up?(z.kind==='clone'):(z.kind!=='clone');return p?w[e]>0:w[e]<0;});if(isevent){ev++;eventIdx.push(j);if(t!==1)throw Error('event slope');}}
 if(ev<forced)throw Error('events');
 function word(bits){let x=new Int8Array(N);for(let e=0;e<N;e++)if(meta[e].kind==='clone')x[e]=bits[meta[e].v];for(let G of groups)x[w[G.p]>=w[G.q]?G.p:G.q]=2-bits[G.v];if(native.some(R=>R.reduce((s,e)=>s+x[e],0)!==2))throw Error('not LP');return x;}
 let lp=word(realbits),exact=word(exactbits);if(exact.some(x=>x!==0&&x!==2))throw Error('not exact');
 // Compare to every exact private phase by independent min of p/q distances per group.
 let dist2=0,cloneDist2=0,thresholdErr=0,bestExactObj=exact.reduce((z,a,e)=>z+a*w[e],0),lpObj=lp.reduce((z,a,e)=>z+a*w[e],0);
 for(let e=0;e<N;e++)if(meta[e].kind==='clone'){let d=Math.abs(lp[e]-exact[e]);dist2+=d;cloneDist2+=d;if((lp[e]>0?1:0)!==(exact[e]>0?1:0))thresholdErr++;}
 for(let G of groups){let t=2-exactbits[G.v];dist2+=Math.min(Math.abs(lp[G.p]-t)+Math.abs(lp[G.q]),Math.abs(lp[G.q]-t)+Math.abs(lp[G.p]));}
 if(cloneDist2<24*ev||lpObj<=bestExactObj)throw Error('distance/objective');
 let objFormula=2*constant+slopes.reduce((z,a,i)=>z+a*realbits[i],0);if(objFormula!==lpObj)throw Error('objective formula');
 
 let cur=lp,ascentDistances=[];
 for(let iter=0;iter<8;iter++){let S=Array(names.length).fill(0);for(let e=0;e<N;e++)if(meta[e].kind==='clone')S[meta[e].v]+=cur[e];for(let G of groups)S[G.v]-=Math.max(cur[G.p],cur[G.q]);
  let Gsl=S[g]-2*S[h]-blocks.reduce((z,[a,b,c,d])=>z+S[d],0),gb=Gsl>0?1:0,B=new Int8Array(names.length);B[g]=gb;B[h]=2-2*gb;
  blocks.forEach(([a,b,c,d],j)=>{let sl=S[a]+S[c]-2*S[b]-S[d],t=sl>0?1:0;if(eventIdx.includes(j)&&t!==1)throw Error('ascent escaped trap');B[a]=B[c]=t;B[b]=2-2*t;B[d]=2-gb-t;});
  let nx=new Int8Array(N);for(let e=0;e<N;e++)if(meta[e].kind==='clone')nx[e]=B[meta[e].v];for(let G of groups)nx[cur[G.p]>=cur[G.q]?G.p:G.q]=2-B[G.v];if(native.some(R=>R.reduce((s,e)=>s+nx[e],0)!==2))throw Error('ascent not LP');
  let dot=nx.reduce((z,a,e)=>z+a*cur[e],0),old=cur.reduce((z,a)=>z+a*a,0);if(dot<old)throw Error('ascent objective');let cd=0;for(let e=0;e<N;e++)if(meta[e].kind==='clone')cd+=Math.abs(nx[e]-exact[e]);ascentDistances.push(cd+'/2');cur=nx;
 }
 let solPhases=groups.filter(G=>exactbits[G.v]===0).length;
 text({m,R,N,logicalRank:A.rows.length,logicalD:dlog,actualGF2Rank:N-dphys,actualRealDByProof:dphys,groups:groups.length,exactPrivatePhaseCount:'2^'+solPhases,eventBlocks:ev,allTPositive:tau.filter(x=>x>0).length,sharedG:realbits[g]+'/2',LPObjective:lpObj+'/2',bestExactObjective:bestExactObj+'/2',cloneL1Distance:cloneDist2+'/2',nearestExactL1:dist2+'/2',actualRowsVerified:N,physicalRankReplay:true,ascentIterations:8,ascentCloneL1:ascentDistances});
}
run(8,8);run(20,10);
