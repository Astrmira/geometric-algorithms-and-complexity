
let seed=0x913b747;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
function stage(P){let n=P.length,O=[0,1,2].map(r=>Array.from({length:n},(_,i)=>i).sort((a,b)=>{let f=p=>r===0?p[0]:r===1?p[1]-p[0]:-p[1];return f(P[a])-f(P[b]);})),I=O.map(p=>{let q=Array(n);p.forEach((x,i)=>q[x]=i);return q;});return {O,I};}
function stock(n){for(;;){let P=Array.from({length:n},()=>[rand(100001),rand(100001),0]);if([0,1,2].every(r=>new Set(P.map(p=>r===0?p[0]:r===1?p[1]-p[0]:-p[1])).size===n))return P;}}
function table(O,I,r,w){let n=w.length,q=(r+1)%3,L=Array.from({length:n},()=>Array(n).fill(0));for(let a=0;a<n;a++){let d=Array(n).fill(0);for(let i=a;i<n;i++){let x=O[r][i],b=I[q][x],v=w[x];for(let j=a;j<i;j++)if(I[q][O[r][j]]<b)v=Math.max(v,w[x]+d[j]);d[i]=v;L[a][b]=Math.max(L[a][b],v);}for(let b=1;b<n;b++)L[a][b]=Math.max(L[a][b],L[a][b-1]);}return L;}
function planeBoxes(P,O,T){
 let n=P.length,V=P.map(p=>[p[0],p[1]-p[0],-p[1]]),F=O.map((v,r)=>{let W=[];for(let k=0;k<n;k++)W.push({lo:V[v[k]][r],hi:V[v[k]][r],inc:true,L:k,U:k});for(let k=0;k<=n;k++)W.push({lo:k?V[v[k-1]][r]:-Infinity,hi:k<n?V[v[k]][r]:Infinity,inc:false,L:k,U:k-1});return W;}),G=new Map;
 for(let a of F[0])for(let b of F[1])for(let c of F[2]){let lo=a.lo+b.lo+c.lo,hi=a.hi+b.hi+c.hi;if(lo>0||hi<0||(lo===0||hi===0)&&!(a.inc&&b.inc&&c.inc))continue;let A=[a,b,c],g=A.map((p,r)=>p.L<n&&A[(r+1)%3].U>=0?T[r][p.L][A[(r+1)%3].U]:0);G.set(g.join(),g);}
 return maximal([...G.values()]);
}
function maximal(A){let M=new Map(A.map(x=>[x.join(),x]));let B=[...M.values()];return B.filter(x=>!B.some(y=>x!==y&&y.every((v,i)=>v>=x[i])));}
function project(B,mask){return maximal(B.map(x=>x.map((v,r)=>mask>>r&1?v:0)));}
function cells(B,mask=7){let S=new Set;for(let b of B){let L=b.map((v,r)=>mask>>r&1?v:1);for(let x=1;x<=L[0];x++)for(let y=1;y<=L[1];y++)for(let z=1;z<=L[2];z++)S.add([x,y,z].map((v,r)=>mask>>r&1?v:0).join());}return S;}
function equal(A,B){return A.size===B.size&&[...A].every(x=>B.has(x));}
function pairB(O,T,r){let n=O[0].length,q=(r+1)%3,B=[];for(let i=0;i<n;i++){let x=[0,0,0];x[r]=T[r][0][i];x[q]=T[q][i][n-1];B.push(x);}return maximal(B);}


