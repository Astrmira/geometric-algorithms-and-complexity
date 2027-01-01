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


const A=(q,m)=>{if(!q)throw Error(m||"assert")},key=(a,b)=>a<b?a+","+b:b+","+a;
let out={stocks:0,graphs:0,blocks:0,bridges:0,maxRank:0,maxChain:0,pureCycles:0,coreMarks:0,chains:0,chainVertices:0,gateRows:0,noMinChecks:0,tripleChecks:0,filterPools:0,stationQueries:0,stationTopK:0,stationDistanceEvals:0,stationTieOrders:0,externalQueries:0,externalTopK:0,externalDistanceEvals:0,externalAnchorEvals:0,externalStops:0,externalGapCertificates:0,externalAdditiveChecks:0,externalBandChecks:0,longCycle:[]};
function core(C,adj,beta){let K=C.filter(v=>adj[v].length>=3);if(!K.length){A(beta===1,"pure cycle rank");K=[C[0]];out.pureCycles++;}let mark=new Set(K),seen=new Set(),paths=[],all=[];
for(let a of K)for(let b of adj[a])if(!seen.has(key(a,b))){let q=[a,b];seen.add(key(a,b));while(!mark.has(q.at(-1))){let v=q.at(-1),u=q.at(-2);A(adj[v].length===2,"degree 2");let w=adj[v].find(x=>x!==u);A(!seen.has(key(v,w)),"unused path edge");seen.add(key(v,w));q.push(w);}all.push(q);if(q.length>2)paths.push(q);}
A(seen.size===C.reduce((m,v)=>m+adj[v].length,0)/2&&all.length===beta+K.length-1,"kernel edge identity");let L=paths.flatMap(q=>q.slice(1,-1));A(L.length===C.length-K.length&&new Set(L).size===L.length,"interior partition");A(beta===1?K.length===1&&paths.length===1:K.length<=2*beta-2&&paths.length<=3*beta-3,"rank paths");
out.coreMarks+=K.length;out.chains+=paths.length;out.chainVertices+=L.length;out.maxChain=Math.max(out.maxChain,...paths.map(q=>q.length-2));return{K,paths};}
function cmp(a,b){return a.d-b.d||a.v-b.v}
function stream(P,t,g,H,co){
 let segs=co.K.filter(v=>H.has(v)).map(v=>[v]);for(let q0 of co.paths){let q=q0.slice(1,-1),j=q.indexOf(g);if(j<0)segs.push(q.filter(v=>H.has(v)));else{segs.push(q.slice(0,j).filter(v=>H.has(v)));if(H.has(g))segs.push([g]);segs.push(q.slice(j+1).filter(v=>H.has(v)));}}segs=segs.filter(s=>s.length).map(v=>({v,l:0,r:v.length-1}));
 A(segs.reduce((m,s)=>m+s.v.length,0)===H.size,"filtered partition");
 let heap=[],ev=0,pushed=new Set();
 function push(i,j){let v=segs[i].v[j];A(!pushed.has(v),"once distance exposure");pushed.add(v);let e={i,j,v,d:d2(P,v,t)};ev++;heap.push(e);for(let k=heap.length-1;k;){let p=(k-1)>>1;if(cmp(heap[p],heap[k])<=0)break;[heap[p],heap[k]]=[heap[k],heap[p]];k=p;}}
 function pop(){A(heap.length,"pop empty");let e=heap[0],v=heap.pop();if(heap.length){heap[0]=v;for(let k=0;;){let l=2*k+1,r=l+1,b=k;if(l<heap.length&&cmp(heap[l],heap[b])<0)b=l;if(r<heap.length&&cmp(heap[r],heap[b])<0)b=r;if(b===k)break;[heap[k],heap[b]]=[heap[b],heap[k]];k=b;}}
 let S=segs[e.i];A(e.j===S.l||e.j===S.r,"extreme pop");if(e.j===S.l){S.l++;if(S.l<S.r)push(e.i,S.l);}else{S.r--;if(S.l<S.r)push(e.i,S.r);}return e;}
 for(let i=0;i<segs.length;i++){push(i,segs[i].l);if(segs[i].r>0)push(i,segs[i].r);}
 return{peek:()=>heap[0],pop,evals:()=>ev,initial:ev};
}
function gtSum(a,b,c){a=BigInt(a);b=BigInt(b);c=BigInt(c);return a>b+c&&(a-b-c)*(a-b-c)>4n*b*c;}
function check(P,G,long=false){let n=P.length,N=prepare(P),m=G.reduce((s,e)=>s|N.cover[N.E.findIndex(f=>key(...f)===key(...e))],0n);A(m===N.all,"nav");
let bridges=G.filter((e,i)=>new Set(comp(n,G.filter((_,j)=>j!==i))).size>1),BC=bridges.map(e=>({e,part:comp(n,G.filter(f=>f!==e))})),internal=G.filter(e=>!bridges.includes(e)),part=comp(n,internal),CS=[...new Set(part)].map(k=>part.map((v,i)=>v===k?i:-1).filter(i=>i>=0));out.graphs++;out.bridges+=bridges.length;
for(let C of CS){if(C.length<2)continue;out.blocks++;let adj=Object.fromEntries(C.map(v=>[v,internal.filter(e=>e.includes(v)).map(e=>e.find(w=>w!==v))])),beta=C.reduce((m,v)=>m+adj[v].length,0)/2-C.length+1,co=core(C,adj,beta),ng=beta===1?6:8*beta-5;out.maxRank=Math.max(out.maxRank,beta);let gs=[];
for(let t=0;t<n;t++){let g=C.includes(t)?t:null;if(g===null){let ex=BC.filter(({e,part})=>e.filter(v=>C.includes(v)).length===1&&part[t]!==part[e.find(v=>C.includes(v))]);A(ex.length===1,"unique gate");g=ex[0].e.find(v=>C.includes(v));}gs[t]=g;
for(let v of C)if(v!==g){A(d2(P,g,t)<d2(P,v,t)&&adj[v].some(w=>d2(P,w,t)<d2(P,v,t)),"gate strict");out.gateRows++;}
for(let q of co.paths){let p=q.indexOf(g),f=q.map(v=>d2(P,v,t));for(let j=1;j+1<q.length;j++)if(q[j]!==g){A(f[j]>Math.min(f[j-1],f[j+1]),"no weak local min");out.noMinChecks++;}
if(!long)for(let i=0;i<q.length;i++)for(let j=i+1;j<q.length;j++)for(let k=j+1;k<q.length;k++)if(!(p>i&&p<k)&&q[j]!==g){A(f[j]>Math.min(f[i],f[k]),"strict interval valley exclusion");out.tripleChecks++;}
else for(let z=0;z<10;z++){let [i,j,k]=[rand(q.length),rand(q.length),rand(q.length)].sort((a,b)=>a-b);if(i<j&&j<k&&!(p>i&&p<k)&&q[j]!==g){A(f[j]>Math.min(f[i],f[k]),"sample interval");out.tripleChecks++;}}
}
}
for(let z=0;z<(long?18:7);z++){let H=new Set(C.filter(v=>rand(z%3+2)));if(!H.size)H.add(C[rand(C.length)]);out.filterPools++;
for(let t=0;t<n;t++){let g=gs[t],st=stream(P,t,g,H,co),exact=[...H].map(v=>({v,d:d2(P,v,t)})).sort(cmp),k=1+rand(H.size),ans=[];A(st.initial<=ng&&st.initial<=H.size,"initial rank eval");
for(let i=0;i<k;i++){let e=st.pop();A(e.v===exact[i].v&&e.d===exact[i].d,"exact filtered station top-k");ans.push(e);if(i&&e.d===exact[i-1].d)out.stationTieOrders++;}
A(st.evals()<=ng+k&&st.evals()<=H.size,"station eval cap");out.stationQueries++;out.stationTopK+=k;out.stationDistanceEvals+=st.evals();
}
for(let w=0;w<(long?16:5);w++){let anchor=rand(n),qq=[P[anchor][0]+rand(41)-20,P[anchor][1]+rand(41)-20],J=P.concat([qq]),delta=d2(J,anchor,n),k=1+rand(H.size),aexact=[...H].map(v=>({v,d:d2(P,v,anchor)})).sort(cmp),qexact=[...H].map(v=>({v,d:d2(J,v,n)})).sort(cmp);
 let st=stream(P,anchor,gs[anchor],H,co),Q=[],m=0,tau;
 for(let i=0;i<k;i++){let a=st.pop();A(a.v===aexact[i].v,"anchor order");let qd=d2(J,a.v,n);A(!gtSum(qd,qexact[i].d,4*delta),"external additive rank");out.externalAdditiveChecks++;Q.push({v:a.v,d:qd});m++;}
 Q.sort(cmp);tau=Q[k-1].d;
 if(k<aexact.length&&gtSum(aexact[k].d,aexact[k-1].d,4*delta)){A(aexact.slice(0,k).map(x=>x.v).sort((a,b)=>a-b).join(",")===qexact.slice(0,k).map(x=>x.v).sort((a,b)=>a-b).join(","),"certified exact top-k set");out.externalGapCertificates++;}
 while(st.peek()){let a=st.peek();if(gtSum(a.d,delta,tau)){out.externalStops++;break;}a=st.pop();A(a.v===aexact[m].v,"stream continuation");Q.push({v:a.v,d:d2(J,a.v,n)});Q.sort(cmp);Q.pop();tau=Q[k-1].d;m++;}
 A(Q.length===k&&Q.every((a,i)=>a.v===qexact[i].v&&a.d===qexact[i].d),"external exact q top-k");A(m<=aexact.filter(a=>!gtSum(a.d,delta,qexact[k-1].d)).length,"exact adaptive band count");out.externalBandChecks++;
 A(st.evals()<=ng+m&&st.evals()<=H.size,"external anchor cap");out.externalQueries++;out.externalTopK+=k;out.externalDistanceEvals+=m;out.externalAnchorEvals+=st.evals();
 }
}
if(long)out.longCycle.push({n,beta,initialCap:ng,chain:co.paths[0].length-2});
}
}
for(let z=0;z<220;z++){let P=stock(5+z%8,rand),B=prepare(P);out.stocks++;for(let mode=0;mode<3;mode++){let G=sample(P,B,mode);check(P,G);}}
for(let n of [8,17,32,64,128]){let P=Array.from({length:n},(_,i)=>[Math.round(1e6*Math.cos(2*Math.PI*i/n)),Math.round(1e6*Math.sin(2*Math.PI*i/n))]),G=P.map((_,i)=>[i,(i+1)%n]);out.stocks++;check(P,G,true);}
console.log(JSON.stringify(out,null,2));
