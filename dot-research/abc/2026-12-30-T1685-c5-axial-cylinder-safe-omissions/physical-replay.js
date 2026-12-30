
const assert=(x,m)=>{if(!x)throw Error(m)},sg=x=>x>0?1:x<0?-1:0,sgB=x=>x>0n?1:x<0n?-1:0;
function* comb(n,k,l=0,A=[]){if(!k){yield A;return}for(let i=l;i<=n-k;i++)yield*comb(n,k-1,i+1,[...A,i]);}
const v=(a,b,c)=>sg((b-a)*(c-a)*(c-b));
const pc=a=>{let z=0;for(;a;a&=a-1)z++;return z;};
function traceCatalog(t,r=3){let n=t.length,edges=new Set;
for(let [a,b,c,d] of comb(n,4)){let F=[a,b,c,d],ins=0,ct=0;for(let i=a+1;i<n;i++){if(i===b||i===c||i===d)continue;if(i<b||v(t[c],t[d],t[i])*v(t[c],t[d],t[b])<0){ins|=1<<i;if(++ct>r)break;}}if(ct>r)continue;for(let S=0;S<16;S++)if(pc(S)+ct===r){let z=ins;for(let j=0;j<4;j++)if(S>>j&1)z|=1<<F[j];edges.add(z);}}return edges;}
function graphSafe(t){let n=t.length,colors=Array(n).fill(-1),G=Array.from({length:n},()=>new Set);
for(let i=2;i<n;i++){let later=Array.from({length:n-i},(_,j)=>j+i).sort((a,b)=>t[a]-t[b]),p=later.indexOf(i);for(let j of [later[(p+1)%later.length],later[(p-1+later.length)%later.length],i+1])if(j>i&&j<n)G[i].add(j)}
for(let i=n-1;i>=2;i--){let bad=new Set([...G[i]].map(j=>colors[j]));for(let c=0;c<4;c++)if(!bad.has(c)){colors[i]=c;break;}assert(colors[i]>=0,'4-col')}
let sizes=Array(4).fill(0);for(let i=2;i<n;i++)sizes[colors[i]]++;let c=sizes.indexOf(Math.max(...sizes));return {colors,G:G.map(s=>[...s]),safe:[0,...Array.from({length:n-2},(_,i)=>i+2).filter(i=>colors[i]===c)]};}
function safeCounts(t,edges){let n=t.length,counts=[],sample=[];for(let k=3;k<=n;k++){let ct=0,F0=null;for(let F of comb(n,k)){let m=F.reduce((s,i)=>s|1<<i,0);if(k===3?edges.has(m):F.some((i,a)=>F.slice(a+1).some((j,b)=>F.slice(a+b+2).some(l=>edges.has((1<<i)|(1<<j)|(1<<l))))))continue;ct++;if(!F0)F0=F;}counts.push(ct);sample.push(F0);if(!ct)break;}return {counts,sample,max:counts.length+1};}
function control(t){let E=traceCatalog(t),G=graphSafe(t),m=G.safe.reduce((s,i)=>s|1<<i,0);assert([...E].every(x=>(x&m)!==x),'bad safe');return {t,b3:E.size,...safeCounts(t,E),G,traces:[...E].sort((a,b)=>a-b)};}

