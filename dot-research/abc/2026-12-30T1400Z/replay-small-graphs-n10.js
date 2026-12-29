function pop(x){x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0F0F0F0F)*0x01010101)>>>24}
function bit(x){return 31-Math.clz32(x&-x)}
function rank(rows,m){let b=new Uint32Array(m),r=0;for(let x of rows){while(x){let j=31-Math.clz32(x);if(b[j])x^=b[j];else {b[j]=x;r++;break}}}return r}
function test(lab,p=7,q=2){
 const n=lab.length,E=[],idx=Array.from({length:n},()=>Array(n).fill(-1));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let x=(lab[j]-lab[i]+p)%p;if(Math.min(x,p-x)>=q){idx[i][j]=idx[j][i]=E.length;E.push([i,j])}}
 const m=E.length,L=2**m,W=2**(m-5),ok=new Uint32Array(W),cols=Array(n).fill(0);
 function paint(i){if(i===n){let a=0;for(let k=0;k<m;k++)if(cols[E[k][0]]!==cols[E[k][1]])a|=1<<k;ok[a>>>5]|=1<<(a&31);return}for(let c=0;c<3;c++){cols[i]=c;paint(i+1)}}
 paint(1);
 const lo=[0x55555555,0x33333333,0x0F0F0F0F,0x00FF00FF,0x0000FFFF];for(let x=0;x<W;x++){let a=ok[x];for(let j=0;j<5;j++)a|=(a>>>(1<<j))&lo[j];ok[x]=a}for(let j=5;j<m;j++){let s=1<<(j-5);for(let i=0;i<W;i+=2*s)for(let x=i;x<i+s;x++)ok[x]|=ok[x+s]}
 let inc=Array(n).fill(0);for(let j=0;j<m;j++)for(let i of E[j])inc[i]|=1<<j;
 const polys=[];
 for(let V=0;V<(1<<n);V++){let k=pop(V);if(k<4||k%2)continue;let a=0,vs=[];for(let i=0;i<n;i++)if(V>>i&1)vs.push(i);for(let j=0;j<m;j++)if((V>>E[j][0]&1)&&(V>>E[j][1]&1))a|=1<<j;if(pop(a)>=k)polys.push({V,k,a,vs})}
 function components(mask,V){let comp=0;while(V){let Q=V&-V;V^=Q;comp++;while(Q){let u=bit(Q);Q^=1<<u;let a=mask&inc[u];while(a){let k=bit(a);a^=1<<k;let v=E[k][0]^E[k][1]^u;if(V>>v&1){V^=1<<v;Q|=1<<v}}}}return comp}
 let counts={n,m,total:L,chi4:0,homologySurvivors:0,compatSurvivors:0,visits:0,maxCompatCount:0,beta:{},maxRawFaces:0,shortfall:{},nonedgePruned:0};
 let survivors=[];
 for(let w=0;w<W;w++){let bad=(~ok[w])>>>0;while(bad){let b=bit(bad);bad=(bad&~(1<<b))>>>0;let mask=w*32+b;counts.chi4++;
  if((n*(n-1)/2-pop(mask))/2<pop(mask)-n){counts.nonedgePruned++;continue}
  let cr=pop(mask)-n+components(mask,(1<<n)-1),F=[];
  for(let f of polys){let a=f.a&mask;if(pop(a)!==f.k)continue;let good=true;for(let v of f.vs)if(pop(a&inc[v])!==2){good=false;break}if(!good)continue;if(f.k>4&&components(a,f.V)!==1)continue;F.push({V:f.V,a})}
  let beta=cr-rank(F.map(f=>f.a),m);counts.beta[beta]=(counts.beta[beta]||0)+1;
  if(beta>1)continue;counts.homologySurvivors++;counts.maxRawFaces=Math.max(counts.maxRawFaces,F.length);
  let compat=Array(F.length).fill().map(()=>[]);
  for(let i=0;i<F.length;i++)for(let j=0;j<F.length;j++){let V=F[i].V&F[j].V,k=pop(V);let good=i!==j&&(k<=1||k===2&&idx[bit(V)][bit(V&(V-1))]>=0&&(mask>>idx[bit(V)][bit(V&(V-1))]&1));compat[i][j]=good}
  let need=cr-1,mx=0;
  function dfs(A,B,r){counts.visits++;if(r>mx)mx=r;if(r===need)return true;if(r+A.length<=mx)return false;for(let z=0;z<A.length;z++){if(r+A.length-z<=mx)break;let i=A[z],x=F[i].a,b=B.slice(),rr=r;while(x){let p=31-Math.clz32(x);if(b[p])x^=b[p];else{b[p]=x;rr++;break}}let rest=A.slice(z+1).filter(j=>compat[i][j]);if(dfs(rest,b,rr))return true}return false}
  if(dfs([...F.keys()],new Uint32Array(m),0)){counts.compatSurvivors++;survivors.push(mask)}else counts.shortfall[need-mx]=(counts.shortfall[need-mx]||0)+1;
  counts.maxCompatCount=Math.max(counts.maxCompatCount,mx)
 }}
 console.log(JSON.stringify({labels:lab,p,q,counts,survivors}));
}
test([...Array(10).keys()],10,3);
for(let extras of [[0,0,0],[0,0,1],[0,0,2],[0,0,3],[0,1,2],[0,1,3],[0,1,4],[0,2,4]])test([0,1,2,3,4,5,6,...extras],7,2);