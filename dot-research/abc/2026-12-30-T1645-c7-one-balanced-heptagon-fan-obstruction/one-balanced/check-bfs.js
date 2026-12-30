
const pop=new Uint8Array(128);for(let x=1;x<128;x++)pop[x]=pop[x>>1]+(x&1);
const neg=new Uint8Array(128),sums=new Uint8Array(16384);
for(let a=0;a<128;a++){for(let i=0;i<7;i++)if(a>>i&1)neg[a]|=1<<((7-i)%7);for(let b=0;b<128;b++){let x=0;for(let i=0;i<7;i++)if(a>>i&1)for(let j=0;j<7;j++)if(b>>j&1)x|=1<<((i+j)%7);sums[a*128+b]=x}}
let V=[];for(let p=0;p<128;p++)for(let m=0;m<128;m++)if(!(p&m)&&pop[p|m]===5)V.push([p,m]);

const n=V.length,nn=n*n,N=nn*n;let lookup=new Int16Array(16384);lookup.fill(-1);for(let i=0;i<n;i++)lookup[V[i][0]*128+V[i][1]]=i;
let adj=[],anti=new Int16Array(n);for(let i=0;i<n;i++){let [p,m]=V[i];anti[i]=lookup[m*128+p];let a=[];for(let x=0;x<7;x++)if((p|m)>>x&1)for(let y=0;y<7;y++)if(!((p|m)>>y&1)){let P=p,M=m;if(p>>x&1){P^=1<<x;M|=1<<y}else{M^=1<<x;P|=1<<y}a.push(lookup[P*128+M])}adj.push(a)}

const restriction=+process.argv[2]||1;
const bal=i=>pop[V[i][0]]===2||pop[V[i][0]]===3;
const ok=(i,j,k)=>(restriction<1||bal(i))&&(restriction<2||bal(j))&&(restriction<3||bal(k))&&!(sums[V[i][0]*128+V[j][0]]&neg[V[k][0]])&&!(sums[V[i][1]*128+V[j][1]]&neg[V[k][1]]);
const seen=new Uint8Array(Math.ceil(N/8)),cur=new Uint8Array(Math.ceil(N/8)),q=new Int32Array(2500000);
const get=(a,i)=>(a[i>>3]>>(i&7))&1,set=(a,i)=>a[i>>3]|=1<<(i&7),clear=(a,i)=>a[i>>3]&=~(1<<(i&7));
let components=0,total=0,hist={},antiPairs=0,edges=0,types={};
for(let i=0;i<n;i++)if(restriction<1||bal(i))for(let j=0;j<n;j++)if(restriction<2||bal(j))for(let k=0;k<n;k++)if(restriction<3||bal(k)){
 let e=i*nn+j*n+k;if(get(seen,e)||!ok(i,j,k))continue;
 let h=0,t=1;q[0]=e;set(seen,e);set(cur,e);
 while(h<t){let v=q[h++],a=Math.floor(v/nn),b=Math.floor(v/n)%n,c=v%n;
  let type=[pop[V[a][0]],pop[V[b][0]],pop[V[c][0]]].join("");types[type]=(types[type]||0)+1;
  for(let x of adj[a]){let z=x*nn+b*n+c;if(ok(x,b,c)){edges++;if(!get(seen,z)){set(seen,z);set(cur,z);q[t++]=z}}}
  for(let y of adj[b]){let z=a*nn+y*n+c;if(ok(a,y,c)){edges++;if(!get(seen,z)){set(seen,z);set(cur,z);q[t++]=z}}}
  for(let z of adj[c]){let f=a*nn+b*n+z;if(ok(a,b,z)){edges++;if(!get(seen,f)){set(seen,f);set(cur,f);q[t++]=f}}}
 }
 components++;total+=t;hist[t]=(hist[t]||0)+1;
 for(let x=0;x<t;x++){let v=q[x],a=Math.floor(v/nn),b=Math.floor(v/n)%n,c=v%n,e=anti[a]*nn+anti[b]*n+anti[c];if(get(cur,e))antiPairs++}
 for(let x=0;x<t;x++)clear(cur,q[x]);
}
if(restriction&&antiPairs)throw Error("antipodal state reached");
console.log(JSON.stringify({restriction,baseStates:n,balancedBase:V.filter((v,i)=>bal(i)).length,validStates:total,componentCount:components,componentHistogram:hist,edges:edges/2,antipodalStatesInOwnComponent:antiPairs,types},null,2));