const bsg=z=>z>0n?1:z<0n?-1:0,abs=z=>z<0n?-z:z;
function det(M){M=M.map(a=>a.slice());let n=M.length,prev=1n,sgn=1n;for(let k=0;k<n-1;k++){let j=k;while(j<n&&!M[j][k])j++;if(j===n)return 0n;if(j!==k){[M[k],M[j]]=[M[j],M[k]];sgn=-sgn;}let p=M[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<n;j++){let num=M[i][j]*p-M[i][k]*M[k][j];assert(num%prev===0n,'Bareiss');M[i][j]=num/prev;}M[i][k]=0n;}prev=p;}return sgn*M[n-1][n-1];}
const gcd=(a,b)=>{while(b){let c=a%b;a=b;b=c}return abs(a)},lcm=(a,b)=>a/gcd(a,b)*b;
const sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function exact(t,Doverride){let n=t.length,Q=BigInt(n-1),D=BigInt(Doverride??1000*(n-1)**3),xd=t.map((_,i)=>D**BigInt(i+1)),c=t.map(a=>Q*Q+BigInt(a)**2n),y=t.map(a=>Q*Q-BigInt(a)**2n),z=t.map(a=>2n*Q*BigInt(a));
let A=t.map((_,i)=>[xd[i]*c[i],c[i],xd[i]*y[i],xd[i]*z[i]]),L=t.map((_,i)=>A[i].map(x=>x*xd[i]).concat((xd[i]**2n+1n)*c[i]));
let Amap=new Map,Lmap=new Map,ct4=0,ct5=0;const mask=a=>a.reduce((s,i)=>s|1<<i,0);
for(let F of comb(n,4)){let S=bsg(det(F.map(i=>A[i]))),E=-v(...F.slice(1).map(i=>t[i]));assert(S===E,'literal affine');Amap.set(mask(F),S);ct4++;}
for(let F of comb(n,5)){let S=bsg(det(F.map(i=>L[i]))),E=-v(...F.slice(2).map(i=>t[i]));assert(S===E,'literal lift');Lmap.set(mask(F),S);ct5++;}
let dc=c.reduce(lcm,1n),M=xd.at(-1)*dc,P=t.map((_,i)=>[M/xd[i],M/c[i]*y[i],M/c[i]*z[i]]),ns=P.map(p=>dot(p,p)),E3=new Set,detComparisons=0,powerComparisons=0;
for(let F of comb(n,4)){let [a,b,c,d]=F,pa=P[a],u=sub(P[b],pa),v1=sub(P[c],pa),w=sub(P[d],pa),cols=[cross(v1,w),cross(w,u),cross(u,v1)],den=dot(u,cols[0]),ns1=F.slice(1).map(i=>ns[i]-ns[a]),B=Array.from({length:3},(_,j)=>ns1.reduce((s,x,k)=>s+x*cols[k][j],0n)),C=den*ns[a]-dot(B,pa);let sign=bsg(den);assert(sign===Amap.get(mask(F)),'Cramer orientation');let ins=0;
for(let i=0;i<n;i++){let pw=(den*ns[i]-dot(B,P[i])-C)*BigInt(sign),p=bsg(pw),expected=F.includes(i)?0:i<a?1:i<b?-1:v(t[c],t[d],t[i])*v(t[c],t[d],t[b]);assert(p===expected,'Cramer power');if(!F.includes(i)){let sd=Lmap.get(mask(F)|(1<<i))*(F.filter(j=>j>i).length%2?-1:1)*sign;assert(sd===p,'det-power');detComparisons++;}if(p<0)ins|=1<<i;powerComparisons++;}
for(let S=0;S<16;S++)if(pc(ins)+pc(S)===3){let m=ins;for(let j=0;j<4;j++)if(S>>j&1)m|=1<<F[j];E3.add(m);}
}
let E=traceCatalog(t);assert(E.size===E3.size&&[...E].every(x=>E3.has(x)),'catalog equality');let G=graphSafe(t),safeMask=mask(G.safe);assert([...E3].every(m=>(safeMask&m)!==m),'graph safe physical');return {D:D.toString(),t,Q:Q.toString(),ct4,ct5,detComparisons,powerComparisons,b3:E3.size,G,traces:[...E3].sort((a,b)=>a-b),counts:safeCounts(t,E3).counts,coordinates:t.map((_,i)=>[[1n,xd[i]],[y[i],c[i]],[z[i],c[i]]].map(pair=>pair.map(String)))};
}

const stocks=[[2,0,3,1,6,4,7,5],[2,0,3,1,6,4,7,5,10,8,11,9],[12,11,9,7,4,6,1,15,13,3,10,5,8,14,0,2],[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]];
const expected=[[20,2,0],[120,70,9,0],[364,401,124,0],[364,715,792,462,120,9,0]];
let results=stocks.map(t=>exact(t));assert(results.every((x,i)=>JSON.stringify(x.counts)===JSON.stringify(expected[i])),'safe count');console.log(JSON.stringify(results));
