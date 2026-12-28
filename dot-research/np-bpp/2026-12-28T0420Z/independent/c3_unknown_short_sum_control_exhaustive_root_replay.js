function main(){
const d=5,space=1<<d;function par(x){let n=0;while(x){x&=x-1;n^=1}return n}
function span(B){let a=[0];for(let x of B)if(!a.includes(x))a=a.concat(a.map(y=>y^x));return a.sort((a,b)=>a-b)}
function subcanon(S){return S.join(",")}
const Subs=new Map([["0",[0]]]);for(let x=1;x<space;x++){let s=span([x]);Subs.set(subcanon(s),s);for(let y=x+1;y<space;y++){s=span([x,y]);Subs.set(subcanon(s),s)}}
function cos(x,U){return Math.min(...U.map(u=>u^x))}
function group(E,U,z){let g=new Map;for(let [ell,c] of E){let q=cos(ell,U);if(!g.has(q))g.set(q,{members:[],rep:ell,c:0,C:0});g.get(q).members.push([ell,c])}
for(let [q,o] of g){for(let [ell,c] of o.members){let b=par((ell^o.rep)&z);if(q===0)o.C+=c*par(ell&z);else{o.C+=b?c:0;o.c+=b?-c:c}}}return [...g].sort((a,b)=>a[1].rep-b[1].rep)}
function structure(G,U,threshold){let H=G.filter(([q,o])=>q&&Math.abs(o.c)>=threshold&&o.c!==0),base=[],parent=H.map((_,i)=>i),fs=[];function root(i){while(parent[i]!==i)i=parent[i];return i}
for(let i=0;i<H.length;i++){let val=H[i][0],found=-1;for(let m=0;m<1<<base.length;m++){let a=0;for(let j=0;j<base.length;j++)if(m>>j&1)a^=H[base[j]][0];if(a===val){found=m;break}}
if(found<0)base.push(i);else{let ids=[i];for(let j=0;j<base.length;j++)if(found>>j&1)ids.push(base[j]);fs.push(ids);for(let j of ids)parent[root(j)]=root(i)}}
let comps=new Map;for(let i=0;i<H.length;i++){let k=root(i);if(!comps.has(k))comps.set(k,[]);comps.get(k).push(i)}
let cs=[...comps.values()].map(ids=>({ids,basis:ids.filter(i=>base.includes(i)),labels:ids.map(i=>H[i][1].rep)})),keep=new Set,light=[];
for(let [q,o] of G)if(q&&o.c)for(let C of cs){let B=C.basis;for(let m=0;m<1<<B.length;m++){let v=0,ids=[];for(let j=0;j<B.length;j++)if(m>>j&1){v^=H[B[j]][0];ids.push(B[j])}if(v===q){keep.add(o.rep);light.push([o.rep,ids.map(i=>H[i][1].rep)]);break}}}
return {H,fs,cs,keep:[...keep].sort((a,b)=>a-b),light,loss:G.filter(([q,o])=>q&&o.c&&!keep.has(o.rep)).reduce((n,[q,o])=>n+Math.abs(o.c),0),max:Math.max(0,...cs.map(c=>c.basis.length))}
}
const supports=[
[[1,3],[2,-2],[3,1],[4,2],[5,1],[6,-1],[8,4],[9,1],[16,-3],[20,2]],
[[1,2],[2,2],[4,-2],[8,-2],[16,1],[3,-1],[7,3],[12,4],[21,-3],[31,1]],
[[1,1],[2,1],[4,1],[8,1],[16,1],[5,-1],[10,-1],[17,-1],[31,3]],
[[2,-4],[3,2],[7,1],[9,3],[12,-2],[13,3],[18,-1],[21,2],[28,-3],[31,1]]
];let counts={subspaces:Subs.size,phases:0,sweeps:0,properW:0,zeroHeavy:0,checks:0,maxWidth:0},witness=null;
for(let E of supports)for(let U of Subs.values()){let seen=new Set;for(let z=0;z<space;z++){let phase=U.map(u=>par(u&z)).join("");if(seen.has(phase))continue;seen.add(phase);counts.phases++;let G=group(E,U,z),ths=[...new Set(G.filter(([q,o])=>q&&o.c).map(([q,o])=>Math.abs(o.c)))];ths.push(1e6);for(let t of ths){counts.sweeps++;let A=structure(G,U,t),gens=[],width=0;let add=ls=>{let g=ls.reduce((s,x)=>s^x,0);if(!U.includes(g))throw Error("outside U");gens.push(g);width=Math.max(width,ls.length)}
for(let [q,o] of G){if(!q){for(let [ell,c] of o.members)add([ell])}else{for(let [ell,c] of o.members)add([ell,o.rep])}}
for(let ids of A.fs)add(ids.map(i=>A.H[i][1].rep));for(let [ell,ids] of A.light)add([ell,...ids]);let W=span(gens);if(!W.every(x=>U.includes(x))||width>Math.max(2,A.max+1))throw Error("gen");counts.maxWidth=Math.max(counts.maxWidth,width);
let G2=group(E,W,z),B=structure(G2,W,t);let key=g=>g.map(([q,o])=>[q===0,o.rep,o.members,o.c,o.C]);if(JSON.stringify(key(G))!==JSON.stringify(key(G2))||JSON.stringify(A.keep)!==JSON.stringify(B.keep)||A.loss!==B.loss||A.max!==B.max||JSON.stringify(A.cs.map(c=>c.labels))!==JSON.stringify(B.cs.map(c=>c.labels)))throw Error("structure");
let reps=A.H.map(x=>x[1].rep);for(let m=0;m<1<<reps.length;m++){let v=0;for(let i=0;i<reps.length;i++)if(m>>i&1)v^=reps[i];if(U.includes(v)!==W.includes(v))throw Error("relation");counts.checks++}
if(!A.H.length)counts.zeroHeavy++;if(W.length<U.length){counts.properW++;if(!witness)witness={U,W,E,z,t,loss:A.loss}}
}}}return {counts,witness}
}
console.log(JSON.stringify(main(),null,2));
