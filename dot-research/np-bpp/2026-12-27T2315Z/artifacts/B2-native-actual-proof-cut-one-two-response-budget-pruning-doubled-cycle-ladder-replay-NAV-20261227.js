// NAV exact cut-one support oracle independent replay; run Node >=18.
// No historical raw stock. All test systems and physical controls generated here.
const mod=(x,q)=>((x%q)+q)%q;
function inv(x,q){for(let i=1;i<q;i++)if(mod(x*i,q)===1)return i;throw Error('inv')}
function rr(A,b,q,n){let M=A.map((r,i)=>[...r,...(b?[b[i]]:[])]),p=[],j=0;
 for(let k=0;k<n&&j<M.length;k++){let i=M.findIndex((r,ii)=>ii>=j&&r[k]!==0);if(i<0)continue;[M[i],M[j]]=[M[j],M[i]];let u=inv(M[j][k],q);M[j]=M[j].map(x=>mod(x*u,q));for(let l=0;l<M.length;l++)if(l!==j&&M[l][k]){let c=M[l][k];M[l]=M[l].map((x,s)=>mod(x-c*M[j][s],q))}p.push(k);j++;}
 if(b&&M.some(r=>r.slice(0,n).every(x=>!x)&&r[n]))return null;
 let x=Array(n).fill(0);if(b)p.forEach((k,i)=>x[k]=M[i][n]);let K=[];for(let k=0;k<n;k++)if(!p.includes(k)){let v=Array(n).fill(0);v[k]=1;p.forEach((l,i)=>v[l]=mod(-M[i][k],q));K.push(v)}
 return {x,K,rank:p.length};
}
function make(V,g,p,q){const d=V[0].length,n=V.length,all=Array.from({length:n},(_,i)=>i);
 const rows=S=>Array.from({length:d},(_,j)=>S.map(i=>V[i][j]));
 const rank=S=>rr(rows(S),null,q,S.length).rank;
 const rt=rank(all);
 const lam=S=>rank(S)+rank(all.filter(i=>!S.includes(i)))-rt;
 const sum=(S,c)=>Array.from({length:d},(_,j)=>mod(S.reduce((v,i,k)=>v+V[i][j]*c[k],0),q));
 const same=(a,b)=>a.every((x,i)=>x===b[i]);
 const w=S=>{let T=all.filter(i=>!S.includes(i));if(lam(S)===0)return null;let K=rr(Array.from({length:d},(_,j)=>[...S.map(i=>V[i][j]),...T.map(i=>mod(-V[i][j],q))]),null,q,n).K;for(let k of K){let z=sum(S,k.slice(0,S.length));if(z.some(x=>x))return z}throw Error('w');};
 let greedy=()=>{let L=all.map(i=>({S:[i]}));while(L.length>1){let z=null;for(let i=0;i<L.length&&!z;i++)for(let j=i+1;j<L.length;j++)if(lam([...L[i].S,...L[j].S])<=1){z=[i,j];break}if(!z)return null;let [i,j]=z,A=L[i],B=L[j];L=L.filter((_,k)=>k!==i&&k!==j);L.push({S:[...A.S,...B.S],A,B})}return L[0]};
 function exhaustiveMerge(L){if(L.length===1)return true;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){let S=[...L[i],...L[j]];if(lam(S)<=1&&exhaustiveMerge([...L.filter((_,k)=>k!==i&&k!==j),S]))return true}return false}
 let T=greedy();return{d,n,all,lam,sum,same,w,T,exhaustiveMerge,rank:rt};
}
function main(){
let stat={systems:0,width1:0,reject:0,rootchecks:0,nodechecks:0,gridcases:0,gridfails:0,greedychecks:0,control:[]};
function test(V,g,p,q,checkGreedy=false,checkNode=true){let {d,n,all,lam,sum,same,w,T,exhaustiveMerge}=make(V,g,p,q);stat.systems++;if(checkGreedy){stat.greedychecks++;if(!!T!==exhaustiveMerge(all.map(i=>[i])))throw Error('merge')};if(!T){stat.reject++;return null}stat.width1++;
 const zero=Array(d).fill(0),inf=Infinity;
 function brute(S,ws){let M0=inf,M=Array(q).fill(inf),c=Array(S.length).fill(0);function rec(i){if(i===S.length){let z=sum(S,c),r=mod(S.reduce((a,e,j)=>a+g[e]*c[j],0),q),cost=S.reduce((a,e,j)=>a+(c[j]?p[e]:0),0);if(same(z,zero)&&r!==0)M0=Math.min(M0,cost);if(ws&&same(z,ws))M[r]=Math.min(M[r],cost);return}for(let a=0;a<q;a++){c[i]=a;rec(i+1)}}rec(0);return{M0,M}}
 function solve(T){let ws=w(T.S),A1=null,B=[];
 if(!T.A){let i=T.S[0];if(V[i].every(x=>!x)&&g[i])A1={cost:p[i],r:1,c:[inv(g[i],q)]};if(ws){for(let a=1;a<q;a++)if(same(V[i].map(x=>mod(a*x,q)),ws)){B=[{cost:p[i],r:mod(g[i]*a,q),c:[a]}];break}}}
 else {
 let L=solve(T.A),R=solve(T.B);
 function opts(U,size){let z=[{cost:0,n:zero,r:0,c:Array(size).fill(0),active:false}];if(U.A1)z.push({cost:U.A1.cost,n:zero,r:1,c:U.A1.c,active:true});if(U.ws)for(let b of U.B)z.push({cost:b.cost,n:U.ws,r:b.r,c:b.c,active:true});return z}
 let lo=opts(L,T.A.S.length),ro=opts(R,T.B.S.length);
 function query(u,ban){let best=null;
 for(let l of lo)for(let r of ro){let os=[l,r].filter(x=>x.active),k=os.length,A=Array.from({length:d},(_,j)=>os.map(o=>o.n[j])),sol=rr(A,u,q,k);if(!sol)continue;
 let found=null;function valid(z){if(z.some(x=>!x))return false;if(ban!==null&&mod(os.reduce((x,o,i)=>x+o.r*z[i],0),q)===ban)return false;return true}
 // Complete enumeration only as independent control of the grid.
 for(let a=0;a<q&&!found;a++)for(let b=0;b<(k===2?q:1)&&!found;b++){let z=k===0?[]:k===1?[a]:[a,b];if(valid(z)&&same(Array.from({length:d},(_,j)=>mod(os.reduce((x,o,i)=>x+o.n[j]*z[i],0),q)),u))found=z}
 let grid=null,Q=Math.min(q,4);for(let a=0;a<Q&&!grid;a++)for(let b=0;b<(sol.K.length===2?Q:1)&&!grid;b++){let z=sol.x.map((x,j)=>mod(x+(sol.K[0]?.[j]||0)*a+(sol.K[1]?.[j]||0)*b,q));if(valid(z))grid=z}
 stat.gridcases++;if(!!grid!==!!found){stat.gridfails++;throw Error('grid')}
 if(!grid)continue;let at=0,al=l.active?grid[at++]:0,ar=r.active?grid[at++]:0;
 let out={cost:l.cost+r.cost,r:mod(al*l.r+ar*r.r,q),c:[...l.c.map(x=>mod(x*al,q)),...r.c.map(x=>mod(x*ar,q))]};if(!best||out.cost<best.cost)best=out;
 }return best}
 let a=query(zero,0);if(a){let t=inv(a.r,q);A1={cost:a.cost,r:1,c:a.c.map(x=>mod(x*t,q))}}if(ws){let b=query(ws,null);if(b){B.push(b);let b2=query(ws,b.r);if(b2)B.push(b2)}}}
 if(checkNode){let X=brute(T.S,ws);stat.nodechecks++;if((A1?.cost??inf)!==X.M0)throw Error('A1 mismatch');if(ws)for(let ban=-1;ban<q;ban++){let expected=Math.min(...X.M.map((c,r)=>r===ban?inf:c)),observed=Math.min(...B.filter(a=>a.r!==ban).map(a=>a.cost));if(expected!==observed)throw Error('B mismatch')}}
 for(let a of [A1,...B].filter(Boolean)){if(a.cost!==T.S.reduce((x,i,j)=>x+(a.c[j]?p[i]:0),0)||mod(T.S.reduce((x,i,j)=>x+g[i]*a.c[j],0),q)!==a.r||!same(sum(T.S,a.c),a===A1?zero:ws))throw Error('witness')}
 return {A1,B,ws};
 }
 let root=solve(T);stat.rootchecks++;return root;
}
for(let z=0;z<256;z++){const V=Array.from({length:4},(_,i)=>[(z>>(2*i))&1,(z>>(2*i+1))&1]);for(let gg=0;gg<16;gg++){let g=Array.from({length:4},(_,i)=>(gg>>i)&1);for(let h=0;h<2;h++)test(V,g,h?[0,1,1,2]:[1,1,1,1],2,gg===0&&h===0)}}
let seed=20261227;function rand(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%m}
for(let q of [3,5,7,11])for(let t=0;t<200;t++){let n=4,d=2+(t%2);let V=Array.from({length:n},()=>Array.from({length:d},()=>rand(q))),g=Array.from({length:n},()=>rand(q)),p=Array.from({length:n},()=>rand(5));test(V,g,p,q,true);}
for(let q of [2,3])for(let t=0;t<200;t++){let n=6,d=3;let V=Array.from({length:n},()=>Array.from({length:d},()=>rand(q))),g=Array.from({length:n},()=>rand(q)),p=Array.from({length:n},()=>rand(4));test(V,g,p,q,true);}
let rawcycle=[],rawladder=[];
function physical(rows,d,pins,price){let N=rows.length,occ=Array.from({length:N},()=>[]),seen=new Set;for(let [r,row] of rows.entries()){if(row.length!==3||new Set(row).size!==3||row.some(v=>v<0||v>=N))throw Error('proper');let k=[...row].sort((a,b)=>a-b).join(',');if(seen.has(k))throw Error('distinct');seen.add(k);for(let v of row)occ[v].push(r)}if(occ.some(o=>o.length!==3))throw Error('degree');let vis=new Set([0]),queue=[0];for(let r of queue)for(let v of rows[r])for(let j of occ[v])if(!vis.has(j)){vis.add(j);queue.push(j)}if(vis.size!==N)throw Error('connected');let V=rows.map(row=>Array.from({length:d},(_,v)=>row.includes(v)?1:0)),g=rows.map(row=>1-row.filter(v=>v>=d).reduce((a,v)=>a+pins[v-d],0));return{V,g,price,rows,d,pins}}
for(let t of [3,5,9]){let rows=[],price=[],d=2*t;for(let i=0;i<t;i++){rows.push([2*i,2*i+1,d+i],[2*i,2*i+1,d+(i+1)%t],[2*i+1,2*((i+1)%t),d+i]);price.push(i===0?5:i===t-1?6:4,i===0?5:i===t-1?6:4,4)}let pins=Array(t).fill(0);pins[0]=1;let P=physical(rows,d,pins,price);rawcycle.push(P);for(let q of [2,3,5,11]){let r=test(P.V,P.g,P.price,q,false,false);stat.control.push({t,q,cost:r?.A1?.cost??null,nonzero:r?.A1?.c?.filter(Boolean).length??null});if(r.A1.cost!==10||r.A1.c.filter(Boolean).length!==2)throw Error('cycle optimum')}}
let coreStat=JSON.parse(JSON.stringify(stat));
for(let k of [2,3,5]){let ell=2*k,old=[],d=2*ell+2;
for(let i=0;i<ell;i++){old.push([i,(i+1)%ell],[ell+i,ell+(i+1)%ell],[i,ell+i])}
let [u,v]=old.shift(),a=d-2,b=d-1;let other=[[u,a],[b,v],...old];other.sort((r,s)=>r[0]-s[0]||r[1]-s[1]);let edges=[];for(let i=0,j=0;i<3*(ell+1);i++)edges.push(i===0||i===3?[a,b]:other[j++]);let rows=edges.map((e,i)=>[...e,d+Math.floor(i/3)]),pins=Array(ell+1).fill(0);pins[0]=1;let price=edges.map((_,i)=>i===0||i===3?5:4),P=physical(rows,d,pins,price);
let bounds=edges.map((e,i)=>{let x=e[0],y=e[1],X=edges.map((f,j)=>j!==i&&f.includes(x)?j:-1).filter(j=>j>=0),Y=edges.map((f,j)=>j!==i&&f.includes(y)?j:-1).filter(j=>j>=0),m=Infinity;for(let j of X)for(let h of Y)m=Math.min(m,price[i]+price[j]+(h===j?0:price[h]));return m;});let kept=bounds.map((v,i)=>v<=10?i:-1).filter(i=>i>=0);if(kept.join(',')!=='0,3')throw Error('ladder prune');
let ans=[];for(let q of [2,3,5,11]){let full=make(P.V,P.g,P.price,q);if(full.T)throw Error('ladder prewidth');let r=test(kept.map(i=>P.V[i]),kept.map(i=>P.g[i]),kept.map(i=>P.price[i]),q,false,true);if(r.A1.cost!==10)throw Error('ladder cost');ans.push({q,rank:full.rank,preWidth1:false,postWidth1:true,cost:r.A1.cost})}rawladder.push({...P,kept,bounds,answers:ans});
}
return {coreStat,fullStat:stat,rawcycle,rawladder};
}
if(typeof module!=='undefined'&&require.main===module) console.log(JSON.stringify(main(),null,2));
