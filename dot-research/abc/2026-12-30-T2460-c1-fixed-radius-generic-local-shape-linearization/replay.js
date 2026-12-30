"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));


const comb=(n,k)=>{let a=[];function f(s,I){if(I.length===k){a.push(I);return}for(let i=s;i<=n-(k-I.length);i++)f(i+1,[...I,i])}f(0,[]);return a};
function det(M){if(M.length===1)return M[0][0];return M[0].reduce((s,x,j)=>s.add(x.mul(det(M.slice(1).map(r=>r.filter((_,k)=>k!==j)))).mul(j%2?-1:1)),q(0))}
function solve(M,b){let D=det(M);assert(!D.eq(0),'nonnull solve');return range(M.length).map(j=>det(M.map((r,i)=>r.map((x,k)=>k===j?b[i]:x))).div(D))}
function normals(rows){return range(4).map(k=>det(rows.map(r=>r.filter((_,j)=>j!==k))).mul(k%2?-1:1))}
let result={models:[],stockLabels:0,genericDetChecks:0,halfspaceExtremeRays:0,halfspaceMasks:0,halfspaceBoundaryAssignments:0,physicalQueries:0,physicalPowerChecks:0,actualDistinctMasks:0,containedMasks:0,closedExactBoundary:0,limitingTripleZeros:0,limitingZeroLabels:0,actualSignsAtLimitingZeros:0,shrinkingRadiiQueries:0,normalQueries:0,largeTangentialQueries:0,actualNetProfiles:[],finiteScaleOutside:[],finiteScaleOutsideCount:0};
function model(name,k1,k2,R,point){let Q=(p,sg)=>q(1).sub(R.mul(k1).mul(sg)).mul(p[0].pow(2)).add(q(1).sub(R.mul(k2).mul(sg)).mul(p[1].pow(2)));
 let P=[],seed=773;function rng(){seed=(1664525*seed+1013904223)>>>0;return seed}
 for(let a=0;a<10000&&P.length<10;a++){let p=v((rng()%19)-9,(rng()%23)-11),I=P.length;if(P.some(z=>vecEq(p,z)))continue;let arr=[...P,p];if(comb(I,2).some(J=>det([...J,I].map(i=>[q(1),...arr[i]])).eq(0)))continue;if([1,-1].some(sg=>comb(I,3).some(J=>det([...J,I].map(i=>[q(1),...arr[i],Q(arr[i],sg)])).eq(0))))continue;P.push(p)}assert(P.length===10);
 let banks=[];for(let sg of [1,-1]){let rows=P.map(p=>[q(1),...p,Q(p,sg)]);for(let I of comb(P.length,4)){assert(!det(I.map(i=>rows[i])).eq(0));result.genericDetChecks++}
 let bank=new Set();for(let I of comb(P.length,3)){let n=normals(I.map(i=>rows[i]));assert(norm(n).cmp(0)>0);let gs=rows.map(r=>dot(r,n).cmp(0));assert(gs.filter(x=>x===0).length===3);for(let sign of [-1,1]){result.halfspaceExtremeRays++;for(let ass=0;ass<8;ass++){let bit=0,mask=gs.reduce((m,x,i)=>m|(x===0?((ass>>(bit++))&1)*2**i:(x*sign<0?2**i:0)),0);bank.add(mask);result.halfspaceBoundaryAssignments++}}}assert(bank.size===2*(1+9+36+84),'central arrangement maximal region count');banks.push(bank);result.halfspaceMasks+=bank.size}
 let union=new Set([...banks[0],...banks[1]]),actual=new Set(),minMargin=[0,0];let count0=result.containedMasks;
 for(let bits of [48,80,160]){let e=dyad(bits),S=P.map(p=>point(e.mul(p[0]),e.mul(p[1]))),queries=[];
 for(let sg of [1,-1])for(let I of comb(P.length,3)){let [C,L,M]=solve(I.map(i=>[q(1),...P[i]]),I.map(i=>Q(P[i],sg).neg())),lim=P.map(p=>Q(p,sg).add(C).add(L.mul(p[0])).add(M.mul(p[1])));assert(lim.filter(x=>x.eq(0)).length===3,'triple limit exactly zero');for(let i of I)assert(lim[i].eq(0));result.limitingTripleZeros++;result.limitingZeroLabels+=3;let a=L.neg().div(2),b=M.neg().div(2);for(let shrink of [false,true]){let rr=shrink?R.add(e.div(7)):R,delta=C.sub(a.pow(2)).sub(b.pow(2)).div(rr.mul(2).mul(sg)),c=v(e.mul(a),e.mul(b),rr.mul(sg).add(e.pow(2).mul(delta)));queries.push({c,r:rr,lim,I,tag:'normal',shrink})}}
 for(let u of [-2,-1,0,1,2])for(let v0 of [-2,-1,0,1,2]){if(u===0&&v0===0)continue;let ss=q(u,2),tt=q(v0,2),D=q(1).add(ss.pow(2)).add(tt.pow(2)),n=v(ss.mul(2).div(D),tt.mul(2).div(D),q(1).sub(ss.pow(2)).sub(tt.pow(2)).div(D));assert(norm(n).eq(1));for(let offset of [-7,-1,0,1,7])for(let shrink of [false,true]){let rr=shrink?R.sub(e.div(5)):R,c=scale(n,rr.add(e.mul(offset)));queries.push({c,r:rr,tag:'large',shrink})}}
 for(let i=0;i<P.length;i++){queries.push({c:add(S[i],v(R,0,0)),r:R,tag:'large',shrink:false});queries.push({c:add(S[i],v(0,0,R)),r:R,tag:'normal',shrink:false})}
 for(let t of queries){if(t.shrink)result.shrinkingRadiiQueries++;let g=S.map(p=>d2(p,t.c).sub(t.r.pow(2)));if(t.lim)for(let i of t.I){if(g[i].cmp(0)!==0)result.actualSignsAtLimitingZeros++}for(let closed of [false,true]){result.physicalQueries++;result.physicalPowerChecks+=P.length;let mask=g.reduce((s,x,i)=>s|((closed?x.cmp(0)<=0:x.cmp(0)<0)?2**i:0),0);if(t.tag==='normal')result.normalQueries++;else result.largeTangentialQueries++;if(closed)result.closedExactBoundary+=g.filter(x=>x.eq(0)).length;if(!union.has(mask)){assert(name==='near_umbilic_graph'&&bits===48,'unexpected outside '+name+' bits='+bits+' tag='+t.tag);result.finiteScaleOutsideCount++;if(result.finiteScaleOutside.length<4)result.finiteScaleOutside.push({model:name,bits,tag:t.tag,shrinking:t.shrink,closed,mask,center:t.c.map(x=>x.str()),radius:t.r.str()});continue}result.containedMasks++;actual.add(mask)}}
 }
 let profile={};for(let k of [2,4,6,8]){let all=[...actual].filter(m=>m.toString(2).replace(/0/g,'').length>=k),best=P.length;for(let z=0;z<2**P.length;z++){let w=z.toString(2).replace(/0/g,'').length;if(w<best&&all.every(m=>(m&z)!==0))best=w}profile[k]=best}
 result.actualNetProfiles.push({name,profile});result.models.push({name,R:R.str(),fixedLiftMasks:union.size,actualMasks:actual.size,containedChecks:result.containedMasks-count0});result.stockLabels+=P.length;result.actualDistinctMasks+=actual.size;
}
function graph(k1,k2){return (x,y)=>v(x,y,k1.mul(x.pow(2)).add(k2.mul(y.pow(2))).div(2).add(x.pow(3).div(17)).sub(x.pow(2).mul(y).div(31)).add(y.pow(4).div(7)))}
model('nonumbilic_focal_graph',q(2),q(1,3),q(1,2),graph(q(2),q(1,3)));
model('nonfocal_saddle',q(1),q(-2),q(3,2),graph(q(1),q(-2)));
model('near_umbilic_graph',q(1),q(1).sub(dyad(48)),q(1),graph(q(1),q(1).sub(dyad(48))));
model('true_circular_cylinder',q(1),q(0),q(1),(X,Y)=>{let s=X.div(2),D=q(1).add(s.pow(2));let p=v(s.mul(2).div(D),Y,s.pow(2).mul(2).div(D));assert(p[0].pow(2).add(p[2].sub(1).pow(2)).eq(1));return p});
assert(result.closedExactBoundary>0&&result.actualSignsAtLimitingZeros>0&&result.shrinkingRadiiQueries>0);console.log(JSON.stringify(result,null,2));
