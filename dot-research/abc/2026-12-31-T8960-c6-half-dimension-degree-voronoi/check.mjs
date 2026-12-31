const Z=BigInt,abs=x=>x<0n?-x:x,dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),scale=(a,t)=>a.map(x=>x*t),norm2=a=>dot(a,a);let checks=0;function ck(x,m){checks++;if(!x)throw Error(m)}
function comb(n,k){let out=[];function rec(a,j){if(a.length===k){out.push(a);return}for(let i=j;i<=n-k+a.length;i++)rec([...a,i],i+1)}rec([],0);return out}
function det(A){let n=A.length;if(!n)return 1n;let M=A.map(r=>r.slice()),last=1n,sign=1n;for(let k=0;k<n-1;k++){let j=k;while(j<n&&!M[j][k])j++;if(j===n)return 0n;if(j!==k){[M[j],M[k]]=[M[k],M[j]];sign=-sign}let p=M[k][k];for(let i=k+1;i<n;i++)for(let h=k+1;h<n;h++){let z=M[i][h]*p-M[i][k]*M[k][h];ck(z%last===0n,"Bareiss exact division");M[i][h]=z/last}for(let i=k+1;i<n;i++)M[i][k]=0n;last=p}return sign*M[n-1][n-1]}
function poly(a,b){let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
function evalp(a,t){return a.reduceRight((s,x)=>s*t+x,0n)}
function derivative(a){return a.slice(1).map((x,i)=>x*Z(i+1))}
function site(t,d,k){return Array.from({length:d},(_,i)=>i<2*k-1?t**Z(i+1):0n)}
function sphere(A,d,k){
 let f=Array.from({length:4*k-1},(_,i)=>i>=2&&i%2===0?1n:0n),P=[1n];for(let a of A)P=poly(P,[a*a,-2n*a,1n]);
 let h=f.slice(),q=Array(f.length-P.length+1).fill(0n);for(let i=h.length-1;i>=P.length-1;i--){let t=h[i];q[i-P.length+1]=t;for(let j=0;j<P.length;j++)h[i-P.length+1+j]-=t*P[j]}ck(h.slice(P.length-1).every(x=>x===0n),"Hermite proper remainder");h=h.slice(0,P.length-1);
 for(let a of A)ck(evalp(f,a)===evalp(h,a)&&evalp(derivative(f),a)===evalp(derivative(h),a),"double interpolation root");
 let C=Array.from({length:d},(_,i)=>h[i+1]??0n);
 return {C,h,P,q,f}
}
function nullBasis(W,d){if(W.length===0)return Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>i===j?1n:0n));let r=W.length,M,cols,D;for(let c of comb(d,r)){let A=W.map(row=>c.map(j=>row[j])),t=det(A);if(t){M=A;cols=c;D=t;break}}ck(D!==undefined,"independent owner normals");
 let B=[];for(let j=0;j<d;j++)if(!cols.includes(j)){let v=Array(d).fill(0n);v[j]=D;for(let k=0;k<r;k++)v[cols[k]]=det(M.map((row,h)=>row.map((x,l)=>l===k?-W[h][j]:x)));ck(W.every(w=>dot(w,v)===0n),"exact null basis");B.push(v)}ck(B.length===d-r,"null basis dimension");return B
}
function mul(q,a,b){if(q!==4)return a*b%q;let z=0;for(let i=0;i<2;i++)if(b>>i&1)z^=a<<i;for(let i=3;i>=2;i--)if(z>>i&1)z^=7<<(i-2);return z}
function plus(q,a,b){return q===4?a^b:(a+b)%q}
function affineLines(q){let E=[];for(let a=0;a<q;a++)for(let b=0;b<q;b++)E.push(Array.from({length:q},(_,x)=>q*x+plus(q,mul(q,a,x),b)));for(let a=0;a<q;a++)E.push(Array.from({length:q},(_,y)=>q*a+y));return E}
let seed=841507;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
let complete=[];
for(let [d,n] of [[3,9],[4,8],[5,11],[7,12],[9,13]]){let k=Math.floor((d+1)/2),t=Array.from({length:n},(_,i)=>Z(i-Math.floor(n/2))),P=t.map(x=>site(x,d,k)),owners=0,strict=0,min=null;
 for(let r=1;r<=k;r++)for(let A of comb(n,r)){let a=A[0],{C,h,f}=sphere(A.map(i=>t[i]),d,k);owners++;for(let j=0;j<n;j++){let g=norm2(P[j])-norm2(P[a])-dot(C,sub(P[j],P[a]));ck(g===evalp(f,t[j])-evalp(h,t[j]),"ordinary ball power equals Hermite remainder");ck(A.includes(j)?g===0n:g>0n,"strict owner-set face");if(g>0n){strict++;if(min===null||g<min)min=g}}}
 complete.push({d,k,n,owners,strict,minGap:String(min)})}
