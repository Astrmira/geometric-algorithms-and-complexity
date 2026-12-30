
function allOneRayMinorityDirectionControl(){
 let Cnd=[],cover=new Map;for(let[a,b]of [[0,2],[0,3],[1,3]])for(let x=0;x<4;x++)for(let y=0;y<4;y++)for(let z=0;z<4;z++){let J=[a,b,4+x,8+y,12+z],m=mask(J),i=Cnd.length;Cnd.push(m);for(let K of C(5,3)){let L=K.map(k=>J[k]);if(new Set(L.map(j=>j>>2)).size!==3)continue;let t=mask(L);cover.set(t,(cover.get(t)||0n)|(1n<<BigInt(i)));}}
 assert(Cnd.length===192,'minority line 2 plus three singleton candidate bank');let full=(1n<<192n)-1n,pc16=[0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4],count=x=>{let n=0;for(let c of x.toString(16))n+=pc16[parseInt(c,16)];return n;};
 function run(reverse){let st={reverse,leaves:0,full:0,min:192},p=Array(4).fill(reverse?3:0),cache=new Map;function cv(){let k=p.join();if(!cache.has(k)){let z=0n;for(let L of C(4,3))z|=cover.get(mask(L.map(i=>4*i+p[i])))||0n;cache.set(k,z);}return cache.get(k);}function rec(k,z){if(k===12){st.leaves++;if(z===full)st.full++;st.min=Math.min(st.min,192-count(z));return;}for(let i=0;i<4;i++)if(reverse?p[i]>0:p[i]<3){p[i]+=reverse?-1:1;rec(k+1,z|cv());p[i]-=reverse?-1:1;}}rec(0,cv());st.states=cache.size;return st;}
 return {forward:run(false),reverse:run(true)};
}
