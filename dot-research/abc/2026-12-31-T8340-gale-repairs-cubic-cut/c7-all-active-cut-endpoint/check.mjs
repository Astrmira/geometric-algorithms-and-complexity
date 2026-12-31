function compress(W){return W.filter((x,i)=>i===0||x!==W[i-1])}
function ds(W,n,d){for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let p=-1,r=0;for(let x of W)if(x===a||x===b){if(x!==p)r++;p=x}if(r>d+1)return false}return true}
function words(n,canonical){let W=[],out=[];function rec(used){if(used===(1<<n)-1)out.push(W.slice());for(let x=0;x<n;x++){if(canonical&&!(used&(1<<x))&&x!==Math.floor(Math.log2(used+1)))continue;if(W.at(-1)===x)continue;W.push(x);if(ds(W,n,2))rec(used|(1<<x));W.pop()}}rec(0);return out}
function counts(W,n){let c=Array(n).fill(0);for(let x of W)c[x]++;return c}
function info(P,n){let F=Array(n).fill(-1),L=Array(n).fill(-1);P.forEach((x,i)=>{if(F[x]<0)F[x]=i;L[x]=i});return {F,L,open:P[0],close:P.at(-1)}}
function hall(P,s,n,f=-1,l=-1){let {F,L}=info(P,n),want=[f,l].filter(x=>x>=0),R=new Set(want);if(f>=0&&L.some((v,x)=>F[x]<F[f]&&v>L[f]))return false;if(l>=0&&L.some((v,x)=>F[x]>F[l]&&v<L[l]))return false;if(f===l&&f>=0){if(n===1)return s[f]===1;if(s[f]<2||L[f]!==P.length-1||F[f]!==L[f])return false;}let demand=0;for(let y=0;y<n;y++){demand+=s[y]-1;let avail=L.reduce((a,t,x)=>a+(t<F[y]&&!R.has(x)?1:0),0);if(demand>avail)return false}return true}
function build(P,s,n,f=-1,l=-1){let {F,L}=info(P,n),open=[],avail=[],reservedF=null,reservedL=null,events=0;for(let t=0;t<P.length;t++){let y=P[t];if(F[y]===t){let d=s[y]-1;if(avail.length<d)throw Error("pool");let child=y===f&&y===l?avail.splice(0):y===l?avail.splice(avail.length-d,d):avail.splice(0,d),W=[y];if(y===f&&y===l){for(let j=0;j<child.length;j++){W.push(...child[j].W);if(j<d-1||j===child.length-1)W.push(y)}}else for(let C of child)W.push(...C.W,y);open.push({y,W});}if(L[y]===t){let C=open.pop();if(C.y!==y)throw Error("not laminar");if(y===f)reservedF=C;else if(y===l)reservedL=C;else avail.unshift(C)}}return [...(reservedF?[reservedF]:[]),...avail,...(reservedL?[reservedL]:[])].flatMap(C=>C.W)}
let assertions=0,bank=[];function ck(b,m){assertions++;if(!b)throw Error(m)}
for(let n=1;n<=5;n++){let all=words(n,false),canon=words(n,true),pre=0,countsBanks=0,endpointBanks=0,witnesses=0,actualCompatible=0;
 const Qbank=all.map(Q=>({Q,C:counts(Q,n),f:Q[0],l:Q.at(-1)}));
 let vecs=[];function cv(v,sum){if(v.length===n){vecs.push(v);return}for(let x=1;x<=2*n-1-sum-(n-v.length-1);x++)cv([...v,x],sum+x)}cv([],0);
 for(let P of canon){let sig=new Set(),pairs=new Set();for(let {Q,C,f,l} of Qbank)if(ds(P.concat(Q),n,3)){sig.add(C.join(","));for(let [a,b] of [[f,l],[f,-1],[-1,l]])pairs.add(C.join(",")+":"+a+":"+b);actualCompatible++;}
 for(let s of vecs){let h=hall(P,s,n);ck(h===sig.has(s.join(",")),"hall mismatch "+JSON.stringify({P,s,h}));countsBanks++;
 if(h){let Q=build(P,s,n);ck(ds(Q,n,2)&&ds(P.concat(Q),n,3)&&JSON.stringify(counts(Q,n))===JSON.stringify(s),"construct");witnesses++}
 for(let f=-1;f<n;f++)for(let l=-1;l<n;l++)if(f>=0||l>=0){let h=hall(P,s,n,f,l);ck(h===pairs.has(s.join(",")+":"+f+":"+l),"endpoint hall "+JSON.stringify({P,s,f,l,h}));endpointBanks++;if(h){let Q=build(P,s,n,f,l);ck(ds(Q,n,2)&&ds(P.concat(Q),n,3)&&(f<0||Q[0]===f)&&(l<0||Q.at(-1)===l)&&JSON.stringify(counts(Q,n))===JSON.stringify(s),"endpoint build");witnesses++}}
 }pre++}
 bank.push({n,ds2Canonical:canon.length,allDS2:all.length,countsBanks,endpointBanks,witnesses,actualCompatible})
}
console.log(JSON.stringify({bank,assertions}));
