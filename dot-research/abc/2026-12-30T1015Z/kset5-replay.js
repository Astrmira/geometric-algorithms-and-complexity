function kSet5Audit(Praw,control){
 const P=Praw.map(p=>p.map(BigInt)),n=P.length,V=Array.from({length:n},(_,i)=>i),ch=(V,k)=>{let r=[];function f(i,S){if(S.length===k){r.push(S.slice());return}for(let j=i;j<=V.length-(k-S.length);j++){S.push(V[j]);f(j+1,S);S.pop()}}f(0,[]);return r},bit=a=>a.reduce((s,i)=>s|1<<i,0),pc=m=>{let c=0;for(;m;m&=m-1)c++;return c},ids=m=>V.filter(i=>m&1<<i),C=(n,k)=>{if(k<0||n<k)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n+1-i)/i;return r},key=W=>W.slice().sort((a,b)=>a-b).join(":"),X=P.map(p=>p.concat([1n])),stats={det:0,planes:0,facets:0,faceIncidences:0,capSums:0};
 function det(A){A=A.map(r=>r.slice());let s=1n,b=1n;for(let k=0;k<A.length-1;k++){let j=k;while(j<A.length&&!A[j][k])j++;if(j===A.length)return 0n;if(j!==k){[A[j],A[k]]=[A[k],A[j]];s=-s}let p=A[k][k];for(let i=k+1;i<A.length;i++)for(let j=k+1;j<A.length;j++){let q=p*A[i][j]-A[i][k]*A[k][j];if(q%b)throw Error("nonexact");A[i][j]=q/b}for(let i=k+1;i<A.length;i++)A[i][k]=0n;b=p}return s*A[A.length-1][A.length-1]}
 let A=new Map();for(let Q of ch(V,6)){let x=det(Q.map(i=>X[i]));if(!x)throw Error("GP");A.set(bit(Q),x);stats.det++}
 let maxK=Math.floor(n/2),H=Array.from({length:maxK+1},()=>({facets:new Set(),caps:new Set(),points:new Set(),faces:[null,new Map(),new Map(),new Map()],T:0,O:0}));
 for(let Q of ch(V,5)){let p=0,m=0,q=bit(Q);stats.planes++;for(let i=0;i<n;i++)if(!(q&1<<i)){let z=A.get(q|1<<i)*(Q.filter(j=>j>i).length%2?-1n:1n);if(z>0n)p|=1<<i;else m|=1<<i}for(let a of [p,m]){let i=pc(a);for(let j=0;j<=5;j++){let k=i+j;if(k<3||k>maxK)continue;let R=H[k],W=ch(Q,j).map(bit).map(s=>a|s);for(let w of W)R.caps.add(w);if(j===0||j===5)continue;let fkey=key(W);if(R.facets.has(fkey))throw Error("facet duplicate");R.facets.add(fkey);for(let w of W)R.points.add(w);if(j===1||j===4)R.T++;else R.O++;stats.facets++;
  let local=[0,0,0,0];for(let qsize=2;qsize<=4;qsize++)for(let J of ch(Q,qsize)){let O=Q.filter(i=>!J.includes(i));for(let y=1;y<qsize;y++){let fixed=j-y;if(fixed<0||fixed>O.length)continue;for(let K of ch(O,fixed)){let b=a|bit(K),W=ch(J,y).map(bit).map(s=>b|s),s=key(W),rr=R.faces[qsize-1];rr.set(s,(rr.get(s)||0)+1);local[qsize-1]++;stats.faceIncidences++}}}
  if((j===1||j===4)?local.join()!=="0,10,10,5":local.join()!=="0,30,30,10")throw Error("hypersimplex inventory");
 }}}
 let out=[];
 for(let k=3;k<=maxK;k++){let R=H[k],s=R.caps.size,T=R.T,O=R.O,f1=R.faces[1].size,f2=R.faces[2].size,f3=R.faces[3].size,f4=R.facets.size,
  bound24=11*T+36*O+78;
  if(T!==(control.F[k-1]||0)+(control.F[k-4]||0)||O!==(control.F[k-2]||0)+(control.F[k-3]||0)||s!==R.points.size||f4!==T+O||[...R.faces[2].values()].some(x=>x<3)||[...R.faces[3].values()].some(x=>x!==2)||s-f1+f2-f3+f4!==2||f1<5*s-15||24*s>bound24)throw Error("5-polytope bounds");
  let allS=new Set();for(let w of R.caps){let sum=ids(w).reduce((a,i)=>a.map((x,j)=>x+P[i][j]),new Array(5).fill(0n)).join(":");if(allS.has(sum))throw Error("cap sum duplicate");allS.add(sum);stats.capSums++}
  let valid=k>=5&&n>=2*k+5,A0=(11/12)*(k*k-2*k+3)+3*(k-1)**2,L=(11/12)*C(k-2,3)+(25/12)*C(k-1,3),R0=C(n,2)-control.faces[2],bnd24=(22*(k*k-2*k+3)+72*(k-1)**2)*C(n,2)+(22*C(k-2,3)+50*C(k-1,3))*R0-n*(66*(C(k+2,3)+C(k-1,3))+216*(C(k+1,3)+C(k,3)))+132*(C(k+3,4)+C(k,4))+432*(C(k+2,4)+C(k+1,4))+78;
  if(valid&&bound24>bnd24)throw Error("finite coefficient bound");
  out.push({k,s,T,O,f:[s,f1,f2,f3,f4],bound24,finiteBound24:bnd24,vertexFacetBound:T+2*O,leadingCoeff:(A0+L)/2,validMiddle:valid})
 }
 return {n,stats,out};
}
// node kset5.js input.json results.json
const fs=require("fs"),I=JSON.parse(fs.readFileSync(process.argv[2],"utf8")),R=JSON.parse(fs.readFileSync(process.argv[3],"utf8"));console.log(JSON.stringify(R.flatMap((r,i)=>r.d===5?[{label:I[i].label,...kSet5Audit(I[i].P,r)}]:[]),null,2));
