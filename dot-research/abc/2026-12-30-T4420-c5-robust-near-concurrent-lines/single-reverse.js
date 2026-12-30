
function robustSingletonAllTypes(){
 let cand=[],cover=new Map;for(let L of C(4,3))for(let z of L){let [i,j]=L.filter(x=>x!==z);for(let [a,b]of [[0,2],[0,3],[1,3]])for(let[c,d]of [[0,2],[0,3],[1,3]])for(let e=0;e<4;e++){let k=cand.length;cand.push(mask([4*i+a,4*i+b,4*j+c,4*j+d,4*z+e]));for(let x of [a,b])for(let y of[c,d]){let t=mask([4*i+x,4*j+y,4*z+e]);cover.set(t,(cover.get(t)||0n)|(1n<<BigInt(k)));}}}
 let full=(1n<<432n)-1n,pc16=[0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4],count=x=>{let n=0;for(let c of x.toString(16))n+=pc16[parseInt(c,16)];return n;},types=[];
 for(let a=0;a<3;a++)for(let b=a;b<3;b++)for(let c=b;c<3;c++)for(let d=c;d<3;d++)types.push([a,b,c,d]);
 return types.map(type=>{let chains=[],state=[];for(let i=0;i<4;i++){let n=4-type[i],p=type[i];state.push([n-1,p?p-1:-1]);if(n>1)chains.push([i,0]);if(p>1)chains.push([i,1]);}
 let forbidden=0n,patterns=[];for(let z=0;z<16;z++){if(pc(z)>2||type.some((p,i)=>p===2&&!(z>>i&1)))continue;let F=mask(type.map((p,i)=>p===1&&!(z>>i&1)?4*i+3:-1).filter(i=>i>=0));if(pc(F)>3)continue;let M=0;for(let i=0;i<4;i++)if(z>>i&1)M|=15<<4*i;patterns.push({z,F});for(let [j,H]of cand.entries())if((H&F)===F&&pc(H&M)>=3-pc(F))forbidden|=1n<<BigInt(j);}let total=state.reduce((s,r)=>s+r.filter(x=>x>=0).reduce((a,b)=>a+b,0),0),cache=new Map,st={type,total,leaves:0,full:0,min:432};
 function cv(){let k=state.flat().join(',');if(!cache.has(k)){let cur=state.map(([a,b],i)=>b<0?[a]:[a,3-b]),z=0n;for(let L of C(4,3))for(let a of cur[L[0]])for(let b of cur[L[1]])for(let c of cur[L[2]])z|=cover.get(mask([4*L[0]+a,4*L[1]+b,4*L[2]+c]))||0n;cache.set(k,z);}return cache.get(k);}
 function rec(k,z){if(k===total){st.leaves++;if(z===full)st.full++;st.min=Math.min(st.min,432-count(z));return;}for(let[i,j]of chains)if(state[i][j]>0){state[i][j]--;rec(k+1,z|cv());state[i][j]++;}}
 rec(0,cv()|forbidden);st.states=cache.size;st.forbidden=count(forbidden);st.patterns=patterns;return st;});
}
