// Independent complete fixed rank-4 cube simplices; Cramer enumeration of all integer affine Boolean forms.
const det=M=>{if(M.length===0)return 1;if(M.length===1)return M[0][0];let z=0;for(let j=0;j<M.length;j++)z+=(-1)**j*M[0][j]*det(M.slice(1).map(r=>r.filter((_,k)=>k!==j)));return z;};
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const C=Array.from({length:16},(_,i)=>Array.from({length:4},(_,j)=>(i>>j)&1)),vv=C.map(x=>[1,...x]);
let counts=[0,0,0,0],checks=0,fail=0,formsHist={},menuHist={};
function* choose(n,k,start=0,p=[]){if(k===0){yield p;return;}for(let i=start;i<=n-k;i++)yield* choose(n,k-1,i+1,[...p,i]);}
for(const Q of choose(16,5)){
 const B=Q.map(i=>vv[i]),d=det(B);counts[Math.abs(d)]++;if(Math.abs(d)<2)continue;
 let F=[];for(let mask=0;mask<32;mask++){
 const c=Array.from({length:5},(_,j)=>det(B.map((r,i)=>r.map((v,k)=>k===j?((mask>>i)&1):v)))/d);
 if(c.every(Number.isInteger)){for(let i=0;i<5;i++)if(B[i].reduce((a,v,j)=>a+v*c[j],0)!==((mask>>i)&1))throw Error("bad form");F.push(c);}
 }
 const P=C.filter((x,i)=>F.every(f=>[0,1].includes(vv[i].reduce((a,v,j)=>a+v*f[j],0))));
 let g=0;for(const J of choose(P.length,5)){g=gcd(g,Math.abs(det(J.map(i=>[1,...P[i]]))));if(g===1)break;}
 if(g!==1)fail++;checks++;let k=`${Math.abs(d)}:${F.length}`;formsHist[k]=(formsHist[k]||0)+1;k=`${Math.abs(d)}:${P.length}`;menuHist[k]=(menuHist[k]||0)+1;
}
console.log(JSON.stringify({counts,checks,fail,formsHist,menuHist}));
