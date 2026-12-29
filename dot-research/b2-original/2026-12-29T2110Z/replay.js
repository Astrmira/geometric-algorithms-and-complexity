'use strict';
const chk=(x,s)=>{if(!x)throw Error(s);};
function rng(seed){let state=seed>>>0;return n=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state%n;};}
function shuffle(n,rr){let a=Array.from({length:n},(_,i)=>i);for(let i=0;i<n;i++){let j=i+rr(n-i);[a[i],a[j]]=[a[j],a[i]];}return a;}
function make(m,seed){let N=3*m,rr=rng(seed),A=shuffle(N,rr),B=shuffle(2*N,rr);return Array.from({length:N},(_,i)=>[Math.floor(A[i]/3),m+Math.floor(B[2*i]/3),m+Math.floor(B[2*i+1]/3)]);}
function graph(rows,m){let N=3*m,G=Array.from({length:2*N},()=>[]);
 for(let r=0;r<N;r++){let row=rows[r];chk(row.length===3&&row[0]<m&&row[1]>=m&&row[2]>=m,'given legal cover by colors');for(let u of row){G[u].push(N+r);G[N+r].push(u);}}
 chk(G.every(a=>a.length===3),'degree three');return G;
}
function ball(G,A,r){let d=new Int32Array(G.length);d.fill(-1);let q=[...new Set(A)];for(let x of q)d[x]=0;
 for(let i=0;i<q.length;i++){let x=q[i];if(d[x]===r)continue;for(let v of G[x])if(d[v]===-1){d[v]=d[x]+1;q.push(v);}}return{d,q};
}
function short(rows){let N=rows.length,C=[],map=new Map();
 for(let r=0;r<N;r++){let row=rows[r];for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
   let a=row[i],b=row[j];if(a===b){C.push({len:2,V:[a,N+r],e:[r,i]});continue;}
   let z=a<b?a+','+b:b+','+a,old=map.get(z)||[];
   for(let x of old)if(x.r!==r)C.push({len:4,V:[a,b,N+r,N+x.r],e:[r,i]});
   old.push({r,i,j});map.set(z,old);
 }}
 return C;
}
const named={"m":2000,"seed":2,"radius":6,"cycles":[{"len":2,"V":[5820,8339],"e":[2339,1]},{"len":4,"V":[1643,4884,8344,6517],"e":[2344,0]},{"len":4,"V":[817,3040,9676,8612],"e":[3676,0]},{"len":4,"V":[910,5672,9824,6598],"e":[3824,0]},{"len":2,"V":[5422,11138],"e":[5138,1]},{"len":4,"V":[3889,4666,11460,9368],"e":[5460,1]}],"groups":[{"e":[2339,1],"f":[0,1],"V":[5820,8339,3763,6000],"vars":[5820,3763]},{"e":[2344,0],"f":[1,0],"V":[1643,8344,830,6001],"vars":[1643,830]},{"e":[3676,0],"f":[2,0],"V":[817,9676,1993,6002],"vars":[817,1993]},{"e":[3824,0],"f":[3,0],"V":[910,9824,221,6003],"vars":[910,221]},{"e":[5138,1],"f":[4,1],"V":[5422,11138,4957,6004],"vars":[5422,4957]},{"e":[5460,1],"f":[7,1],"V":[3889,11460,2317,6007],"vars":[3889,2317]}]};
let F={...named,rows:make(named.m,named.seed)};
F.G=graph(F.rows,F.m);
chk(JSON.stringify(short(F.rows))===JSON.stringify(F.cycles),'literal fixture cycles');
chk(ball(F.G,[0],-1).q.length===2*3*F.m,'initial connected');
for(let i=0;i<F.groups.length;i++){
 let gr=F.groups[i],N=3*F.m,[r,k]=gr.e,[t,h]=gr.f,u=F.rows[r][k],v=F.rows[t][h];
 chk((k===0)===(h===0)&&JSON.stringify(gr.V)===JSON.stringify([u,N+r,v,N+t]),'named same-color group endpoints');
 chk(ball(F.G,[u,N+r],F.radius).d[v]<0&&ball(F.G,[u,N+r],F.radius).d[N+t]<0,'group internal initial far');
 let d=ball(F.G,gr.V,F.radius).d;
 for(let j=i+1;j<F.groups.length;j++)chk(F.groups[j].V.every(w=>d[w]<0),'initial separated groups');
}
let R=F.rows.map(r=>r.slice()),N=3*F.m,G=F.G,checks=[];
for(let i=0;i<F.groups.length;i++){
 let gr=F.groups[i],[r,k]=gr.e,[t,h]=gr.f,u=R[r][k],v=R[t][h];chk(u===gr.vars[0]&&v===gr.vars[1],'distinct group endpoints retained');
 let d=ball(G,[u,N+r],6).d;chk(d[v]<0&&d[N+t]<0,'actual current partner far');
 let before=short(R);chk(before.some(c=>c.V.includes(u)&&c.V.includes(N+r)),'e on current short cycle');chk(!before.some(c=>c.V.includes(v)&&c.V.includes(N+t)),'f outside short cycles');
 [R[r][k],R[t][h]]=[R[t][h],R[r][k]];
 G=graph(R,F.m);let after=short(R);chk(after.length===before.length-1,'one deleted, no new short cycle');
 chk(ball(G,[0],-1).q.length===2*N,'connected after switch');
 checks.push({i,before:before.length,after:after.length,group:gr});
}
chk(short(R).length===0,'final incidence girth >=6');
for(let i=0;i<F.groups.length;i++){let d=ball(G,F.groups[i].V,F.radius).d;for(let j=i+1;j<F.groups.length;j++)chk(F.groups[j].V.every(v=>d[v]<0),'final distinct group separation');}
function defect(rows,Y){let ans=0;for(let row of rows){let j=row.reduce((s,v)=>s+Number(Y.has(v)),0);if(j%2===0)ans++;}return ans;}
const X=Array.from({length:F.m},(_,i)=>i);chk(defect(F.rows,new Set(X))===0&&defect(R,new Set(X))===0,'explicit legal supplied cover preserved');
let rr=rng(91823),predetermined=[],nonzero=0,maximumChange=0,maxq=0;
let componentChecks=0,forestChecks=0,nonforestChecks=0,Brows=0,unbalancedComponents=0,groupPackingChecks=0;
function components(rem,add){
 let changed=new Set([...rem,...add]),parent=new Int32Array(N);parent.fill(-1);for(let u of changed)parent[u]=u;
 function find(u){while(parent[u]!==u){parent[u]=parent[parent[u]];u=parent[u];}return u;}
 function union(a,b){a=find(a);b=find(b);if(a!==b)parent[b]=a;}
 let rows=[];for(let i=0;i<N;i++){let row=R[i],c=row.filter(u=>changed.has(u));if(c.length){for(let j=1;j<c.length;j++)union(c[0],c[j]);rows.push([row,c]);}}
 let M=new Map();for(let u of changed){let k=find(u);if(!M.has(k))M.set(k,{v:0,x:0,y:0,rows:0,edges:0,B:0,D:0,g:new Set()});let o=M.get(k);o.v++;if(u<F.m)o.x++;else o.y++;for(let j=0;j<F.groups.length;j++)if(F.groups[j].vars.includes(u))o.g.add(j);}
 for(let[row,c]of rows){let o=M.get(find(c[0]));o.rows++;o.edges+=c.length;let rem=changed.has(row[0]),a=Number(changed.has(row[1]))+Number(changed.has(row[2]));if(rem&&a===2)o.B++;if((1-Number(rem)+a)%2===0)o.D++;}
 let D=0,sumB=0;for(let o of M.values()){let beta=o.edges-o.v-o.rows+1;chk(beta>=0&&o.edges===3*o.v,'connected support excess');chk(o.D===o.v+2-2*beta+2*o.B,'unbalanced component defect identity');D+=o.D;componentChecks++;if(beta===0){forestChecks++;chk(o.D>=o.v+2,'forest strict profile');}else nonforestChecks++;if(o.x!==o.y)unbalancedComponents++;Brows+=o.B;sumB+=o.B;if(o.v<3)chk(beta===0,'small support girth forest');
  if(o.g.size>=2){groupPackingChecks++;chk(o.g.size*(Math.floor(F.radius/2)+1)<=o.v+o.rows,'disjoint support-ball group packing');}
 }
 chk(D===2*rows.length-3*changed.size+2*sumB,'global neighbor-defect identity');return D;
}
function trial(rem,add){let S=new Set(X);for(let u of rem)S.delete(u);for(let u of add)S.add(u);let changed=new Set([...rem,...add]);let q=F.groups.filter(g=>g.vars.some(x=>changed.has(x))).length;
 let d0=defect(F.rows,S),d1=defect(R,S);chk(Math.abs(d1-d0)<=2*q,'localized defect change');chk(components(rem,add)===d1,'decomposition total');let w=rem.length-add.length;if(w>=0)chk(d1>=3*w,'weight deficit lower');if(q)nonzero++;maxq=Math.max(maxq,q);maximumChange=Math.max(maximumChange,Math.abs(d1-d0));predetermined.push({s:rem.length,d0,d1,q});}
