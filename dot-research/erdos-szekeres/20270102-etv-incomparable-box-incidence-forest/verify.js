const R={forest_pairs:0,vertices:0,holes:0,box_types:0,cross_support_checks:0,mixed_charge_checks:0}
function asrt(x){if(!x)throw Error("assert")}
function W(E,p){return [p,...E.slice(0,-1).map(x=>x+1)]}
function A(E,p,j){return W(E,p).slice(0,j).concat(E.slice(j))}
function mod(D,v,x){let a=D.slice();a[v-1]=x;return a}
function key(x){return x.join(",")}
function valid(D,p,q){return D.length===q&&D.every((x,i)=>x>=0&&x<=p&&(!i||D[i-1]>=x))}
let st=8324,nd=()=>((st=(Math.imul(st,1664525)+1013904223)>>>0)/2**32)
function tree(p,q,kind){let d=Array.from({length:q-3},()=>1+Math.floor(nd()*(p-2))).sort((a,b)=>b-a),D=[kind?p-2:p-1,...d,kind?1:0,0],V=[{D,c:0,inc:[]}],H=[],used=new Set();while(V.length<6){let ops=[];for(let i=0;i<V.length;i++)for(let c=2;c<q-1;c++){if(used.has(c)||V[i].c&&Math.abs(V[i].c-c)<3)continue;for(let w=1;w<=p-2;w++)if(w!==V[i].D[c-1]&&valid(mod(V[i].D,c,w),p-1,q))ops.push([i,c,w])}if(!ops.length)break;let [i,c,w]=ops[Math.floor(nd()*ops.length)],j=V.length;V.push({D:mod(V[i].D,c,w),c,inc:[c]});V[i].inc.push(c);H.push(A(V[i].D,p,c));used.add(c)}return {V,H}}
function box(K){let lo=K.V[0].D.map((_,i)=>Math.min(...K.V.map(x=>x.D[i]))),hi=lo.map((_,i)=>Math.max(...K.V.map(x=>x.D[i])));return {lo,hi}}
function types(B){let a=[];function f(x){if(x.length===B.lo.length){a.push(x);return}let i=x.length;for(let u=B.lo[i];u<=B.hi[i]&&(!i||u<=x[i-1]);u++)f(x.concat(u))}f([]);return a}
for(let k=0;k<600;k++){let p=4+Math.floor(nd()*4),q=6+Math.floor(nd()*5),C=tree(p,q,0),D=tree(p,q,1),bc=box(C),bd=box(D);asrt(bc.lo[0]>bd.hi[0]&&bc.hi[q-2]<bd.lo[q-2]);let seen=new Set(),charges=new Set();for(let [K,L,B] of [[C,D,bc],[D,C,bd]]){let H=new Set(L.H.map(key));for(let X of types(B)){asrt(!seen.has(key(X)));seen.add(key(X));for(let j=1;j<q;j++){asrt(!H.has(key(A(X,p,j))));R.cross_support_checks++}R.box_types++}for(let {D,inc} of K.V)for(let i=0;i<inc.length;i++)for(let j=i+1;j<inc.length;j++){let a=inc[i]-1,b=inc[j]-1;for(let x=B.lo[a];x<=B.hi[a];x++)if(x!==D[a])for(let y=B.lo[b];y<=B.hi[b];y++)if(y!==D[b]){let G=mod(mod(D,a+1,x),b+1,y);if(valid(G,p-1,q)){asrt(!charges.has(key(G)));charges.add(key(G));R.mixed_charge_checks++}}}R.vertices+=K.V.length;R.holes+=K.H.length}R.forest_pairs++}
console.log(JSON.stringify(R))

