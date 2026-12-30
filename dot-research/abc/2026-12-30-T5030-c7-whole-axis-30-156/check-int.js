const fs=require("fs");const A=JSON.parse(process.argv[2]||fs.readFileSync(__dirname+"/data.json","utf8"));const B=A.bank, W=B.word, D=BigInt(B.D),T=B.times.map(BigInt),Q=B.coeff.map(q=>q.map(BigInt));function ck(x){if(!x)throw Error("failed")}
ck(W.length===156&&Q.length===30&&T.length===W.length&&new Set(W).size===30);
let g=null,n=0,prev=null;
function value(q,t){return q[0]*D**3n+q[1]*t*D**2n+q[2]*t*t*D+q[3]*t*t*t}
for(let i=0;i<W.length;i++){
 ck(i===0||T[i-1]<T[i]&&W[i-1]!==W[i]);let a=W.charCodeAt(i)-65;ck(a>=0&&a<30);let v=value(Q[a],T[i]);
 for(let j=0;j<30;j++)if(a!==j){let z=v-value(Q[j],T[i]);ck(z>0n);if(g===null||z<g)g=z;n++}
}
ck(g===BigInt(B.min_gap));
let h=Array(5).fill(0);for(let i=0;i<30;i++)for(let j=i+1;j<30;j++){let q=-1,k=0;for(let c of W){let x=c.charCodeAt(0)-65;if(x!==i&&x!==j)continue;if(x!==q){q=x;k++}}ck(k>=2&&k<=4);h[k]++}
console.log(JSON.stringify({labels:30,length:W.length,strict_comparisons:n,min_gap:String(g),pair_runs:h.slice(2)}));