for(let gr of F.groups)for(let u of gr.vars){if(u<F.m)trial([u],[F.m]);else trial([0],[u]);}
for(let j=0;j<250;j++){let k=1+rr(150),a=shuffle(F.m,rr).slice(0,k),b=shuffle(2*F.m,rr).slice(0,k).map(x=>x+F.m);trial(a,b);}
for(let j=0;j<150;j++){let k=1+rr(120),l=rr(k+1),a=shuffle(F.m,rr).slice(0,k),b=shuffle(2*F.m,rr).slice(0,l).map(x=>x+F.m);trial(a,b);}
trial(X,Array.from({length:F.m},(_,i)=>F.m+i));trial(X.slice(0,1500),Array.from({length:900},(_,i)=>F.m+i));
let data={m:F.m,seed:F.seed,initialCycles:F.cycles.length,groups:F.groups.length,finalGirthAtLeast:6,separation:F.radius,predetermined:predetermined.length,componentChecks,forestChecks,nonforestChecks,Brows,unbalancedComponents,groupPackingChecks,nonzero,maxq,maximumChange};

// Independent known-cover affine lift with Berge girth seven from the colored-Moore note.
function affine(p){
 let m=p*(p-1),N=3*m,V=[[[1,0],[1,0]],[[4,1],[9,11]],[[15,8],[5,9]]];
 function mul(x,gg){let a=Math.floor(x/p)+1,b=x%p,[c,d]=gg;return(((a*c)%p)-1)*p+(a*d+b)%p;}
 let rows=[];for(let k=0;k<3;k++)for(let x=0;x<m;x++)rows.push([x,m+mul(x,V[k][0]),2*m+mul(x,V[k][1])]);return{m,N,rows,G:graph(rows,m)};
}
let A=affine(17),girth=Infinity;
for(let root=0;root<A.G.length;root++){
 let d=new Int32Array(A.G.length);d.fill(-1);let par=new Int32Array(A.G.length);par.fill(-1);d[root]=0;let q=[root];
 for(let i=0;i<q.length;i++){let u=q[i];for(let v of A.G[u])if(d[v]<0){d[v]=d[u]+1;par[v]=u;q.push(v);}else if(par[v]!==u&&par[u]!==v)girth=Math.min(girth,d[u]+d[v]+1);}
 chk(q.length===2*A.N,'affine fixture connected');
}
chk(girth===14,'affine incidence exact girth');
let pathChecks=0,maxS=0;
for(let root=0;root<A.m;root++)for(let s=1;2*s<7;s++){
 let V=[root],E=[];
 for(let k=1;k<2*s;k++){
  let u=V.at(-1),r=A.G[u].find(t=>t!==E.at(-1)),row=A.rows[r-A.N],w=row.find(t=>(t<A.m)!==(u<A.m));
  chk(!E.includes(r)&&!V.includes(w),'actual alternating path');
  E.push(r);V.push(w);
 }
 let X=new Set(Array.from({length:A.m},(_,i)=>i)),S=new Set(V);for(let u of V)if(u<A.m)X.delete(u);else X.add(u);
 let d=defect(A.rows,X),neighbors=0,B=0;
 for(let row of A.rows){if(row.some(u=>S.has(u)))neighbors++;if(row.every(u=>S.has(u)))B++;}
 chk(B===0&&d===2*s+2&&d===2*neighbors-3*V.length,'exact sharp alternating path');
 pathChecks++;maxS=Math.max(maxS,s);
}
data.affineSharpPaths={m:A.m,N:A.N,incidenceGirth:girth,girthRootChecks:2*A.N,paths:pathChecks,maxS};
if(typeof console!=='undefined')console.log(JSON.stringify(data));data;