function oneMatchedAudit(){
 const n=8,pc=m=>{let c=0;for(;m;m&=m-1)c++;return c},E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push((1<<i)|(1<<j));const all=255,stats=[],cache=new Map();
 // Build all five-edge column graphs grouped by exact labelled degree list.
 let d=Array(8).fill(0),A=[];function edgesEnum(i,left){if(!left){let k=d.join(",");if(!cache.has(k))cache.set(k,[]);let G=Array(8).fill(0);for(let m of A){let a=Math.log2(m&-m),b=Math.log2(m^(1<<a));G[a]|=1<<b;G[b]|=1<<a}cache.get(k).push(G);return}for(let j=i;j<=E.length-left;j++){let m=E[j],a=Math.log2(m&-m),b=Math.log2(m^(1<<a));d[a]++;d[b]++;A.push(m);edgesEnum(j+1,left-1);A.pop();d[a]--;d[b]--;}}edgesEnum(0,5);
 const first=7,second=[56,25,11,7];
 let survivor=[];
 for(let typ=0;typ<4;typ++){let R=[first,second[typ]],dd=Array.from({length:8},(_,i)=>((first>>i)&1)+((second[typ]>>i)&1));let st={typ,rows:0,degreePass:0,withJ:0,Jchecked:0,joinLocal:0,capacity:0,pairLocal:0,forced:0,five:0};function rec(i,left){if(!left){st.rows++;if(dd.some(x=>x<1))return;st.degreePass++;let Jset=cache.get(dd.map(x=>x-1).join(","));if(!Jset)return;st.withJ++;let common=[];for(let a=0;a<8;a++)for(let b=a+1;b<8;b++){let M=all^(R[a]|R[b]),q=pc(M);if(q>=4)common.push({M,q});}
 for(let J of Jset){st.Jchecked++;let ok=true;for(let {M,q} of common){let sum=0;for(let t=M;t;t&=t-1){let j=Math.log2(t&-t),e=pc(J[j]&M);if(e>1){ok=false;break}sum+=e;}if(!ok||q===5&&sum!==2){ok=false;break}}if(!ok)continue;st.joinLocal++;
 for(let p=0;p<8&&ok;p++)for(let q=p+1;q<8;q++)if(J[p]&(1<<q)){let N=R.filter(m=>!(m&((1<<p)|(1<<q))));if(N.length>5){ok=false;break}let forced=0;for(let k=0;k<8;k++)if(k!==p&&k!==q&&N.filter(m=>!(m&(1<<k))).length>=2)forced++;if(forced>3){ok=false;break}}if(!ok)continue;st.capacity++;
 let H=Array(16).fill(0),add=(u,v)=>{H[u]|=1<<v;H[v]|=1<<u};add(0,1);for(let j=0;j<8;j++)for(let k=0;k<8;k++)if(!(R[j]&(1<<k)))add(j,8+k);for(let p=0;p<8;p++)for(let q=p+1;q<8;q++)if(J[p]&(1<<q))add(p+8,q+8);
 let N=Array.from({length:16},()=>Array(16).fill(0));for(let p=0;p<16&&ok;p++)for(let q=p+1;q<16;q++){let M=H[p]&H[q],d=pc(M),sum=0;N[p][q]=M;if(d>5){ok=false;break}for(let s=M;s;s&=s-1){let j=Math.log2(s&-s),e=pc(H[j]&M);if(e>1){ok=false;break}sum+=e;}if(!ok||d===5&&sum!==2){ok=false;break}}if(!ok)continue;st.pairLocal++;
 let forced=new Set(),comp=Array.from({length:16},()=>Array(16).fill(0));for(let p=0;p<16&&ok;p++)for(let q=p+1;q<16;q++)for(let z=q+1;z<16;z++){let M=N[p][q]&H[z];if(pc(M)<2)continue;let mask=(1<<p)|(1<<q)|(1<<z);let bad=[[p,q],[p,z],[q,z]].filter(([a,b])=>H[a]&(1<<b));if(bad.length>1){ok=false;break}forced.add(mask);for(let [a,b] of bad){let k=Math.log2(mask^((1<<a)|(1<<b)));comp[a][b]|=1<<k;let c=comp[a][b];if(pc(c)>3||(pc(c)>=2&&[...Array(16)].some((_,j)=>(c&(1<<j))&&(H[j]&c)))){ok=false;break}}}if(!ok)continue;st.forced++;
 // Basic five-set impossibility from pair connectivity.
 for(let a=0;a<16&&ok;a++)for(let b=a+1;b<16&&ok;b++)for(let c=b+1;c<16&&ok;c++)for(let d=c+1;d<16&&ok;d++)for(let e=d+1;e<16;e++){let M=(1<<a)|(1<<b)|(1<<c)|(1<<d)|(1<<e);if([a,b,c,d,e].every(j=>4-pc(H[j]&M)<=1)){ok=false;break}}
 if(ok){st.five++;if(survivor.length<100)survivor.push({typ,R:R.slice(),J,H});}
 }
 return}
 for(let j=i;j<=E.length-left;j++){let m=E[j];R.push(m);for(let k=0;k<8;k++)if(m&(1<<k))dd[k]++;rec(j+1,left-1);for(let k=0;k<8;k++)if(m&(1<<k))dd[k]--;R.pop();}}
 rec(0,6);stats.push(st);if(st.five){} }
 return {stats,survivor,cacheSize:cache.size};}
const r=oneMatchedAudit(); if(r.stats.some(s=>s.five!==0))throw new Error('survivor'); console.log(JSON.stringify(r,null,2));
