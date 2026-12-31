function orient(P,a,b,c){return (P[b][0]-P[a][0])*(P[c][1]-P[a][1])-(P[b][1]-P[a][1])*(P[c][0]-P[a][0]);}
function crossing(P,a,b,c,d){return a!==c&&a!==d&&b!==c&&b!==d&&orient(P,a,b,c)*orient(P,a,b,d)<0&&orient(P,c,d,a)*orient(P,c,d,b)<0;}
function d2(P,a,b){return(P[a][0]-P[b][0])**2+(P[a][1]-P[b][1])**2;}
function seedRand(seed0){let seed=seed0;return n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;};}
function stock(n,rand){let P=[];while(P.length<n){let q=[rand(41)-20,rand(41)-20],k=P.length;if(P.some(p=>p[0]===q[0]&&p[1]===q[1]))continue;P.push(q);let ok=true;for(let a=0;a<k;a++)for(let b=0;b<a;b++)if(!orient(P,a,b,k))ok=false;if(!ok)P.pop();}return P;}

const rand=seedRand(900175);
function comp(n,es){let p=Array.from({length:n},(_,i)=>i);function root(i){while(p[i]!==i)i=p[i];return i;}for(let [a,b]of es){a=root(a);b=root(b);p[a]=b;}return p.map(root);}
function prepare(P){const n=P.length,E=[],rows=[];let all=0n;
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!==t){all|=1n<<BigInt(rows.length);rows.push([s,t]);}
const cover=E.map(e=>rows.reduce((m,[s,t],k)=>e.includes(s)&&d2(P,e[0]===s?e[1]:e[0],t)<d2(P,s,t)?m|1n<<BigInt(k):m,0n));return {E,rows,all,cover};}
function sample(P,B,mode){let order=B.E.map((_,i)=>i);for(let i=order.length-1;i>0;i--){let j=rand(i+1);[order[i],order[j]]=[order[j],order[i]];}
if(mode===0)order.sort((i,j)=>d2(P,...B.E[j])-d2(P,...B.E[i]));
if(mode===1)order.sort((i,j)=>d2(P,...B.E[i])-d2(P,...B.E[j]));
let F=order.slice();for(let e of order){let m=F.filter(f=>f!==e).reduce((q,f)=>q|B.cover[f],0n);if(m===B.all)F=F.filter(f=>f!==e);}
return F.map(i=>B.E[i]);}

