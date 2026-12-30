
function robustSingletonForward(){
 let cand=[],masks=[],triCover=new Map;for(let lines of C(4,3))for(let one of lines){let two=lines.filter(x=>x!==one);for(let [a,b]of [[0,2],[0,3],[1,3]])for(let[c,d]of [[0,2],[0,3],[1,3]])for(let e=0;e<4;e++){let x=[4*two[0]+a,4*two[0]+b],y=[4*two[1]+c,4*two[1]+d],z=4*one+e,m=mask(x.concat(y,z));let h=cand.length;cand.push({m,ts:x.flatMap(i=>y.map(j=>mask([i,j,z])))});masks.push(m);for(let t of cand[h].ts)triCover.set(t,(triCover.get(t)||0n)|(1n<<BigInt(h)));}}
 assert(cand.length===432&&new Set(masks).size===432,'five candidate bank');let full=(1n<<432n)-1n,types=[],stats=[],examples=[],allCover=new Map;for(let[i,H]of masks.entries()){let L=Array.from({length:16},(_,j)=>j).filter(j=>H>>j&1);for(let J of C(5,3)){let m=mask(J.map(k=>L[k]));allCover.set(m,(allCover.get(m)||0n)|(1n<<BigInt(i)));}}
 for(let a=0;a<3;a++)for(let b=a;b<3;b++)for(let c=b;c<3;c++)for(let d=c;d<3;d++)types.push([a,b,c,d]); // 15 multisets
 for(let type of types){let chains=[],current=type.map((p,i)=>{let r=[];if(4-p)r.push(0);if(p)r.push(3);if(4-p>1)chains.push({line:i,slot:0,labels:Array.from({length:4-p},(_,j)=>j)});if(p>1)chains.push({line:i,slot:1,labels:Array.from({length:p},(_,j)=>3-j)});return r;});let progress=Array(chains.length).fill(0),total=chains.reduce((s,c)=>s+c.labels.length-1,0),st={type,chains:chains.map(c=>c.labels.length-1),total,leaves:0,nodes:0,full:0,min:432,prunedFull:0},best=null,path=[];
 function addTriples(cov,i=null){for(let L of C(4,3)){if(i!==null&&!L.includes(i))continue;for(let a of current[L[0]])for(let b of current[L[1]])for(let c of current[L[2]])cov|=triCover.get(mask([a+4*L[0],b+4*L[1],c+4*L[2]]))||0n;}return cov;}
 function count(x){let n=0,p=[0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4];for(let c of x.toString(16))n+=p[parseInt(c,16)];return n;}
 function rec(k,cov){st.nodes++;if(k===total){st.leaves++;if(cov===full)st.full++;let n=432-count(cov);if(n<st.min){st.min=n;st.best=path.slice();}return;}
 for(let j=0;j<chains.length;j++){let c=chains[j],p=progress[j];if(p+1>=c.labels.length)continue;progress[j]++;current[c.line][c.slot]=c.labels[p+1];path.push(j);rec(k+1,addTriples(cov,c.line));path.pop();current[c.line][c.slot]=c.labels[p];progress[j]--;}
 }
 let threat=0n;for(let z=0;z<16;z++){if(pc(z)>2||type.some((p,i)=>p===2&&!(z>>i&1)))continue;let F=mask(type.map((p,i)=>p===1&&!(z>>i&1)?4*i+3:-1).filter(i=>i>=0)),Z=Array.from({length:16},(_,i)=>i).filter(i=>z>>(i>>2)&1);if(pc(F)>3)continue;for(let K of C(Z.length,3-pc(F))){let T=F|mask(K.map(j=>Z[j]));threat|=allCover.get(T)||0n;}}st.forbidden=count(threat);rec(0,addTriples(threat));stats.push(st);if(best)examples.push({type,path:best,chains});text({type,nodes:st.nodes,leaves:st.leaves,full:st.full,min:st.min});
 }
 return {stats,examples};
}
function robustFullReverse(types){
 let fives=[...C(16,5)].map(mask),cover=new Map;for(let t of C(16,3)){let m=mask(t),z=0n;for(let [i,g]of fives.entries())if((m&g)===m)z|=1n<<BigInt(i);cover.set(m,z);}let full=(1n<<BigInt(fives.length))-1n,pc16=[0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4],count=x=>{let n=0;for(let c of x.toString(16))n+=pc16[parseInt(c,16)];return n;};
 // Generate all permissible prefixes directly from an ordering. Positive b uses Cartesian sum of the two ray prefix lists.
 function prefix(a){let L=[0],z=0;for(let x of a){z|=1<<x;L.push(z);}return L;}
 function cvOpts(O){let z=0n;for(let a of O[0])for(let b of O[1])for(let c of O[2])for(let d of O[3])if(pc16[a]+pc16[b]+pc16[c]+pc16[d]===3)z|=cover.get(a|(b<<4)|(c<<8)|(d<<12));return z;}
 return types.map(type=>{let chains=[],state=type.map((p,i)=>{if(p===1){chains.push([i,0]);return [3];}chains.push([i,0],[i,1]);return [1,1];}),total=state.flat().reduce((a,b)=>a+b,0),st={type,leaves:0,full:0,min:4368},cache=new Map;
 let pos=cvOpts(type.map(p=>{let a=prefix(p===1?[2,1,0]:[1,0]),b=prefix(p===1?[3]:[2,3]);return a.flatMap(x=>b.map(y=>x|y));}));
 for(let z=0;z<16;z++){if(pc(z)>2)continue;let O=type.map((p,i)=>{if(z>>i&1)return Array.from({length:16},(_,m)=>m);return p===1?[7,8]:[3,12];});pos|=cvOpts(O);}function cv(){let k=state.flat().join(',');if(!cache.has(k)){let O=type.map((p,i)=>{let a=state[i];if(p===1){let r=[0,1,2],sw=[[0,1],[1,2],[0,1]];for(let j=0;j<a[0];j++){let[x,y]=sw[j];[r[x],r[y]]=[r[y],r[x]];}return [...prefix(r),8];}return [...new Set(prefix(a[0]?[1,0]:[0,1]).concat(prefix(a[1]?[2,3]:[3,2])))];});cache.set(k,cvOpts(O));}return cache.get(k);}
 function rec(k,z){if(k===total){st.leaves++;if(z===full)st.full++;st.min=Math.min(st.min,4368-count(z));return;}for(let [i,j]of chains)if(state[i][j]>0){state[i][j]--;rec(k+1,z|cv());state[i][j]++;}}
 rec(0,pos|cv());st.states=cache.size;return st;});
}
