function matchCert(bank, pairs){
let Y=bank.Y.map(y=>y.map(BigInt)),all=[];
for(let S=1;S<16;S++)for(let w=0;w<256;w++){let ds=[w>>6,(w>>4)&3,(w>>2)&3,w&3];if(ds.some((x,i)=>(S>>i&1)&&x!==0))continue;let e=[0,1,2,3].map(t=>ds.map((x,i)=>(S>>i&1)?t:x).reduce((a,x)=>4*a+x,0));all.push({S,w,e})}
let abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a),scale=(a,t)=>a.map(x=>x*t),sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],det=(a,b,c)=>dot(cross(a,b),c);
function dep(G){function test(I,C){if(C.every(x=>x<0n))C=C.map(x=>-x);if(!C.every(x=>x>0n))return null;let z=I.reduce((s,j,k)=>add(s,scale(G[j],C[k])),[0n,0n,0n]);if(z.some(x=>x!==0n))return null;let g=C.reduce(gcd,0n);return {I,C:C.map(x=>String(x/g))}}
for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++){let k=G[i].findIndex(x=>x!==0n);if(k!==-1){let r=test([i,j],[G[j][k],-G[i][k]]);if(r)return r}}
for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++)for(let k=j+1;k<G.length;k++){let I=[i,j,k],V=I.map(x=>G[x]);for(let r=0;r<3;r++)for(let s=r+1;s<3;s++){let C=V.map((_,x)=>{let W=V.filter((_,y)=>y!==x);return (x%2?-1n:1n)*(W[0][r]*W[1][s]-W[0][s]*W[1][r])}),z=test(I,C);if(z)return z}}
for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++)for(let k=j+1;k<G.length;k++)for(let l=k+1;l<G.length;l++){let I=[i,j,k,l],V=I.map(x=>G[x]),C=V.map((_,x)=>(x%2?-1n:1n)*det(...V.filter((_,y)=>x!==y))),z=test(I,C);if(z)return z}
return null}
let allPairs=[],selected=new Set(bank.lines.map(l=>l.e.join(","))), used=new Set();
if(pairs.length!==65||new Set(pairs.flat()).size!==130)throw Error("not full matching");
for(let [i,j] of pairs){let A=all[i].e,B=all[j].e,s=A.filter(x=>B.includes(x)),G=s.length?[...A.filter(w=>w!==s[0]).map(w=>[w,s[0]]),...B.filter(w=>w!==s[0]).map(w=>[s[0],w])]:A.flatMap(x=>B.map(y=>[x,y]));if(selected.has(A.join(","))||!selected.has(B.join(","))||s.length>1)throw Error("bad edge class");let c=dep(G.map(([x,y])=>sub(Y[x],Y[y])));if(!c)throw Error("no direct conflict "+i+" "+j);allPairs.push({i,j,A,B,common:s,terms:c.I.map((z,k)=>({pair:G[z],coefficient:c.C[k]}))})}
return allPairs
}