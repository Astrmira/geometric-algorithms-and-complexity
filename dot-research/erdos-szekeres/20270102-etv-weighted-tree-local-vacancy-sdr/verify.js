function asrt(x){if(!x)throw Error("assert")}
function ideals(p,q){let out=[];function r(a,m){if(a.length===q){out.push(a);return}for(let v=0;v<=m;v++)r(a.concat(v),v)}r([],p);return out}
function W(E,p){return [p,...E.slice(0,-1).map(x=>x+1)]}
function A(E,p,j){return W(E,p).slice(0,j).concat(E.slice(j))}
function mod(D,v,s){let a=D.slice();a[v-1]=s;return a}
function key(X){return X.join(",")}
function valid(X,p,q){return X.length===q&&X.every((x,i)=>x>=0&&x<=p&&(!i||X[i-1]>=x))}
function diff(X,Y){let a=[];for(let j=0;j<X.length;j++)for(let u=Y[j]+1;u<=X[j];u++)a.push([u,j+1]);return a}
function inI(u,E,p,j){return u>=E[j-1]+1&&u<=W(E,p)[j-1]}
let st=8231,rand=()=>((st=(Math.imul(st,1664525)+1013904223)>>>0)/2**32),pick=a=>a[Math.floor(rand()*a.length)];
function tree(p,q,max){let D=Array.from({length:q-1},()=>Math.floor(rand()*p)).sort((a,b)=>b-a).concat(0),V=[{D,parent:-1,c:0,kids:[],inc:[]}],H=[],used=new Set();while(V.length<max){let opts=[];for(let i=0;i<V.length;i++){let d=V[i];for(let v=1;v<q;v++){if(used.has(v)||d.c&&Math.abs(v-d.c)<3)continue;let s=[];for(let w=0;w<p;w++)if(w!==d.D[v-1]&&valid(mod(d.D,v,w),p-1,q))s.push(w);if(s.length)opts.push([i,v,s])}}if(!opts.length)break;let [i,v,s]=pick(opts),h={parent:i,c:v,D:A(V[i].D,p,v),kids:[]},k=H.length,n=Math.min(max-V.length,1+Math.floor(rand()*Math.min(4,s.length)));H.push(h);V[i].kids.push(k);V[i].inc.push(k);for(let count=0;count<n;count++){let z=Math.floor(rand()*s.length),w=s.splice(z,1)[0],j=V.length;V.push({D:mod(V[i].D,v,w),parent:k,c:v,kids:[],inc:[k]});h.kids.push(j)}used.add(v)}return {V,H}}

const R={trees:0,synthetic_trials:0,local_conflicts:0,root_cap_required:0,complete_matchings:0,assigned_holes:0,assigned_missing:0,partial_returns:0,unmatched_children_conflicts:0};
for(let k=0;k<1500;k++){let p=3+Math.floor(rand()*5),q=6+Math.floor(rand()*8),B=tree(p,q,5+Math.floor(rand()*8)),{V,H}=B;R.trees++;let mix=new Map(),own=Array.from({length:V.length},()=>[]);for(let i=0;i<V.length;i++){let x=V[i],D=x.D,cuts=x.inc.map(j=>H[j].c);for(let a of cuts)for(let b of cuts)if(a<b)for(let u=0;u<p;u++)if(u!==D[a-1])for(let w=0;w<p;w++)if(w!==D[b-1]){let G=mod(mod(D,a,u),b,w);if(!valid(G,p-1,q))continue;let z=key(G);asrt(!mix.has(z));mix.set(z,i);own[i].push(z)}}
for(let t=0;t<5;t++){R.synthetic_trials++;let tokens=own.map(x=>x.filter(z=>rand()<.35)),match=new Map(),used=new Set(),pending=Array(V.length).fill(false),conflict=false;function assign(i,z){asrt(!match.has(i)&&!used.has(z));match.set(i,z);used.add(z)}
for(let i=V.length-1;i>=0;i--){let x=V[i],free=[];for(let h of x.kids){let L=H[h].kids.filter(k=>pending[k]);if(L.length>1){conflict=true;R.unmatched_children_conflicts++;break}if(L.length){assign(L[0],"h"+h);pending[L[0]]=false}else free.push(h)}if(conflict)break;if(tokens[i].length)assign(i,"m"+tokens[i][0]);else if(free.length)assign(i,"h"+free[0]);else{pending[i]=true;R.partial_returns++}}if(conflict){R.local_conflicts++;continue}if(pending[0]){R.root_cap_required++;continue}asrt(match.size===V.length);for(let [i,z]of match)if(z[0]==="h"){asrt(V[i].inc.includes(+z.slice(1)));R.assigned_holes++}else{asrt(tokens[i].includes(z.slice(1))&&mix.get(z.slice(1))===i);R.assigned_missing++}R.complete_matchings++}}
console.log(JSON.stringify(R))

