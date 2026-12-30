const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c;}return a;},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],pow=(a,k)=>{let b=R(1);while(k--)b=mul(b,a);return b;};
function det(M){let A=M.map(a=>[...a]),v=R(1);for(let j=0;j<A.length;j++){let i=j;while(i<A.length&&!A[i][j][0])i++;if(i===A.length)return R(0);if(i!==j){[A[i],A[j]]=[A[j],A[i]];v=neg(v);}let p=A[j][j];v=mul(v,p);for(let k=j+1;k<A.length;k++){let c=div(A[k][j],p);for(let l=j;l<A.length;l++)A[k][l]=sub(A[k][l],mul(c,A[j][l]));}}return v;}
let C=7,N=21,t=[],a=[0,1,3],b=[0,2,6];for(let i=0;i<C;i++)for(let r=0;r<3;r++)t.push([i,(i+a[r])%C,(i+b[r])%C]);
function nativeCheck(t){let d=Array.from({length:3},()=>new Int8Array(C)),pairs=new Set(),adj=Array.from({length:2*N},()=>[]);for(let e=0;e<N;e++)for(let j=0;j<3;j++){let v=t[e][j];d[j][v]++;adj[j*C+v].push(N+e);adj[N+e].push(j*C+v);for(let k=j+1;k<3;k++){let s=j+','+k+':'+v+','+t[e][k];if(pairs.has(s))throw Error('not proper');pairs.add(s);}}
if(d.some(a=>a.some(x=>x!==3)))throw Error('degree');let seen=new Set([0]),Q=[0];for(let i=0;i<Q.length;i++)for(let v of adj[Q[i]])if(!seen.has(v)){seen.add(v);Q.push(v);}if(Q.length!==2*N)throw Error('conn');}
nativeCheck(t);
// Relabel all three row sets AND all material IDs; no source role used by matrix acquisition.
let seed=0x53ae15d1>>>0;function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0;}function sh(a){for(let j=a.length-1;j>0;j--){let i=rand()%(j+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
let p=Array.from({length:3},()=>sh(Array.from({length:C},(_,i)=>i)));t=sh(t.map(e=>e.map((v,i)=>p[i][v])));nativeCheck(t);
let L=Array.from({length:C},()=>[]),U=Array.from({length:C},()=>new Set());t.forEach((e,i)=>{L[e[0]].push(i);U[e[2]].add(e[0]);});
let Rset=L.map(E=>new Set(E.map(e=>t[e][1]))),ints=U.map(S=>[...Array(C).keys()].filter(r=>[...S].every(i=>Rset[i].has(r))));
let maxLR=0;for(let i=0;i<C;i++)for(let j=i+1;j<C;j++)maxLR=Math.max(maxLR,[...Rset[i]].filter(v=>Rset[j].has(v)).length);
if(maxLR>1||ints.some(a=>a.length>1))throw Error('support not restrictive');
function sign(a){let s=1;for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(a[i]>a[j])s=-s;return s;}
let M=[[],[]];for(let q=0;q<3**C;q++){let k=q,E=L.map(a=>{let e=a[k%3];k=Math.floor(k/3);return e;});for(let j=0;j<2;j++){let A=E.map(e=>t[e][1+j]);if(new Set(A).size===C)M[j].push({E,s:sign(A)});}}
let cnt=Array(C+1).fill(0),sg=Array(C+1).fill(0),rainbow=null;for(let f of M[0])for(let g of M[1]){let d=f.E.filter((e,i)=>e!==g.E[i]).length;cnt[d]++;sg[d]+=f.s*g.s;if(!d)rainbow=f.E;}if(!rainbow)throw Error('no actual target');
let ct=new Int8Array(N);for(let e of rainbow)for(let j=0;j<3;j++)ct[j*C+t[e][j]]++;if(ct.some(x=>x!==1))throw Error('not exact target');
for(let lambda of[R(1,4),R(1,16)]){let K=L.map(E=>{let M=Array.from({length:C},()=>Array.from({length:C},()=>R(0)));for(let e of E)for(let f of E)M[t[e][1]][t[f][2]]=e===f?R(1):lambda;return M;});
 let z=cnt.reduce((s,c,i)=>add(s,mul(R(c),pow(lambda,i))),R(0)),d=sg.reduce((s,c,i)=>add(s,mul(R(c),pow(lambda,i))),R(0)),coef=R(0);
 for(let S=0;S<2**C;S++){let M=Array.from({length:C},()=>Array.from({length:C},()=>R(0))),k=0;for(let i=0;i<C;i++)if((S>>i)&1){k++;for(let r=0;r<C;r++)for(let u=0;u<C;u++)M[r][u]=add(M[r][u],K[i][r][u]);}coef=add(coef,(C-k)%2?neg(det(M)):det(M));}
 if(!eq(coef,d))throw Error('mixed discriminant coefficient');
 text({C,N,lambda:lambda.join('/'),Rperfect:M[0].length,Uperfect:M[1].length,rainbow:cnt[0],mismatchHistogram:cnt,signed:sg,positiveZ2:z.join('/'),mixedDiscriminantCoefficient:d.join('/'),polarizationExact:true,maxLRIntersection:maxLR,UCommonRIntersectionSizes:ints.map(a=>a.length),actualTargetD:0});
}
