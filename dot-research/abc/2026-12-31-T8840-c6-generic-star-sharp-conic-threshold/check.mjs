const Z=BigInt,abs=x=>x<0n?-x:x,sg=x=>x>0n?1:x<0n?-1:0,dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],det=(a,b,c)=>dot(cross(a,b),c),det2=(a,b)=>a[0]*b[1]-a[1]*b[0],scale=(a,t)=>a.map(x=>x*t),add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]);function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
const norm=a=>{let g=a.reduce((s,x)=>gcd(s,x),0n)||1n;return a.map(x=>x/g)},half=a=>a[1]>0n||a[1]===0n&&a[0]>=0n?0:1;
let checks=0;function ck(x,m){checks++;if(!x)throw Error(m)}
function classify(V,weak=false,omit=-1){
 let ids=V.map((_,i)=>i).filter(i=>i!==omit),rows=[];
 for(let i of ids){let v=V[i],k=v.findIndex(x=>x!==0n),[a,b]=[0,1,2].filter(j=>j!==k),
 raw=(x,y)=>{let z=[0n,0n,0n];z[a]=v[k]*x;z[b]=v[k]*y;z[k]=-v[a]*x-v[b]*y;return z};
 let R=new Map;for(let j of ids)if(j!==i){let h=[dot(raw(1n,0n),V[j]),dot(raw(0n,1n),V[j])];ck(h.some(x=>x),"nonparallel");for(let t of [1n,-1n]){let r=norm([-t*h[1],t*h[0]]);R.set(r.join(),r)}}
 let rays=[...R.values()].sort((x,y)=>half(x)-half(y)||-sg(det2(x,y)));ck(rays.length===2*(ids.length-1),"no three coplanar");
 let M=new Map;for(let j=0;j<rays.length;j++){let x=rays[j],y=rays[(j+1)%rays.length];ck(det2(x,y)>0n,"open sector");for(let q of weak?[x,add(x,y)]:[add(x,y)]){let l=norm(raw(...q)),s=V.map(w=>sg(dot(l,w)));ck(dot(l,v)===0n&&l.some(z=>z),"valid covector");if(!weak)ck(ids.every(h=>h===i||s[h]),"strict signs");M.set(s.filter((_,k)=>k!==omit).join(),{l,s})}}
 ck(M.size===(weak?2:1)*rays.length,"distinct row patterns");rows[i]=[...M.values()]
 }
 let counts=Array(ids.length+1).fill(0),A=Array(V.length),first=null;
 function dfs(k){counts[k]++;if(k===ids.length){if(!first)first=A.map(x=>x?.l.map(String)??null);return}
 let i=ids[k];for(let p of rows[i])if(ids.slice(0,k).every(j=>weak?(!p.s[j]||!A[j].s[i]||p.s[j]===A[j].s[i]):p.s[j]===A[j].s[i])){A[i]=p;dfs(k+1);A[i]=null}}
 dfs(0);return {sizes:rows.map(x=>x?.length??null),counts,first};
}
function generic(V){let vols=[];for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)for(let k=j+1;k<V.length;k++){let d=det(V[i],V[j],V[k]);if(!d)return null;vols.push(String(d))}return vols}
function comb(n,k){let out=[];function rec(a,j){if(a.length===k){out.push(a);return}for(let i=j;i<=n-k+a.length;i++)rec([...a,i],i+1)}rec([],0);return out}
function determinant(A){let n=A.length;if(!n)return 1n;let d=0n;for(let j=0;j<n;j++)if(A[0][j])d+=(j%2?-1n:1n)*A[0][j]*determinant(A.slice(1).map(r=>r.filter((_,k)=>k!==j)));return d}
const max=(a,b)=>a>b?a:b;
function physical(V,B,Sep){
 let d=V[0].length,T=Z(d-1),D=1n,signs=[];
 for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){let n=Sep(i,j);ck(dot(n,V[i])===0n&&dot(n,V[j])===0n,"normal annihilates both directions");ck(dot(n,B[i][1])>0n&&dot(n,B[j][1])<0n,"strict quadratic margins");
 for(let k of [i,j]){let s=B[k].slice(2).reduce((s,b,h)=>s+abs(dot(n,b))*T**Z(h+1),0n),delta=abs(dot(n,B[k][1]));D=max(D,1n+(s+delta-1n)/delta)}
 signs.push({i,j,n})}
 let P=B.map(b=>Array.from({length:d+1},(_,i)=>Z(i-1)).map(t=>b.reduce((a,x,k)=>add(a,scale(x,D**Z(d-k-1)*t**Z(k+1))),Array(d).fill(0n))));
 let vols=P.map(p=>determinant(p.filter((_,i)=>i!==1).map(q=>sub(q,p[1]))));ck(vols.every(x=>x!==0n),"full simplices by exact determinant");
 let minGap=null;for(let {i,j,n} of signs)for(let k=0;k<=d;k++)if(k!==1)for(let g of [dot(n,P[i][k]),-dot(n,P[j][k])]){ck(g>0n,"strict exclusive separator");minGap=minGap===null?g:(g<minGap?g:minGap)}
 return {D:String(D),minGap:String(minGap),vols:vols.map(String),normals:signs.map(x=>({...x,n:x.n.map(String)})),P:P.map(p=>p.map(q=>q.map(String)))}
}
let V=[["10000","-31","-16"],["-15","9976","38"],["10011","9994","16"],["-38","-15","9963"],["10041","38","9997"],["32","10021","10042"],["9990","9987","9965"]].map(x=>x.map(Z));ck(generic(V)!==null,"generic seven");
let negatives=[],subsets=[];
for(let k=3;k<=7;k++)for(let ids of comb(7,k)){let W=ids.map(i=>V[i]),r=classify(W);let possible=r.counts[k]>0;subsets.push({ids,possible,counts:r.counts});if(!possible&&k===6){let w=classify(W,true);ck(w.counts[k]===0,"weak no for bad six");negatives.push({ids,strict:r,weak:w,determinants:generic(W)})}}
ck(negatives.length===4,"four bad six-subsets");
let conics=[];
for(let ids of comb(7,5)){let W=ids.map(i=>V[i]),A=W.map(([x,y,z])=>[x*x,y*y,z*z,2n*x*y,2n*x*z,2n*y*z]),h=A[0].map((_,j)=>(j%2?-1n:1n)*determinant(A.map(r=>r.filter((_,k)=>k!==j))));h=norm(h);
 let H=[[h[0],h[3],h[4]],[h[3],h[1],h[5]],[h[4],h[5],h[2]]],ell=W.map(v=>H.map(r=>dot(r,v)));
 ck(determinant(H)!==0n,"nonsingular 5-direction conic");for(let i=0;i<5;i++)ck(dot(ell[i],W[i])===0n,"isotropic directions");for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)ck(dot(ell[i],W[j])===dot(ell[j],W[i])&&dot(ell[i],W[j])!==0n,"strict symmetric conic pairing");
 let B=W.map((v,i)=>[v,cross(v,ell[i]),ell[i]]),r=physical(W,B,(i,j)=>{let n=cross(W[i],W[j]);return scale(n,Z(sg(dot(n,B[i][1]))))});conics.push({ids,H:H.map(r=>r.map(String)),...r})
}
let seed=824531;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Z(seed%23-11)}
let higher=[];
for(let [d,m] of [[4,9],[5,12],[6,15]]){
 let Vv,Q,attempt=0,cache;
 for(;;){attempt++;Vv=Array.from({length:m},()=>Array.from({length:d},rnd));Q=Array.from({length:m},()=>Array.from({length:d},rnd));cache=new Map;let ok=true;
 for(let i=0;i<m&&ok;i++)for(let j=i+1;j<m;j++){let S=[Vv[i],Vv[j],Q[i],Q[j]],w=null;for(let cols of comb(d,4)){let M=S.map(r=>cols.map(k=>r[k])),b=determinant(M);if(b){let rhs=[0n,0n,1n,-1n],n=Array(d).fill(0n);for(let k=0;k<4;k++)n[cols[k]]=Z(sg(b))*determinant(M.map((r,h)=>r.map((x,t)=>t===k?rhs[h]:x)));w=n;break}}if(!w){ok=false;break}cache.set(i+","+j,w)}
 if(ok)break;if(attempt>100)throw Error("generic search exceeded cap")}
 let B=Vv.map((v,i)=>{for(let cols of comb(d,d-2)){let rows=[v,Q[i],...cols.map(k=>Array.from({length:d},(_,j)=>j===k?1n:0n))];if(determinant(rows)!==0n)return rows}throw Error("basis extension")});
 let r=physical(Vv,B,(i,j)=>cache.get(i+","+j));higher.push({d,m,attempt,V:Vv.map(v=>v.map(String)),basis:B.map(b=>b.map(x=>x.map(String))),...r})
}
console.log(JSON.stringify({subsets,negatives,conics,higher,checks}));