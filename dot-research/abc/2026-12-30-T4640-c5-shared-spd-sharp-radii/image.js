function isqrt(n){assert(n>=0n,'sqrt nonnegative');if(n<=1n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y;}}
function rationalMetricImage(P0,q0,exp=100){
 let q=q0.map(BigInt),[a,b,c,d,e,f]=q,A=[[a,d,e],[d,b,f],[e,f,c]],minors=[a,a*b-d*d,determinant(A)];assert(minors.every(x=>x>0n),'metric SPD Sylvester exact');
 let den0=q.reduce((s,x)=>abs(x)>s?abs(x):s,1n),V=A.map(r=>r.map(x=>Q(x,den0))),L=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>Q(i===j?1:0))),D=[];
 for(let k=0;k<3;k++){let z=V[k][k];for(let h=0;h<k;h++)z=sub(z,mul(mul(L[k][h],L[k][h]),D[h]));assert(z[0]>0n,'positive LDL');D.push(z);for(let i=k+1;i<3;i++){let r=V[i][k];for(let h=0;h<k;h++)r=sub(r,mul(mul(L[i][h],L[k][h]),D[h]));L[i][k]=div(r,z);}}
 let E=1n<<BigInt(exp),root=D.map(x=>Q(isqrt(x[0]*E*E/x[1]),E)),B=Array.from({length:3},(_,j)=>Array.from({length:3},(_,i)=>mul(root[j],L[i][j]))),den=B.flat().reduce((s,x)=>s*x[1]/gcd(s,x[1]),1n),R=B.map(r=>r.map(x=>x[0]*(den/x[1]))),P=P0.map(p=>R.map(r=>dot(r,p.map(BigInt))));
 assert(determinant(R)>0n,'positive determinant rational linear image');return {P:P.map(r=>r.map(String)),B:B.map(r=>r.map(x=>x.map(String))),den:String(den),R:R.map(r=>r.map(String)),LDL:{L:L.map(r=>r.map(x=>x.map(String))),D:D.map(x=>x.map(String)),root:root.map(x=>x.map(String))},minors:minors.map(String)};
}