function stageVals(P){return P.map(p=>[p[0],p[1]-p[0],-p[1]]);}
function local(P,W,r){let {O,I}=stage(P),T=W.map((w,j)=>table(O,I,j,w)),S=stageVals(P),n=P.length,p=(r+2)%3,q=r;let A=[],up=[],down=[],U=O[r].map((x,i)=>T[p][0][i]),V=O[r].map((x,i)=>T[q][i][n-1]);for(let i=0;i<n;i++){A.push(S[O[r][i]][r]);up.push(U[i]-(i?U[i-1]:0));down.push(V[i]-(i<n-1?V[i+1]:0));}
let area=U.reduce((s,u,i)=>s+up[i]*V[i],0);
return {A,up,down,U,V,u:U[n-1],v:V[0],area,D:planeBoxes(P,O,T)};}
function intervals(L){let F=[];for(let i=0;i<L.A.length;i++)F.push({lo:L.A[i],hi:L.A[i],inc:true,u:L.U[i],v:L.V[i]});
for(let i=0;i<=L.A.length;i++)F.push({lo:i?L.A[i-1]:-Infinity,hi:i<L.A.length?L.A[i]:Infinity,inc:false,u:i?L.U[i-1]:0,v:i<L.A.length?L.V[i]:0});return F;}
function test(A,B,C,WA,WB,WC){let a=local(A,WA,2),b=local(B,WB,0),c=local(C,WC,1),F=[a,b,c].map(intervals),G=[],U=0,V=0,strict=0,zero=0;
for(let i=0;i<a.A.length;i++)for(let j=0;j<b.A.length;j++)for(let k=0;k<c.A.length;k++){let t=a.A[i]+b.A[j]+c.A[k];if(t<=0)U+=a.up[i]*b.up[j]*c.up[k];if(t>=0)V+=a.down[i]*b.down[j]*c.down[k];if(t===0)zero++;}
for(let d of F[0])for(let a of F[1])for(let c of F[2]){let lo=a.lo+c.lo+d.lo,hi=a.hi+c.hi+d.hi;if(lo>0||hi<0||(lo===0||hi===0)&&!(a.inc&&c.inc&&d.inc))continue;G.push([a.v+c.u,c.v+d.u,d.v+a.u]);}
let I=b.v+c.u,J=a.u+c.v,K=a.v+b.u,L=I*a.area+J*b.area+K*c.area+U+V,D=cells(maximal(G));if(D.size!==L)throw Error("formula "+JSON.stringify({A,B,C,WA,WB,WC,a,b,c,L,V,U,actual:D.size}));
let own=cells(a.D).size+cells(b.D).size+cells(c.D).size;
let all=cells(planeBoxes(A.concat(B,C),stage(A.concat(B,C)).O,[0,1,2].map(r=>{let {O,I}=stage(A.concat(B,C));return table(O,I,r,WA[r].concat(WB[r],WC[r]));})));
for(let x of D)if(!all.has(x))throw Error("actual false");
let tail=0;for(let i=0;i<3;i++)for(let x of cells([a,b,c][i].D)){if(x.split(',').map(Number)[i]>[I,J,K][i]){if(D.has(x))throw Error("tail overlap");D.add(x);tail++;}}
if(D.size<own)throw Error("count");if(!equal(D,all))throw Error("exact global decomposition");
return {branches:L,own,tail,packed:D.size,global:all.size,cross:U+V,zero,area:a.area+b.area+c.area};
}
function group(n,P){for(;;){let A=Array.from({length:n},()=>[P[0]+rand(21)-10,P[1]+rand(21)-10]);if([0,1,2].every(r=>new Set(stageVals(A).map(v=>v[r])).size===n))return A;}}
let Q={banks:0,roots:0,zeroWeights:0,branches:0,own:0,tail:0,packed:0,global:0,cross:0,zero:0,area:0,zeroBanks:0,maxGroup:0};
for(let t=0;t<4000;t++){
 let na=1+rand(8),nb=1+rand(8),nc=1+rand(8),z=t%3===0,delta=t%4===0?0:t%4===1?8:t%4===2?-8:rand(81)-40;
 let A=group(na,[0,100]),B=group(nb,[100,-100]),C=group(nc,[400,400+delta]),W=n=>[0,1,2].map(()=>Array.from({length:n},()=>z?rand(4):1+rand(3))),WA=W(na),WB=W(nb),WC=W(nc);
 let q=test(A,B,C,WA,WB,WC);Q.banks++;Q.roots+=na+nb+nc;Q.zeroWeights+=z;if(q.zero)Q.zeroBanks++;Q.maxGroup=Math.max(Q.maxGroup,na,nb,nc);for(let k of Object.keys(q))Q[k]+=q[k];
}
console.log(JSON.stringify(Q,null,2));