let out={stocks:0,graphs:0,blocks:0,bridgeCuts:0,blockRows:0,sublevelSets:0,connectedSets:0,directions:0,treeDirections:0,nonTreeDirections:0,maxRank:0,maxLeaves:0,certTargets:0,maxTargets:0,minExactMax:0,minExactTests:0,minExactHistogram:{},sharpLeafCases:0,sharpExamples:[],intersectionTests:0,rootPathTests:0,leafBound:0,strictImprovingRows:0,examples:[]};
function check(P,G){let n=P.length,N=prepare(P),all=G.reduce((m,e)=>m|N.cover[N.E.findIndex(f=>f[0]===Math.min(...e)&&f[1]===Math.max(...e))],0n);if(all!==N.all)throw Error('not nav');
let bridges=G.filter((e,i)=>new Set(comp(n,G.filter((_,j)=>i!==j))).size>1),BC=bridges.map(e=>({e,part:comp(n,G.filter(f=>f!==e))})),internal=G.filter(e=>!bridges.includes(e)),p=comp(n,internal),blocks=[...new Set(p)].map(k=>p.map((v,i)=>v===k?i:-1).filter(i=>i>=0));
out.graphs++;out.bridgeCuts+=bridges.length;
for(let C of blocks){if(C.length===1)continue;out.blocks++;
let A=C.map(v=>G.filter(e=>e.includes(v)&&e.every(w=>C.includes(w))).map(e=>e.find(w=>w!==v))),q=C.length,adj=new Map(C.map((v,i)=>[v,A[i]])),beta=A.reduce((s,x)=>s+x.length,0)/2-q+1;out.maxRank=Math.max(out.maxRank,beta);
function connected(S){if(!S.size)return true;let a=[...S][0],vis=new Set([a]),todo=[a];for(let i=0;i<todo.length;i++)for(let w of adj.get(todo[i]))if(S.has(w)&&!vis.has(w)){vis.add(w);todo.push(w);}return vis.size===S.size;}
for(let t=0;t<n;t++){
let g=C.includes(t)?t:null;if(g===null){let ex=BC.filter(({e,part})=>e.filter(v=>C.includes(v)).length===1&&part[t]!==part[e.find(v=>C.includes(v))]);if(ex.length!==1)throw Error('gate');g=ex[0].e.find(v=>C.includes(v));}
if(C.some(v=>v!==g&&(d2(P,g,t)>=d2(P,v,t)||!adj.get(v).some(w=>d2(P,w,t)<d2(P,v,t)))))throw Error('block gate');out.blockRows+=q-1;
for(let s of C){let h=d2(P,s,t),S=new Set(C.filter(v=>d2(P,v,t)<h));out.sublevelSets++;if(!connected(S))throw Error('sublevel disconnected');out.connectedSets++;}
}
for(let s of C)for(let u of adj.get(s)){out.directions++;let V=[u],seen=new Set([u]),parent=new Map([[u,null]]);for(let i=0;i<V.length;i++)for(let w of adj.get(V[i]))if(w!==s&&!seen.has(w)){V.push(w);seen.add(w);parent.set(w,V[i]);}
let m=V.reduce((m,v)=>m+adj.get(v).filter(w=>w!==s).length,0)/2;if(m!==V.length-1){out.nonTreeDirections++;continue;}out.treeDirections++;
let leaves=V.filter(v=>!V.some(w=>parent.get(w)===v));if(leaves.some(v=>v===u||!adj.get(s).includes(v))||leaves.length>adj.get(s).length-1||adj.get(s).length>2*beta)throw Error('leaf cap');out.leafBound++;out.maxLeaves=Math.max(out.maxLeaves,leaves.length);
let targets=P.map((_,t)=>t).filter(t=>d2(P,u,t)<d2(P,s,t)),S=targets.map(t=>new Set(C.filter(v=>d2(P,v,t)<d2(P,s,t))));out.strictImprovingRows+=targets.length;let cert=new Set();
if(S.some(T=>!T.has(u)||T.has(s)||[...T].some(w=>!seen.has(w)||w!==u&&!T.has(parent.get(w)))))throw Error('not subtree');
for(let v of leaves){let path=[v];while(path[path.length-1]!==u)path.push(parent.get(path[path.length-1]));path.reverse();let min=Infinity,best=-1;
for(let j=0;j<S.length;j++){let k=path.findIndex(w=>!S[j].has(w));if(k<0)k=path.length;if(path.slice(k).some(w=>S[j].has(w)))throw Error('not prefix');out.rootPathTests+=path.length;if(k<min){min=k;best=j;}}
if(best<0)throw Error('no target');cert.add(best);
}
if(cert.size>leaves.length)throw Error('certificate size');out.certTargets+=cert.size;out.maxTargets=Math.max(out.maxTargets,cert.size);
for(let w of C){let a=S.every(T=>T.has(w)),b=[...cert].every(i=>S[i].has(w));if(a!==b)throw Error('certificate failed');out.intersectionTests++;}
let I=C.filter(w=>!S.every(T=>T.has(w))),best=Infinity,bm=0;for(let z=1;z<1<<targets.length;z++){let k=0;for(let a=0;a<targets.length;a++)if(z>>a&1)k++;if(k>=best)continue;if(I.every(w=>S.some((T,a)=>(z>>a&1)&&!T.has(w)))){best=k;bm=z;}out.minExactTests++;}if(I.length===0)best=1;if(best>cert.size)throw Error('minimum');out.minExactMax=Math.max(out.minExactMax,best);out.minExactHistogram[best]=(out.minExactHistogram[best]||0)+1;if(best===leaves.length){out.sharpLeafCases++;if(best>=2&&out.sharpExamples.length<8)out.sharpExamples.push({P,G,C,s,u,leaves,targets,min:best,chosen:targets.filter((_,i)=>bm>>i&1)});}
 if(cert.size>=3&&out.examples.length<4)out.examples.push({P,G,C,s,u,leaves,targets,cert:[...cert].map(i=>targets[i])});
}
}
}
let W=[[0,0],[20,0],[4,10],[4,-10],[200,0],[22,0],[102,-36],[130,48]],G=[];for(let i=1;i<W.length;i++)G.push([0,i]);G.push([1,2],[1,3],[1,5],[5,6],[6,7],[7,4]);
for(let j=0;j<5;j++){
 let P=W.map(([x,y])=>[1000*x+rand(11)-5,1000*y+rand(11)-5]);let ok=true,ds=new Set();for(let a=0;a<P.length;a++)for(let b=0;b<a;b++){let d=d2(P,a,b);if(ds.has(d))ok=false;ds.add(d);for(let c=0;c<b;c++)if(!orient(P,a,b,c))ok=false;}if(!ok){j--;continue;}
 let T=P.map((_,i)=>i).filter(i=>d2(P,1,i)<d2(P,0,i)),miss=T.map(t=>[2,3,4].filter(v=>d2(P,v,t)>=d2(P,0,t)));if(T.join(',')!=='1,4,5,6,7'||miss.some(a=>a.length>1)||[2,3,4].some(v=>!miss.some(a=>a.includes(v))))throw Error('sharp three witness');
 out.stocks++;check(P,G);if(!out.sharpThree)out.sharpThree=[];out.sharpThree.push({P,G,targets:T,miss});
}
for(let z=0;z<500;z++){let P=stock(5+z%8,rand),B=prepare(P);out.stocks++;for(let mode=0;mode<5;mode++){let G=sample(P,B,mode%3);if(mode>=3){let left=B.E.filter(e=>!G.some(f=>f[0]===e[0]&&f[1]===e[1]));for(let j=0;j<mode-2&&left.length;j++){let i=rand(left.length);G.push(left.splice(i,1)[0]);}}check(P,G);}}
console.log(JSON.stringify(out,null,2));