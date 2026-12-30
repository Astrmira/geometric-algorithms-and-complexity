"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));


const result={stockSites:0,blocks:0,directionRows:0,independentExpansions:0,directionT:"",minimumBlockGap:"",actualBallQueries:0,physicalPowerChecks:0,closedBoundaryPowers:0,nonzeroMagnitudeGroupsMax:0,envelopeChecks:0,adjacentEnvelopeGapChecks:0,exceptionalBlocksMax:0,runMax:0,reconstructedWindowChecks:0,actualDirectionChartChecks:0,easyQueries:0,concentratedQueries:0,weightedWindowSplits:0,turningNegativeCases:0,turningPositiveCases:0};
const z0=v(0,0,0),one=q(1),zero=q(0),e0=v(1,0,0),e1=v(0,1,0),e2=v(0,0,1),min=(a,b)=>a.cmp(b)<=0?a:b;
const dirs=[e0,e1,e2,v(-1,0,0),v(0,-1,0),v(0,0,-1),v(1,q(1,3),q(-1,4)),v(q(-2,3),1,q(1,2)),v(q(1,5),q(-1,7),-1),v(1,dyad(12),0),v(1,dyad(12),dyad(20)),v(q(3,4),q(5,8),1)];
function comb(I,r){let out=[];function f(k,A0){if(A0.length===r){out.push(A0.slice());return}for(let j=k;j<=I.length-(r-A0.length);j++){A0.push(I[j]);f(j+1,A0);A0.pop()}}f(0,[]);return out}
function coeff(V,x){
 let m=V.length,M=range(3).map(j=>V.map(u=>u[j]).concat(x[j])),i=0;
 for(let j=0;j<m;j++){let k=i;while(k<3&&M[k][j].eq(0))k++;if(k===3)return null;[M[i],M[k]]=[M[k],M[i]];let t=M[i][j];for(let h=j;h<=m;h++)M[i][h]=M[i][h].div(t);
 for(let k=0;k<3;k++)if(k!==i){let t=M[k][j];if(t.eq(0))continue;for(let h=j;h<=m;h++)M[k][h]=M[k][h].sub(t.mul(M[i][h]))}i++}
 for(let j=m;j<3;j++)if(!M[j][m].eq(0))return null;let L=range(m).map(i=>M[i][m]);A(vecEq(V.reduce((a,u,i)=>add(a,scale(u,L[i])),z0),x),"exact independent span coefficients");return L
}
let T=q(2);
for(let m of [1,2,3])for(let I of comb(range(dirs.length),m))for(let x of dirs){let L=coeff(I.map(i=>dirs[i]),x);if(L){T=max(T,L.reduce((a,b)=>a.add(b.abs()),zero));result.independentExpansions++}}
T=T.add(2);result.directionT=T.str();let Bstar=q(T.a/T.b+2n).mul(64);result.minimumBlockGap=Bstar.str();result.directionRows=dirs.length;
let P=[],blocks=[],scale0=q(1);
for(let b=0;b<9;b++){
 let factors=b%3===0?[q(1),q(2),q(7),q(100000),q(100000000)]:b%3===1?[q(1),q(3,2),q(2),q(3),q(9),q(11)]:[q(1),q(100),q(10000)];
 let I=[];for(let u of factors)for(let j=0;j<(b%2===0?2:3);j++){
  let d=dirs[(P.length+b+j)%dirs.length],r=scale0.mul(u),x=scale(d,r);P.push({r,d,D:norm(d),x,b});I.push(P.length-1)
 }
 let lo=scale0,hi=scale0.mul(factors[factors.length-1]);if(blocks.length)A(lo.div(blocks[blocks.length-1].hi).cmp(T.mul(32))>0,"literal large between-block gap");
 blocks.push({lo,hi,I});scale0=hi.mul(Bstar)
}
result.stockSites=P.length;result.blocks=blocks.length;
function group(H){
 let V=H.filter(x=>!x.eq(0)).map(x=>x.abs()).sort((a,b)=>b.cmp(a)),G=[];
 while(V.length){let hi=V[0],low=hi.div(T),j=0;while(j<V.length&&V[j].cmp(low)>=0)j++;G.push({lo:V[j-1],hi});V=V.slice(j)}
 A(G.length<=3,"exact greedy H group count");return G;
}
function query(h,C,closed){
 let R2=norm(h).div(4).sub(C);if(R2.cmp(0)<=0)return;
 let H=P.map(p=>dot(h,p.d)),g=P.map(p=>p.r.mul(p.D).add(C.div(p.r))),actual=[];
 for(let i=0;i<P.length;i++){let f=R2.sub(norm(sub(P[i].x,scale(h,q(1,2)))));A(f.eq(P[i].r.mul(H[i].sub(g[i]))),"literal original sphere power vs radial inequality");actual.push(closed?f.cmp(0)>=0:f.cmp(0)>0);result.physicalPowerChecks++;if(f.eq(0)&&closed)result.closedBoundaryPowers++}
 let groups=group(H);result.nonzeroMagnitudeGroupsMax=Math.max(result.nonzeroMagnitudeGroupsMax,groups.length);
 let Z=[],exc=new Set(),mid=0;
 for(let b=0;b<blocks.length;b++){let {lo,hi,I}=blocks[b],env=null;
  if(C.cmp(0)>=0){if(hi.pow(2).cmp(C)<=0)env={side:"low",sign:1,a:C.div(hi),b:C.div(lo).mul(4)};else if(lo.pow(2).cmp(C)>=0)env={side:"high",sign:1,a:lo,b:hi.mul(4)}}
  else{let Q0=C.neg();if(hi.pow(2).cmp(Q0.div(6))<=0)env={side:"low",sign:-1,a:Q0.div(hi.mul(2)),b:Q0.div(lo)};else if(lo.pow(2).cmp(Q0.mul(2))>=0)env={side:"high",sign:1,a:lo.div(2),b:hi.mul(3)}}
  if(!env){exc.add(b);mid++;Z.push(null);continue}
  for(let i of I){A(g[i].cmp(0)===env.sign&&g[i].abs().cmp(env.a)>=0&&g[i].abs().cmp(env.b)<=0,"actual magnitude envelope bounds");result.envelopeChecks++}
  let cross=groups.some(G=>env.a.cmp(G.hi)<=0&&env.b.cmp(G.lo)>=0);if(cross)exc.add(b);
  env.gap=groups.filter(G=>G.hi.cmp(env.a)<0).length;env.idx=b;Z.push(env)
 }
 A(mid<=1,"at most one turning/sign band block");if(mid){if(C.cmp(0)>=0)result.turningPositiveCases++;else result.turningNegativeCases++}
 for(let i=1;i<Z.length;i++)if(Z[i]&&Z[i-1]&&Z[i].side===Z[i-1].side){
  let a=Z[i-1],b=Z[i];A(a.b.mul(T).cmp(b.a)<0||b.b.mul(T).cmp(a.a)<0,"actual disjoint successive envelope magnitude gap >T");result.adjacentEnvelopeGapChecks++;
 }
 for(let G of groups)for(let side of ["low","high"])A(Z.filter(z=>z&&z.side===side&&z.a.cmp(G.hi)<=0&&z.b.cmp(G.lo)>=0).length<=1,"one group intersects at most one block per side");
 A(exc.size<=7,"literal <=7 exceptional annular blocks");result.exceptionalBlocksMax=Math.max(result.exceptionalBlocksMax,exc.size);
 let runs=[],last=null;
 for(let b=0;b<blocks.length;b++){let z=Z[b];if(exc.has(b)){last=null;continue}
  if(!last||last.side!==z.side||last.gap!==z.gap){last={side:z.side,gap:z.gap,theta:z.a.mul(z.sign),I:[],blocks:[]};runs.push(last)}
  last.I.push(...blocks[b].I);last.blocks.push(b)
 }
 A(runs.length<=14,"literal bounded window runs");result.runMax=Math.max(result.runMax,runs.length);
 let windows=[];
 for(let R of runs){let charts=new Map();
  for(let i of R.I){A((H[i].cmp(R.theta)>0)===actual[i],"exact actual nonexception run halfspace trace");result.reconstructedWindowChecks++;
   let d=P[i].d,j=d.findIndex(x=>x.abs().eq(1));A(j>=0,"actual infinity-normalized direction chart");let sg=d[j].cmp(0),ky=j+":"+sg,co=d.filter((_,k)=>k!==j),hh=h.filter((_,k)=>k!==j),val=dot(co,hh).add(h[j].mul(sg));
   A(val.eq(H[i])&&(val.cmp(R.theta)>0)===actual[i],"actual chart affine halfplane test");result.actualDirectionChartChecks++;
   if(!charts.has(ky))charts.set(ky,[]);if(actual[i])charts.get(ky).push(i);
  }
  windows.push(...charts.values())
 }
 A(windows.length<=84,"chart count");let hit=actual.reduce((a,b)=>a+(b?1:0),0),out=windows.reduce((a,w)=>a+w.length,0);
 A(out===P.filter((p,i)=>actual[i]&&!exc.has(p.b)).length,"literal all nonexception hits exactly reconstructed");
 if(hit>0){let ex=hit-out;if(out*2>=hit){result.easyQueries++;A(windows.some(I=>I.length*84>=out),"one actual window carries easy mass fraction")}else{result.concentratedQueries++;A([...exc].some(b=>blocks[b].I.filter(i=>actual[i]).length*7>=ex),"one exceptional block carries concentrated mass")}
  let w=P.map((_,i)=>(i*7+3)%11),m=actual.reduce((a,b,i)=>a+(b?w[i]:0),0),outW=windows.reduce((a,I)=>a+I.reduce((b,i)=>b+w[i],0),0);
  if(m>0&&2*outW>=m)A(windows.some(I=>I.reduce((a,i)=>a+w[i],0)*84>=outW),"weighted easy window split");else if(m>0)A([...exc].some(b=>blocks[b].I.reduce((a,i)=>a+(actual[i]?w[i]:0),0)*7>=m-outW),"weighted exceptional split");result.weightedWindowSplits++;
 }
 result.actualBallQueries++;
}
for(let b=0;b<blocks.length;b++){
 let r=blocks[b].lo;for(let factor of [q(1),q(3),q(1,2)])for(let u of [v(1,dyad(14),dyad(27)),v(-1,2,1),v(3,-4,dyad(18))])for(let closed of [false,true]){
  let h=scale(u,r.mul(8)),Q0=r.mul(factor).pow(2);query(h,Q0,closed);query(h,Q0.neg(),closed);query(h,zero,closed);
 }
 // Actual sphere boundaries at arbitrary represented label.
 for(let i of blocks[b].I.slice(0,3)){let h=scale(v(2,1,3),P[i].r.mul(3)),C=dot(h,P[i].x).sub(norm(P[i].x));query(h,C,false);query(h,C,true)}
}
for(let b of blocks)query(z0,b.lo.pow(2).neg(),true);
console.log(JSON.stringify(result,null,2));
