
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


function expand(P,W){let n=P.length,M=Math.max(1,...W.flat()),B=20*(1+M),S=100*B*B*B,V=[[1,1,-2],[-2,1,1],[1,-2,1]],Z=[],labels=[];
 for(let x=0;x<n;x++){let g=[P[x][0],P[x][1]-P[x][0],-P[x][1]];for(let i=0;i<W[0][x];i++)for(let j=0;j<W[1][x];j++)for(let k=0;k<W[2][x];k++){let s=g.map((v,r)=>v*S+i*B*B*V[0][r]+j*B*V[1][r]+k*V[2][r]);Z.push([s[0],-s[2]]);labels.push([x,i,j,k]);}}
 // exact generic small rational perturbation: integer multiply by C, then bounded small shift
 let C=100000,Y=[];for(let p of Z){for(;;){let q=[p[0]*C+rand(1001)-500,p[1]*C+rand(1001)-500],v=q.map(BigInt),ok=true;
 for(let j=0;j<Y.length;j++)for(let k=0;k<j;k++){let a=Y[j].map(BigInt),b=Y[k].map(BigInt);if((a[0]-b[0])*(v[1]-b[1])-(a[1]-b[1])*(v[0]-b[0])===0n)ok=false;}
 if(ok){Y.push(q);break;}}}
 return {P:Y,labels};
}
function get(P,W){let {O,I}=stage(P),T=W.map((w,r)=>table(O,I,r,w));return planeBoxes(P,O,T);}
let Q={banks:0,roots:0,expanded:0,empty:0,zero:0,pairChecks:0,localRankChecks:0,macroCells:0,expandedCells:0,boxes:0};
for(let t=0;t<500;t++){
 let n=1+rand(5),P;for(;;){P=Array.from({length:n},()=>[rand(101),rand(101)]);if([0,1,2].every(r=>new Set(P.map(v=>r===0?v[0]:r===1?v[1]-v[0]:-v[1])).size===n))break;}
 let W=[0,1,2].map(()=>P.map(()=>t%3===0?rand(3):t%3===1?1+rand(2):1+rand(3))),R=expand(P,W),Y=R.P,n2=Y.length;if(!n2){Q.empty++;Q.banks++;Q.roots+=n;continue;}let G=P.map(v=>[v[0],v[1]-v[0],-v[1]]),H=Y.map(v=>[v[0],v[1]-v[0],-v[1]]);
 for(let i=0;i<n2;i++)for(let j=0;j<i;j++){let a=R.labels[i],b=R.labels[j],x=a[0],y=b[0];if(x!==y){for(let r=0;r<3;r++)if(Math.sign(H[i][r]-H[j][r])!==Math.sign(G[x][r]-G[y][r]))throw Error("macro order");}else{let k=1;while(a[k]===b[k])k++;let r=k-1,sg=Math.sign(a[k]-b[k]);for(let l=0;l<3;l++)if(Math.sign(H[i][l]-H[j][l])!==((l===r||l===(r+1)%3)?sg:-sg))throw Error("digit order");}Q.pairChecks++;}
 for(let x=0;x<n;x++){let A=Y.filter((p,i)=>R.labels[i][0]===x);if(!A.length)continue;let {O,I}=stage(A),w=A.map(()=>1);for(let r=0;r<3;r++){if(table(O,I,r,w)[0][A.length-1]!==W[r][x])throw Error("local rank");Q.localRankChecks++;}}
 let D=get(P,W),F=get(Y,[0,1,2].map(()=>Y.map(()=>1)));if(F.some(q=>!D.some(v=>v.every((w,r)=>w>=q[r]))))throw Error("upper contraction "+JSON.stringify({P,W,Y,F,D}));
 Q.banks++;Q.roots+=n;Q.expanded+=n2;Q.zero+=W.some(w=>w.includes(0));Q.macroCells+=cells(D).size;Q.expandedCells+=cells(F).size;Q.boxes+=F.length;
}
console.log(JSON.stringify(Q,null,2));