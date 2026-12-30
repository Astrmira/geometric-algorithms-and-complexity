
function concurrentSingletonRelaxation(){
 let cand=[],masks=[],triCover=new Map;for(let lines of C(4,3))for(let one of lines){let two=lines.filter(x=>x!==one);for(let [a,b]of [[0,2],[0,3],[1,3]])for(let[c,d]of [[0,2],[0,3],[1,3]])for(let e=0;e<4;e++){let x=[4*two[0]+a,4*two[0]+b],y=[4*two[1]+c,4*two[1]+d],z=4*one+e,m=mask(x.concat(y,z));let h=cand.length;cand.push({m,ts:x.flatMap(i=>y.map(j=>mask([i,j,z])))});masks.push(m);for(let t of cand[h].ts)triCover.set(t,(triCover.get(t)||0n)|(1n<<BigInt(h)));}}
 assert(cand.length===432&&new Set(masks).size===432,'five candidate bank');let full=(1n<<432n)-1n,types=[],stats=[],examples=[];
 for(let a=0;a<3;a++)for(let b=a;b<3;b++)for(let c=b;c<3;c++)for(let d=c;d<3;d++)types.push([a,b,c,d]); // 15 multisets
 for(let type of types){let chains=[],current=type.map((p,i)=>{let r=[];if(4-p)r.push(0);if(p)r.push(3);if(4-p>1)chains.push({line:i,slot:0,labels:Array.from({length:4-p},(_,j)=>j)});if(p>1)chains.push({line:i,slot:1,labels:Array.from({length:p},(_,j)=>3-j)});return r;});let progress=Array(chains.length).fill(0),total=chains.reduce((s,c)=>s+c.labels.length-1,0),st={type,chains:chains.map(c=>c.labels.length-1),total,leaves:0,nodes:0,full:0,min:432,prunedFull:0},best=null,path=[];
 function addTriples(cov,i=null){for(let L of C(4,3)){if(i!==null&&!L.includes(i))continue;for(let a of current[L[0]])for(let b of current[L[1]])for(let c of current[L[2]])cov|=triCover.get(mask([a+4*L[0],b+4*L[1],c+4*L[2]]))||0n;}return cov;}
 function count(x){let n=0,p=[0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4];for(let c of x.toString(16))n+=p[parseInt(c,16)];return n;}
 function rec(k,cov){st.nodes++;if(cov===full){st.full++;if(!best)best=path.slice();return;}if(k===total){st.leaves++;let n=432-count(cov);if(n<st.min){st.min=n;st.best=path.slice();}return;}
 for(let j=0;j<chains.length;j++){let c=chains[j],p=progress[j];if(p+1>=c.labels.length)continue;progress[j]++;current[c.line][c.slot]=c.labels[p+1];path.push(j);rec(k+1,addTriples(cov,c.line));path.pop();current[c.line][c.slot]=c.labels[p];progress[j]--;}
 }
 rec(0,addTriples(0n));stats.push(st);if(best)examples.push({type,path:best,chains});text({type,nodes:st.nodes,leaves:st.leaves,full:st.full,min:st.min});
 }
 return {stats,examples};
}
