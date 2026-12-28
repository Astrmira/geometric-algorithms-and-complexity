function test(p,g){
const MOD=1009,nS=p+g,nT=g,d=nS+p,m=nS+p+nT,vars=[];
for(let i=0;i<nS;i++)vars.push([{leaf:(i*3)%17,alpha:2+i},{leaf:(i*3+1)%17,alpha:5+i}]);
for(let i=0;i<p;i++)vars.push([{row:20+2*i,a1:(i*3+1)%17,a2:40+2*i,alpha:7+i},{row:21+2*i,a1:41+2*i,a2:(i*3+2)%17,alpha:11+i}]);
for(let i=0;i<nT;i++)vars.push([{root:20+2*i,alpha:13+i},{root:50+i,alpha:17+i}]);
// Fixed dense table over actual label IDs, deliberately allows duplicate row/column labels.
function entry(r,c){let x=1+((r*71+c*19+r*c*37+((r+3)*(c+1)**2)%97)%1008);return x}
function valueRow(i,x){return i<nS?x.leaf:x.row}
function colSpec(j){return j<2*p?[nS+(j>>1),j%2===0?"a1":"a2"]:[nS+p+j-2*p,"root"]}
function mod(x){return ((x%MOD)+MOD)%MOD}
function inv(x){let a=1,b=x,e=MOD-2;while(e){if(e&1)a=a*b%MOD;b=b*b%MOD;e>>=1}return a}
function det(A){A=A.map(r=>r.slice());let v=1;for(let j=0;j<A.length;j++){let i=j;while(i<A.length&&!A[i][j])i++;if(i===A.length)return 0;if(i!==j){[A[i],A[j]]=[A[j],A[i]];v=mod(-v)}let q=A[j][j];v=v*q%MOD;q=inv(q);for(let i=j+1;i<A.length;i++){let x=A[i][j]*q%MOD;for(let c=j;c<A.length;c++)A[i][c]=mod(A[i][c]-x*A[j][c])}}return v}
let direct=0,assign=Array(m).fill(0);function enumerate(i,w){if(i===m){let A=Array.from({length:d},(_,r)=>Array.from({length:d},(_,c)=>{let [v,k]=colSpec(c);return entry(valueRow(r,vars[r][assign[r]]),vars[v][assign[v]][k])}));direct=mod(direct+w*det(A));return}for(let a=0;a<2;a++){assign[i]=a;enumerate(i+1,w*vars[i][a].alpha%MOD)}}enumerate(0,1);
// Sum fixed permutation factor graph. Unary and binary table factors are multiplied exactly.
let stats={perms:0,unicyclic:0,trees:0,maxDegree:0};function term(pi){let uni=vars.map(L=>L.map(x=>x.alpha)),edges=new Map,adj=Array.from({length:m},()=>[]);
for(let i=0;i<d;i++){let j=pi[i],[v,k]=colSpec(j);if(i===v){for(let a=0;a<2;a++)uni[i][a]=uni[i][a]*entry(valueRow(i,vars[i][a]),vars[v][a][k])%MOD;continue}
let lo=Math.min(i,v),hi=Math.max(i,v),key=lo+":"+hi;if(!edges.has(key)){edges.set(key,[[1,1],[1,1]]);adj[lo].push(hi);adj[hi].push(lo)}let E=edges.get(key);for(let a=0;a<2;a++)for(let b=0;b<2;b++){let ri=i===lo?a:b,ci=v===lo?a:b;E[a][b]=E[a][b]*entry(valueRow(i,vars[i][ri]),vars[v][ci][k])%MOD}}
let seen=new Set,whole=1;function eVal(i,j,a,b){let lo=Math.min(i,j),hi=Math.max(i,j),E=edges.get(lo+":"+hi);return i===lo?E[a][b]:E[b][a]}
for(let v=0;v<m;v++)if(!seen.has(v)){let comp=[v];seen.add(v);for(let i of comp)for(let j of adj[i])if(!seen.has(j)){seen.add(j);comp.push(j)}let ned=comp.reduce((n,i)=>n+adj[i].length,0)/2;stats.maxDegree=Math.max(stats.maxDegree,...comp.map(i=>adj[i].length));if(ned>comp.length)throw Error("not pseudoforest");
function treeDP(root,par,blocked,extra){let v=uni[root].slice();for(let a=0;a<2;a++)v[a]=v[a]*(extra?.[root]?.[a]??1)%MOD;for(let u of adj[root])if(u!==par&&u!==blocked){let z=treeDP(u,root,blocked,extra);for(let a=0;a<2;a++)v[a]=v[a]*(eVal(root,u,a,0)*z[0]+eVal(root,u,a,1)*z[1])%MOD}return v}
let subtotal=0;if(ned===comp.length-1){stats.trees++;let z=treeDP(v,-1,-1,null);subtotal=mod(z[0]+z[1])}else{stats.unicyclic++;let deg=new Map(comp.map(i=>[i,adj[i].length])),q=comp.filter(i=>deg.get(i)<=1);for(let i of q){deg.set(i,0);for(let j of adj[i])if(deg.get(j)>0){deg.set(j,deg.get(j)-1);if(deg.get(j)===1)q.push(j)}}let c=comp.find(i=>deg.get(i)>=2);if(c===undefined)throw Error("cycle missing");
for(let val=0;val<2;val++){let extra={};for(let j of adj[c])extra[j]=[eVal(j,c,0,val),eVal(j,c,1,val)];let mark=new Set([c]),w=uni[c][val];for(let j of adj[c])if(!mark.has(j)){let list=[j];mark.add(j);for(let i of list)for(let u of adj[i])if(!mark.has(u)){mark.add(u);list.push(u)}let z=treeDP(j,-1,c,extra);w=w*(z[0]+z[1])%MOD}if(mark.size!==comp.length)throw Error("cycle break");subtotal=mod(subtotal+w)}}
whole=whole*subtotal%MOD}return whole}
let expanded=0,pi=[],used=Array(d).fill(false);function perm(sign){if(pi.length===d){stats.perms++;expanded=mod(expanded+sign*term(pi));return}for(let j=0;j<d;j++)if(!used[j]){let invs=pi.filter(k=>k>j).length;pi.push(j);used[j]=true;perm(invs%2?-sign:sign);used[j]=false;pi.pop()}}perm(1);
if(direct!==expanded)throw Error("mismatch "+p+","+g+" "+direct+" "+expanded);return {p,g,d,m,assignments:2**m,direct,expanded,stats}
}function main(){return [test(1,1),test(2,1),test(2,2),test(3,1)]}
console.log(JSON.stringify(main(),null,2));
