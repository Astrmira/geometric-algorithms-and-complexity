const Z=BigInt,abs=x=>x<0n?-x:x,dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),scale=(a,t)=>a.map(x=>x*t),norm2=a=>dot(a,a);let checks=0;function ck(x,m){checks++;if(!x)throw Error(m)}
function det(A){let n=A.length;if(!n)return 1n;let d=0n;for(let j=0;j<n;j++)if(A[0][j])d+=(j%2?-1n:1n)*A[0][j]*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j)));return d}
function poly(a,b){let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
function evalp(a,t){return a.reduceRight((s,x)=>s*t+x,0n)}
function sphere(a,b,d){let s=a+b,p=a*b,v=1n+3n*s*s-2n*p,g=poly(poly([a*a,-2n*a,1n],[b*b,-2n*b,1n]),[v,2n*s,1n]);ck(g[6]===1n&&g[5]===0n&&g[4]===1n,"leading sphere powers");ck(4n*s*s-4n*v<0n,"positive quadratic");let C=[-g[1],1n-g[2],-g[3],...Array(d-3).fill(0n)];return {g,C}}
function graph(n,raw){let E=raw.map(([a,b])=>a<b?[a,b]:[b,a]);let seen=new Set;for(let [a,b] of E){ck(a>=0&&a<b&&b<n&&!seen.has(a+","+b),"simple graph");seen.add(a+","+b)}return E}
function complete(n){return Array.from({length:n},(_,i)=>Array.from({length:n-i-1},(_,j)=>[i,i+j+1])).flat()}
function bip(a,b){return Array.from({length:a},(_,i)=>Array.from({length:b},(_,j)=>[i,a+j])).flat()}
let seed=192839;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
function randomGraph(n,cap){let dg=Array(n).fill(0),E=[];for(let [a,b] of complete(n).map(e=>[rnd(),e]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]))if(dg[a]<cap&&dg[b]<cap&&rnd()%4!==0){E.push([a,b]);dg[a]++;dg[b]++}return E}
let inputs=[["one",3,1,[]],["K5",3,5,complete(5)],["K44",3,8,bip(4,4)],["cycle12",3,12,Array.from({length:12},(_,i)=>[i,(i+1)%12])],["random23",3,23,randomGraph(23,4)],["random40",3,40,randomGraph(40,4)],["K6",4,6,complete(6)],["random16-d4",4,16,randomGraph(16,5)],["K7",5,7,complete(7)],["K8",6,8,complete(8)]],banks=[];
for(let [name,d,n,E0] of inputs){
 let E=graph(n,E0),t=Array.from({length:n},(_,i)=>Z(i-Math.floor(n/2))),P=t.map(x=>[x,x*x,x*x*x,...Array(d-3).fill(0n)]),label=[],L=Array.from({length:n},()=>[]),pairSphere=[],cache=new Map;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let {g,C}=sphere(t[i],t[j],d);let gaps=P.map((q,k)=>norm2(q)-norm2(P[i])-dot(C,sub(q,P[i])));for(let k=0;k<n;k++){ck(gaps[k]===evalp(g,t[k]),"sphere polynomial identity");ck((k===i||k===j)?gaps[k]===0n:gaps[k]>0n,"actual strict empty pair sphere")}
 cache.set(i+","+j,C);pairSphere.push({i,j,C:C.map(String),minGap:gaps.filter(x=>x>0n).reduce((a,b)=>a===null||b<a?b:a,null)?.toString()??null})}
 let ebase=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>i===j?1n:0n));
 for(let [i,j] of E){let id=label.length,norm=sub(P[j],P[i]),k=norm.findIndex(x=>x!==0n),B=[];
  for(let h=0;h<d;h++)if(h!==k){let u=Array(d).fill(0n);u[h]=norm[k];u[k]=-norm[h];B.push(u);ck(dot(norm,u)===0n,"face displacement in bisector")}
  label.push({owners:[i,j],C:cache.get(i+","+j),B});L[i].push(id);L[j].push(id)}
 for(let i=0;i<n;i++){ck(L[i].length<=d+1,"degree cap");while(L[i].length<d+1){L[i].push(label.length);label.push({owners:[i],C:scale(P[i],2n),B:ebase})}}
 let G=7n,D=1n;
 for(let l of label){let i=l.owners[0];for(let k=0;k<n;k++)if(!l.owners.includes(k)){let w=sub(P[k],P[i]),gap=norm2(P[k])-norm2(P[i])-dot(l.C,w);ck(gap>0n,"base strict cell");let bound=2n*G*l.B.reduce((s,u)=>s+abs(dot(u,w)),0n);let h=1n+(bound+gap-1n)/gap;if(D<h)D=h}}
 let X,vol,attempt=0;
 do{attempt++;X=label.map(l=>l.B.reduce((q,u)=>add(q,scale(u,2n*Z(rnd()%15-7))),scale(l.C,D)));vol=L.map(e=>det(e.slice(1).map(j=>sub(X[j],X[e[0]]))));if(attempt>30)throw Error("generic rational sampling")}while(vol.some(x=>!x))
 for(let v=0;v<label.length;v++){let l=label[v],i=l.owners[0];for(let k=0;k<n;k++){let gap=2n*D*(norm2(P[k])-norm2(P[i]))-2n*dot(X[v],sub(P[k],P[i]));ck(l.owners.includes(k)?gap===0n:gap>0n,"actual rational strict owner cells")}}
 let minSep=null;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let common=L[i].filter(v=>L[j].includes(v));ck(common.length===(E.some(e=>e[0]===i&&e[1]===j)?1:0),"linear contact");let w=sub(P[j],P[i]),c=2n*D*(norm2(P[j])-norm2(P[i]));for(let [side,labels] of [[1n,L[i]],[-1n,L[j]]])for(let v of labels){let g=side*(c-2n*dot(X[v],w));ck(common.includes(v)?g===0n:g>0n,"pair separating bisector");if(g>0n&&(minSep===null||g<minSep))minSep=g}}
 banks.push({name,d,n,E,L,den:String(2n*D),attempt,vertices:X.map(x=>x.map(String)),sites:P.map(x=>x.map(String)),vol:vol.map(String),minSep:String(minSep??0n),pairSphere})
}
console.log(JSON.stringify({banks,checks}));
