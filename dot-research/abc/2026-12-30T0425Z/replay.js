
function test(G,useAllS=false,limit=200000){
 let g=G.length,n=g+G.reduce((q,x)=>q+x.length,0),N=n+g,pos=[],O=[],L=[],SE=[],ME=[],forced=[],V=0,H=0;
 for(let i=0;i<g;i++){O[i]={p:V++,pair:[]};let P=[];for(let j=0;j<=G[i].length;j++){pos[H]=V++;P.push(H++);}L.push(P);for(let j=0;j<G[i].length;j++){let e=[P[j],P[j+1]];(G[i][j]==='S'?SE:ME).push(e);if(G[i].slice(j,j+2)==='SS')forced.push([P[j],P[j+2]]);}}
 for(let i=0;i<g;i++)O[i].pair=[L[(i+g-1)%g].at(-1),L[i][0]];
 const key=(a,b)=>a===b?-1:Math.min(a,b)*n+Math.max(a,b),adj=(a,b)=>Math.min(Math.abs(a-b),n-Math.abs(a-b))===1;
 const alt=(a,b,c,d)=>{if(new Set([a,b,c,d]).size<4)return false;let x=(b-a+N)%N,y=(c-a+N)%N,z=(d-a+N)%N;return(y<x)!==(z<x);}
 let mates=new Set(ME.map(([a,b])=>key(a,b))),F=new Map(),E=new Map(),K=new Map(),T=new Map(),vars=0,edges=[];
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(!adj(a,b)||mates.has(key(a,b))){F.set(key(a,b),++vars);E.set(key(a,b),++vars);edges.push([a,b]);}
 for(let s=0;s<n;s++)for(let o=0;o<g;o++)if(!O[o].pair.includes(s)){K.set(s*g+o,++vars);T.set(s*g+o,++vars);}
 let f=(a,b)=>F.get(key(a,b))??0,e=(a,b)=>E.get(key(a,b))??0,k=(s,o)=>K.get(s*g+o)??0,t=(s,o)=>T.get(s*g+o)??0,clauses=[];
 const C=L=>{L=[...new Set(L.filter(x=>x!==0))];if(L.some(x=>L.includes(-x)))return;clauses.push(L);};
 for(let[a,b]of edges){C([-e(a,b),f(a,b)]);for(let i of [a,b])C([-f(a,b),...Array.from({length:n},(_,j)=>e(i,j))]);}
 for(let[a,b]of ME){C([e(a,b)]);for(let o=0;o<g;o++){for(let[p,q]of [[a,b],[b,a]])if(O[o].pair.includes(p)){let r=O[o].pair.find(x=>x!==p);if(f(q,r))C([-f(q,r)]);}}for(let o=0;o<g;o++){if(k(a,o)&&k(b,o))C([-k(a,o),-k(b,o)]);for(let i=0;i<n;i++){if(k(a,o)&&f(i,b))C([-k(a,o),-f(i,b),k(i,o)]);if(k(b,o)&&f(i,a))C([-k(b,o),-f(i,a),k(i,o)]);if(t(a,o)&&e(i,b))C([-t(a,o),-e(i,b),t(i,o)]);if(t(b,o)&&e(i,a))C([-t(b,o),-e(i,a),t(i,o)]);}}for(let i=0;i<n;i++)if(i!==a&&i!==b&&f(i,a)&&f(i,b))C([-f(i,a),-f(i,b)]);for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   if(f(i,a)&&f(b,j))C([-f(i,a),-f(b,j),f(i,j)]);if(f(i,b)&&f(a,j))C([-f(i,b),-f(a,j),f(i,j)]);
   if(e(i,a)&&e(b,j))C([-e(i,a),-e(b,j),e(i,j)]);if(e(i,b)&&e(a,j))C([-e(i,b),-e(a,j),e(i,j)]);
 }}
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)for(let u of [e(a,b),e(c,d)])for(let v of [e(a,d),e(b,c)])C([-e(a,c),-e(b,d),u,v]);
 for(let[a,b]of forced){C([f(a,b)]);C([-e(a,b)]);}
 for(let[a,b]of SE)for(let o=0;o<g;o++)C([k(a,o),k(b,o)]);
 if(useAllS)for(let i=0;i<SE.length;i++)for(let j=i+1;j<SE.length;j++){let[a,b]=SE[i],[c,d]=SE[j];C([f(a,c),f(a,d),f(b,c),f(b,d)]);}
 for(let s=0;s<n;s++)for(let o=0;o<g;o++)if(k(s,o)){
  C([-t(s,o),k(s,o)]);
  C([-k(s,o),t(s,o),...Array.from({length:n},(_,h)=>!O[o].pair.includes(h)?e(s,h):0)]);
  for(let h of O[o].pair){if(f(s,h))C([-f(s,h),k(s,o)]);if(e(s,h))C([-e(s,h),t(s,o)]);}
  for(let[a,b]of edges)if(alt(pos[s],O[o].p,pos[a],pos[b]))C([-t(s,o),-e(a,b),O[o].pair.includes(b)?0:e(s,a),O[o].pair.includes(a)?0:e(s,b)]);
 }
 for(let s=0;s<n;s++)for(let z=s+1;z<n;z++)for(let o=0;o<g;o++)for(let p=0;p<g;p++)if(o!==p&&t(s,o)&&t(z,p)&&alt(pos[s],O[o].p,pos[z],O[p].p)){
  C([-t(s,o),-t(z,p),e(s,z),t(s,p)]);C([-t(s,o),-t(z,p),e(s,z),t(z,o)]);
 }
 // First-interior exterior forced routes for two-S run endpoints
 for(let i=0;i<g;i++){
  let x=G[i],P=L[i];
  if(x==='S'){let s=P[1],z=P[0],o=i,p=(i+1)%g;C([-t(s,o),-t(z,p)]);}
 }
 let nodes=0,model=null,lim=false;
 function rec(A){
  if(model||lim)return;if(++nodes>limit){lim=true;return;}
  while(true){let change=false;for(let L of clauses){let satisfied=false,un=0,last=0;for(let q of L){let v=A[Math.abs(q)];if(v===(q>0?1:-1)){satisfied=true;break;}if(!v){un++;last=q;}}if(satisfied)continue;if(!un)return;if(un===1){A[Math.abs(last)]=last>0?1:-1;change=true;}}if(!change)break;}
  let scores=Array(vars+1).fill(0),all=true;for(let L of clauses){if(L.some(q=>A[Math.abs(q)]===(q>0?1:-1)))continue;all=false;for(let q of L)if(!A[Math.abs(q)])scores[Math.abs(q)]+=1/L.length;}
  if(all){model={E:edges.filter(([a,b])=>A[e(a,b)]===1),F:edges.filter(([a,b])=>A[f(a,b)]===1),R:[...T.entries()].filter(([q,z])=>A[z]===1).map(([q,z])=>[Math.floor(q/g),q%g])};return;}
  let u=1;for(let i=2;i<=vars;i++)if(scores[i]>scores[u])u=i;if(!scores[u])throw Error("missing var");for(let d of [-1,1]){let B=A.slice();B[u]=d;rec(B);}
 }
 rec(Array(vars+1).fill(0));return {G,vars,clauses:clauses.length,nodes,surv:!!model,lim,model};
}
let out=[];for(let a=0;a<=2;a++)for(let b=a;b<=2;b++)for(let c=0;c<=2;c++)if(a+b+c>=3&&a+b+c<=4)out.push(test(["S".repeat(a)+"M"+"S".repeat(b),"S".repeat(c)],true));if(out.some(x=>x.lim))throw Error("incomplete");if(out.filter(x=>x.surv).map(x=>x.G.join("|")).join(",")!=="SMSS|,SSMSS|")throw Error("unexpected survivors");console.log(JSON.stringify(out,null,2));
