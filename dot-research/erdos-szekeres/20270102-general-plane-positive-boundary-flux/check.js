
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


function flux(P,W){
 let n=P.length,{O,I}=stage(P),S=P.map(p=>[p[0],p[1]-p[0],-p[1]]),T=W.map((w,r)=>table(O,I,r,w)),A=O.map((v,r)=>v.map(x=>S[x][r]));
 function L(r,s,t,strictS=false,strictT=false){let i=A[r].findIndex(x=>strictS?x>s:x>=s),j=-1;for(let k=0;k<n;k++)if(strictT?A[(r+1)%3][k]<t:A[(r+1)%3][k]<=t)j=k;return i<0||j<0?0:T[r][i][j];}
 let p=(r,s,t,strictT=false)=>L(r,s,t,false,strictT)-L(r,s,t,true,strictT),q=(r,s,t,strictS=false)=>L(r,s,t,strictS,false)-L(r,s,t,strictS,true);
 let out=[0,0,0],terms=[0,0,0],self=[0,0,0],rows=[];
 for(let a of A[0])for(let d of A[2]){let c=-a-d,z=L(0,a,c)*q(1,c,d,true)*q(2,d,a);if(z){terms[0]++;rows.push([0,a,c,d,z]);if(A[1].includes(c)&&P.some(v=>v[0]===a&&-v[1]===d))self[0]+=z;}out[0]+=z;}
 for(let c of A[1])for(let d of A[2]){let a=-c-d,z=L(0,a,c)*p(1,c,d)*p(2,d,a,true);if(z){terms[1]++;rows.push([1,a,c,d,z]);if(A[0].includes(a)&&P.some(v=>v[1]-v[0]===c&&-v[1]===d))self[1]+=z;}out[1]+=z;}
 for(let a of A[0])for(let c of A[1]){let d=-a-c,z=L(0,a,c)*p(1,c,d)*q(2,d,a);if(z){terms[2]++;rows.push([2,a,c,d,z]);if(A[2].includes(d)&&P.some(v=>v[0]===a&&v[1]-v[0]===c))self[2]+=z;}out[2]+=z;}
 return {out,terms,self,rows,vol:out.reduce((a,b)=>a+b,0),actual:cells(planeBoxes(P,O,T)).size};
}
let Q={banks:0,roots:0,unit:0,zero:0,mixedZero:0,terms:[0,0,0],self:[0,0,0],sum:[0,0,0],vol:0,own:0,minSlack:999999,minSelfRatio:1};
for(let t=0;t<5000;t++){
 let n=1+rand(13),P;
 for(;;){P=Array.from({length:n},()=>[rand(101),rand(101)]);if([0,1,2].every(r=>new Set(P.map(v=>r===0?v[0]:r===1?v[1]-v[0]:-v[1])).size===n))break;}
 let W=[0,1,2].map(()=>P.map(()=>t%3===0?1:t%3===1?rand(5):1+rand(4))),R=flux(P,W),own=P.reduce((s,v,i)=>s+W[0][i]*W[1][i]*W[2][i],0);
 if(R.vol!==R.actual)throw Error("flux disparity "+JSON.stringify({P,W,R}));
 Q.banks++;Q.roots+=n;Q.unit+=t%3===0;Q.zero+=t%3===1;let M=0;for(let a of P)for(let c of P)for(let d of P)if(a[0]+c[1]-c[0]-d[1]===0&&!(a===c&&c===d))M++;Q.mixedZero+=M;
 for(let r=0;r<3;r++){Q.terms[r]+=R.terms[r];Q.self[r]+=R.self[r];Q.sum[r]+=R.out[r];}
 Q.vol+=R.vol;Q.own+=own;Q.minSlack=Math.min(Q.minSlack,R.vol-own);if(own)Q.minSelfRatio=Math.min(Q.minSelfRatio,R.self.reduce((a,b)=>a+b,0)/own);
}
console.log(JSON.stringify(Q,null,2));
