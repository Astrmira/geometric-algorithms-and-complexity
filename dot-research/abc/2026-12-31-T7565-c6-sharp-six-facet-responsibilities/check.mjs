// Node 18+, no dependencies. All predicates and coordinates are exact BigInt.
const Z=BigInt, bi=a=>a.map(Z), sgn=x=>x<0n?-1:x>0n?1:0;
function fail(s){throw Error(s)}
let assertions=0;
function ok(b,s){assertions++;if(!b)fail(s)}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const sub=(a,b)=>a.map((x,i)=>x-b[i]);
function* comb(n,k,l=0,arr=[]){if(!k){yield arr;return}for(let i=l;i<=n-k;i++)yield*comb(n,k-1,i+1,[...arr,i]);}
const key=(a,b)=>a<b?a+","+b:b+","+a;
function det3(a,b,c){return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])}
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function det4(a,b,c,d){let f=0n;for(let j=0;j<4;j++){const r=[b,c,d].map(p=>p.filter((_,i)=>i!==j));f+=(j%2?-1n:1n)*a[j]*det3(...r)}return f}

function facets3(P){let F=new Map;for(let t of comb(P.length,3)){let rows=t.map(i=>P[i]),q=Array.from({length:4},(_,j)=>(j%2?-1n:1n)*det3(...rows.map(r=>r.filter((_,h)=>h!==j))));if(!q.some(x=>x))continue;
 let zero=[],sgn=0,bad=false;for(let i=0;i<P.length;i++){let v=dot(P[i],q);if(!v)zero.push(i);else if(!sgn)sgn=v<0n?-1:1;else if((v<0n?-1:1)!==sgn){bad=true;break}}
 if(!bad&&sgn)F.set(zero.join(","),zero);
}return [...F.values()]}
function lambda(F,S){return F.reduce((s,f)=>s+Math.max(0,f.filter(i=>S.has(i)).length-1),0)}
const bound=n=>n<=1?0:n===2?2:6*n-12;
function hall(n,F,L){let incidence=Array.from({length:n},()=>[]);F.forEach((f,j)=>f.forEach(i=>incidence[i].push(j)));
 let mate=Array(F.length).fill(-1),copy=[];function aug(i,seen){for(let j of incidence[copy[i]])if(!seen.has(j)){seen.add(j);if(mate[j]===-1||aug(mate[j],seen)){mate[j]=i;return true}}return false}
 let good=true;
 for(let a=0;a<n;a++){for(let x=0;x<Math.max(0,incidence[a].length-L);x++){let j=copy.length;copy.push(a);if(!aug(j,new Set))good=false;}}
 if(!good)return false;let loads=incidence.map(a=>a.length);for(let j=0;j<F.length;j++)loads[mate[j]===-1?F[j][0]:copy[mate[j]]]--;ok(Math.max(...loads)<=L,"invalid matched exemptions");return true}
function base(n){if(n===4)return [[1,1,1],[-1,-1,1],[-1,1,-1],[1,-1,-1]].map(a=>[...bi(a),1n]);
 let q=n-2,r=[];for(let i=0;i<q;i++)r.push([Z(i),Z(i*i)]);
 let sx=r.reduce((s,v)=>s+v[0],0n),sy=r.reduce((s,v)=>s+v[1],0n);
 return [...r.map(([x,y])=>[Z(q)*x-sx,Z(q)*y-sy,0n,1n]),[0n,0n,1n,1n],[0n,0n,-1n,1n]]}
let rec=[],seed=2916354210;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
function subsetCheck(F,S){ok(lambda(F,S)<=bound(S.size),"hereditary violation")}
for(let n of [4,5,6,8,12,13,17]){
 let P=base(n),F=facets3(P),q=100000000n;
 ok(F.length===2*n-4&&F.every(a=>a.length===3),"base not triangulated");
 let A=F.map(([a,b,c])=>[...[0,1,2].map(j=>(q+1n)*(P[a][j]+P[b][j]+P[c][j])),3n*q]),B=[...P,...A],G=facets3(B);
 let E=F.flatMap((f,j)=>f.map((_,s)=>[...f.filter((_,t)=>t!==s),n+j].sort((a,b)=>a-b).join(","))).sort().join(";");
 ok(G.map(f=>f.join(",")).sort().join(";")===E,"stacked actual facets differ from design");
 let U=new Set(P.map((a,i)=>i)),ell=lambda(G,U);ok(ell===6*n-12,"the sharp count");
 let cap6=hall(B.length,G,6),cap5=hall(B.length,G,5);ok(cap6,"six sufficient");if(n>12)ok(!cap5,"five should fail");
 let sub=0;if(B.length<=14){for(let mask=0;mask<2**B.length;mask++){let S=new Set(B.flatMap((_,i)=>mask&(1<<i)?[i]:[]));subsetCheck(G,S);sub++;}}
 if(n<=13){for(let mask=0;mask<2**n;mask++){let S=new Set(P.flatMap((_,i)=>mask&(1<<i)?[i]:[]));subsetCheck(G,S);sub++;}}
 for(let j=0;j<300;j++){let S=new Set(B.flatMap((_,i)=>rand()>>>26<20?[i]:[]));subsetCheck(G,S);sub++}
 rec.push({old_vertices:n,stacked_vertices:B.length,actual_true_facets:G.length,sharp_sum:ell,max_load_6_feasible:cap6,max_load_5_feasible:cap5,hereditary_checks:sub});
}
let cube=[];for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++)cube.push([Z(i),Z(j),Z(k),1n]);
let F=facets3(cube);ok(F.length===6&&F.every(f=>f.length===9),"labelled cube");
for(let z=0;z<=3;z++)for(let a of comb(cube.length,z))subsetCheck(F,new Set(a));
for(let i=0;i<2000;i++){let S=new Set(cube.flatMap((_,i)=>rand()>>>26<45?[i]:[]));subsetCheck(F,S)}
ok(hall(cube.length,F,6),"edge-interior cube Hall");for(let x of rec)console.log(JSON.stringify(x));console.log(JSON.stringify({labelled_cube_sites:27,all_assertions:assertions}));
