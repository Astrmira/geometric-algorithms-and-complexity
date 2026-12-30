
function reverseSingletonControl(){
 let cand=[],cover=new Map;for(let L of C(4,3))for(let z of L){let [i,j]=L.filter(x=>x!==z);for(let [a,b]of [[0,2],[0,3],[1,3]])for(let[c,d]of [[0,2],[0,3],[1,3]])for(let e=0;e<4;e++){let k=cand.length;cand.push(mask([4*i+a,4*i+b,4*j+c,4*j+d,4*z+e]));for(let x of [a,b])for(let y of[c,d]){let t=mask([4*i+x,4*j+y,4*z+e]);cover.set(t,(cover.get(t)||0n)|(1n<<BigInt(k)));}}}
 let full=(1n<<432n)-1n,pc16=[0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4],count=x=>{let n=0;for(let c of x.toString(16))n+=pc16[parseInt(c,16)];return n;},types=[];
 for(let a=0;a<3;a++)for(let b=a;b<3;b++)for(let c=b;c<3;c++)for(let d=c;d<3;d++)types.push([a,b,c,d]);
 return types.map(type=>{let chains=[],state=[];for(let i=0;i<4;i++){let n=4-type[i],p=type[i];state.push([n-1,p?p-1:-1]);if(n>1)chains.push([i,0]);if(p>1)chains.push([i,1]);}
 let total=state.reduce((s,r)=>s+r.filter(x=>x>=0).reduce((a,b)=>a+b,0),0),cache=new Map,st={type,total,leaves:0,full:0,min:432};
 function cv(){let k=state.flat().join(',');if(!cache.has(k)){let cur=state.map(([a,b],i)=>b<0?[a]:[a,3-b]),z=0n;for(let L of C(4,3))for(let a of cur[L[0]])for(let b of cur[L[1]])for(let c of cur[L[2]])z|=cover.get(mask([4*L[0]+a,4*L[1]+b,4*L[2]+c]))||0n;cache.set(k,z);}return cache.get(k);}
 function rec(k,z){if(k===total){st.leaves++;if(z===full)st.full++;st.min=Math.min(st.min,432-count(z));return;}for(let[i,j]of chains)if(state[i][j]>0){state[i][j]--;rec(k+1,z|cv());state[i][j]++;}}
 rec(0,cv());st.states=cache.size;return st;});
}
function reverseFullControl(types){
 let fives=[...C(16,5)].map(mask),cover=new Map;for(let t of C(16,3)){let m=mask(t),z=0n;for(let [i,g]of fives.entries())if((m&g)===m)z|=1n<<BigInt(i);cover.set(m,z);}let full=(1n<<BigInt(fives.length))-1n,pc16=[0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4],count=x=>{let n=0;for(let c of x.toString(16))n+=pc16[parseInt(c,16)];return n;};
 // Generate all permissible prefixes directly from an ordering. Positive b uses Cartesian sum of the two ray prefix lists.
 function prefix(a){let L=[0],z=0;for(let x of a){z|=1<<x;L.push(z);}return L;}
 function cvOpts(O){let z=0n;for(let a of O[0])for(let b of O[1])for(let c of O[2])for(let d of O[3])if(pc16[a]+pc16[b]+pc16[c]+pc16[d]===3)z|=cover.get(a|(b<<4)|(c<<8)|(d<<12));return z;}
 return types.map(type=>{let chains=[],state=type.map((p,i)=>{if(p===1){chains.push([i,0]);return [3];}chains.push([i,0],[i,1]);return [1,1];}),total=state.flat().reduce((a,b)=>a+b,0),st={type,leaves:0,full:0,min:4368},cache=new Map;
 let pos=cvOpts(type.map(p=>{let a=prefix(p===1?[2,1,0]:[1,0]),b=prefix(p===1?[3]:[2,3]);return a.flatMap(x=>b.map(y=>x|y));}));
 function cv(){let k=state.flat().join(',');if(!cache.has(k)){let O=type.map((p,i)=>{let a=state[i];if(p===1){let r=[0,1,2],sw=[[0,1],[1,2],[0,1]];for(let j=0;j<a[0];j++){let[x,y]=sw[j];[r[x],r[y]]=[r[y],r[x]];}return [...prefix(r),8];}return [...new Set(prefix(a[0]?[1,0]:[0,1]).concat(prefix(a[1]?[2,3]:[3,2])))];});cache.set(k,cvOpts(O));}return cache.get(k);}
 function rec(k,z){if(k===total){st.leaves++;if(z===full)st.full++;st.min=Math.min(st.min,4368-count(z));return;}for(let [i,j]of chains)if(state[i][j]>0){state[i][j]--;rec(k+1,z|cv());state[i][j]++;}}
 rec(0,pos|cv());st.states=cache.size;return st;});
}
function unequalAllocationCount(){
 function choose(n,k){if(k<0||n<k||n<0)return 0;let z=1;for(let i=1;i<=k;i++)z=z*(n-i+1)/i;return z;}
 let min=Infinity,arg=[],cases=0,low=[];for(let a=1;a<=16;a++)for(let b=0;b<=a;b++)for(let c=0;c<=b;c++)for(let d=0;d<=c;d++){let M=[a,b,c,d];if(a+b+c+d!==16||M.every(x=>x===4))continue;cases++;let n=M.reduce((s,m)=>s+choose(m-4,5),0);for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let k=1;k<5;k++)n+=choose(M[i]-k+1,k)*choose(M[j]-(5-k)+1,5-k);if(n<15)low.push({M,n});if(n<min){min=n;arg=[];}if(n===min)arg.push(M);}return {min,arg,cases,low};
}
