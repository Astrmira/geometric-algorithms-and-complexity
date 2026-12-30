"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));


const delta=q(1,4),h=delta.div(4);
const floor=a=>{let z=a.a/a.b;if(a.a<0n&&a.a%a.b!==0n)z--;return z};
function chart(a){let m=0;for(let i=1;i<a.length;i++)if(a[i].abs().cmp(a[m].abs())>0)m=i;let s=a[m].cmp(0),ar=scale(a,q(1).div(a[m].abs()));return {key:m+':'+s+':'+ar.filter((_,i)=>i!==m).map(x=>floor(x.div(h).add(q(1,2))).toString()).join(','),ar}}

let result={stocks:0,totalSites:0,actualBallQueries:0,distinctActualTraces:0,powerChecks:0,hitIncidences:0,chargedIncidences:0,unchargedIncidences:0,unchargedPairChecks:0,rankPrefixChecks:0,chargedPairBoundChecks:0,exactDirectionDiameterChecks:0,exactShellChecks:0,tinyArcUncharged:0,forcedPrefixEvents:0,closedBoundary:0,nontrivialRankL:0};
function leRadical(a,T,S,W){ // a <= sqrt(T)*(sqrt(S)+2delta sqrt(W)), all nonnegative
 if(a.cmp(0)<=0)return true;let K2=delta.pow(2).mul(4).mul(W),U=a.pow(2).sub(T.mul(S.add(K2)));return U.cmp(0)<=0||U.pow(2).cmp(T.pow(2).mul(4).mul(S).mul(K2))<=0
}
function distinct(a){let keys=new Set();return a.every(x=>{let k=x.map(y=>y.str()).join(',');if(keys.has(k))return false;keys.add(k);return true})}
function stock(P,queries,tag){assert(distinct(P),'distinct physical labels');result.stocks++;result.totalSites+=P.length;
 let D=P.map((p,i)=>{let cells=new Map();for(let j=0;j<P.length;j++){if(i===j)continue;let a=sub(P[j],p),ch=chart(a);if(!cells.has(ch.key))cells.set(ch.key,[]);cells.get(ch.key).push({j,T:norm(a),ar:ch.ar})}for(let cell of cells.values()){cell.sort((a,b)=>a.T.cmp(b.T)||a.j-b.j);for(let a of cell)for(let b of cell){assert(d2(a.ar,b.ar).cmp(delta.pow(2).div(4))<=0,'rational chart Lipschitz certificate');result.exactDirectionDiameterChecks++}}return cells});
 let hitSets=new Map(), pairC=new Map(), banks=D.map(c=>new Set([...c.values()].map(a=>a[0].j))), charged=0;
 for(let [c,R2,closed] of queries){result.actualBallQueries++;let gs=P.map(x=>R2.sub(d2(x,c))),H=gs.map(g=>closed?g.cmp(0)>=0:g.cmp(0)>0);result.powerChecks+=P.length;result.closedBoundary+=gs.filter(g=>g.eq(0)).length;let ids=range(P.length).filter(i=>H[i]),key=ids.join(',');if(!hitSets.has(key))hitSets.set(key,{H,ids,banks});if(ids.length<2)continue;
 for(let i of ids){result.hitIncidences++;let ch=[...banks[i]].some(j=>H[j]),W=d2(P[i],c);if(ch)result.chargedIncidences++;else{result.unchargedIncidences++;if(tag==='arc')result.tinyArcUncharged++}
 for(let cell of D[i].values())for(let j=0;j<cell.length;j++){let u=cell[j];if(!H[u.j])continue;let T=u.T,gu=gs[u.j],L=cell[Math.min(2,j)],Q=cell[0];if(!ch){assert(!H[Q.j]);assert(leRadical(gu.add(T),T,Q.T,W),'miss anchor shell');result.unchargedPairChecks++;assert(gu.pow(2).cmp(delta.pow(2).mul(4).mul(W).mul(T))<=0,'margin inequality');assert(leRadical(T,T,Q.T,W),'radial difference');result.exactShellChecks++}
 // Every missed prefix label obeys the exact necessary inequality. If the L-th stock point is forced then all preceding anchors hit.
 if(j>=2)result.nontrivialRankL++;
 let forced=!leRadical(gu.add(T),T,L.T,W);
 if(forced){assert(cell.slice(0,Math.min(3,j+1)).every(a=>H[a.j]),'forced closest prefix');result.forcedPrefixEvents++}
 for(let l=0;l<=j;l++){let z=cell[l];if(!H[z.j])assert(leRadical(gu.add(T),T,z.T,W),'all missed prefix labels');result.rankPrefixChecks++}
 }
 }
 }
 for(let {ids} of hitSets.values()){for(let i of ids){if([...banks[i]].some(j=>ids.includes(j)))charged++;for(let j of ids)if(j>i){let k=i+','+j;pairC.set(k,(pairC.get(k)??0)+1)}}}
 let lam=Math.max(0,...pairC.values()),numAnchors=banks.reduce((s,b)=>s+b.size,0);assert(charged<=lam*numAnchors,'distinct traces exact charge bound');result.chargedPairBoundChecks++;result.distinctActualTraces+=hitSets.size;
}
let P=[];for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-1;z<=1;z++){if(((x*x+3*y*y+z+9)%4)!==1)P.push(v(x,y,z))}
let queries=[];for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-1;z<=1;z++){let c=v(q(x,2),q(y,2),q(z,2));for(let a of [q(1,4),q(1),q(9,4),q(4),q(25,4)])queries.push([c,a,false],[c,a,true])}stock(P,queries,'grid');
let P1=[v(0,0,0),v(1,0,0),v(q(1,2),q(-1,100),0),v(q(1,3),q(-1,100),q(1,1000)),v(q(1,4),q(-1,200),q(1,1000)),v(q(3,2),q(1,100),0)];let c1=v(q(1,2),100,0);stock(P1,[[c1,norm(c1).add(q(1,1000)),false],[c1,norm(c1),true]],'special');
let M=q(1n<<160n),arc=[v(0,0,0)];for(let i=1;i<=12;i++){let a=q(i).div(M);arc.push(v(M.mul(2).mul(a).div(q(1).add(a.pow(2))),M.mul(2).mul(a.pow(2)).div(q(1).add(a.pow(2))),0));arc.push(v(i,0,0))}let c2=v(0,M,0);stock(arc,[[c2,M.pow(2).add(q(1,100)),false],[c2,M.pow(2),true]],'arc');
assert(result.unchargedIncidences>0&&result.tinyArcUncharged>0&&result.forcedPrefixEvents>0&&result.closedBoundary>0,'nonvacuous controls');console.log(JSON.stringify(result,null,2));