let banks=[];
for(let [name,d,q,mixed] of [["d5-affine3",5,3,false],["d5-mixed",5,3,true],["d7-affine4",7,4,false],["d7-mixed",7,4,true],["d9-affine5",9,5,false],["d9-mixed",9,5,true],["d7-small-site",7,2,true]]){
 let k=Math.floor((d+1)/2),n=name==="d7-small-site"?2:q*q,t=Array.from({length:n},(_,i)=>Z(i-Math.floor(n/2))),P=t.map(x=>site(x,d,k)),E=name==="d7-small-site"?[[0,1]]:affineLines(q);
 if(mixed&&name!=="d7-small-site")E=E.flatMap((a,i)=>i%3===0?[a.slice(0,2),a.slice(2)].filter(x=>x.length>=2):[a]);
 let seen=new Set,labels=[],L=Array.from({length:n},()=>[]);
 for(let A0 of E){let A=A0.slice().sort((a,b)=>a-b);ck(A.length<=k&&A.length>=2,"owner count");for(let [i,j] of comb(A.length,2)){let key=A[i]+","+A[j];ck(!seen.has(key),"linear shared owner pairs");seen.add(key)}
 let {C}=sphere(A.map(i=>t[i]),d,k),W=A.slice(1).map(i=>sub(P[i],P[A[0]])),B=nullBasis(W,d),v=labels.length;labels.push({A,C,B});for(let i of A)L[i].push(v)}
 for(let i=0;i<n;i++){ck(L[i].length<=d+1,"hyperedge capacity");while(L[i].length<d+1){L[i].push(labels.length);labels.push({A:[i],C:scale(P[i],2n),B:nullBasis([],d)})}}
 let G=7n,D=1n,spanChecks=0;
 for(let i=0;i<n;i++)for(let [a,b] of comb(d+1,2)){let A=labels[L[i][a]].A.filter(j=>j!==i),B=labels[L[i][b]].A.filter(j=>j!==i);ck(A.every(j=>!B.includes(j)),"other owners disjoint");let W=[...A,...B].map(j=>sub(P[j],P[i]));ck(W.length<=2*(k-1),"union owner count");ck(det(W.map(r=>r.slice(0,W.length)))!==0n,"Vandermonde minor independent union normals");spanChecks++}
 for(let l of labels){let i=l.A[0];for(let j=0;j<n;j++){let w=sub(P[j],P[i]),g=norm2(P[j])-norm2(P[i])-dot(l.C,w);ck(l.A.includes(j)?g===0n:g>0n,"base owner domain");if(l.A.includes(j))continue;let bound=2n*G*l.B.reduce((s,u)=>s+abs(dot(u,w)),0n),h=1n+(bound+g-1n)/g;if(D<h)D=h}}
 let X,vol,tries=0;do{tries++;X=labels.map(l=>l.B.reduce((p,u)=>add(p,scale(u,2n*Z(rnd()%15-7))),scale(l.C,D)));vol=L.map(e=>det(e.slice(1).map(j=>sub(X[j],X[e[0]]))));if(tries>20)throw Error("sampling cap")}while(vol.some(x=>!x));
 for(let v=0;v<labels.length;v++){let l=labels[v],i=l.A[0];for(let j=0;j<n;j++){let g=2n*D*(norm2(P[j])-norm2(P[i]))-2n*dot(X[v],sub(P[j],P[i]));ck(l.A.includes(j)?g===0n:g>0n,"actual strict owner domain")}}
 let min=null,pairs=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let same=L[i].filter(v=>L[j].includes(v));ck(same.length===(seen.has(i+","+j)?1:0),"linear intersection");let w=sub(P[j],P[i]),c=2n*D*(norm2(P[j])-norm2(P[i]));for(let [s,A] of [[1n,L[i]],[-1n,L[j]]])for(let v of A){let g=s*(c-2n*dot(w,X[v]));ck(same.includes(v)?g===0n:g>0n,"actual strict pair bisector");if(g>0n&&(min===null||g<min))min=g}pairs++}
 banks.push({name,d,k,n,den:String(2n*D),tries,E,L,owners:labels.map(x=>x.A),vertices:X.map(x=>x.map(String)),sites:P.map(x=>x.map(String)),vol:vol.map(String),spanChecks,pairs,minSep:String(min)})
}
console.log(JSON.stringify({complete,banks,checks}));
