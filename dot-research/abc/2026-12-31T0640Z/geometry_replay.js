"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;

const sum=A=>A.reduce((s,x)=>s.add(x),q(0));


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),min=(a,b)=>a.cmp(b)<=0?a:b,sgn=x=>x.cmp(0);
function hit(p,s,t,d){return Math.floor(s/2**(d-p.j))===p.hp&&Math.floor(t/2**p.j)===p.vp}
function spatial(w,lam){let l2=lam.pow(2);return [w[1].mul(lam).div(2),w[3].div(2),w[4].div(2),w[0].mul(l2).sub(w[2]).div(2)]}
let stocks=0,actualRetainedRows=0,physicallyDeletedRows=0,arbitraryCovectors=0,retainedTrueSigns=0,changedDeletedSigns=0,eligibleScales=0,bracketCandidates=0,globalMarginBounds=0,prefixGapChecks=0,interpolationChecks=0,deepGroupChecks=0,shallowDominance=0,actualChargeBounds=0,noBracketCases=0;const banks=[];
for(let d of [3,4]){
 let n=2**d,S=range(d+1).map(j=>dyad(4*8**j)),As=[],Z=[],V=[];
 for(let s=0;s<n;s++){let a=q(1),z=0;for(let k=1;k<=d;k++)if((s>>(d-k))&1){a=a.add(S[k].mul(2));z+=18*8**(d-k)}As.push(a);Z.push(z);V.push(dyad(2*z))}
 let lam=dyad(4*Z[n-1]+12*8**d+10),lam2=lam.pow(2),P=[];
 for(let j=0;j<=d;j++)for(let hp=0;hp<2**j;hp+=2)for(let vp=0;vp<2**(d-j);vp+=2){
  let X=As[hp*2**(d-j)].sub(S[j].pow(3).div(4)),Y=S[j].pow(2).div(dyad(Z[vp*2**j])),H=Y.pow(2),L=lam2.mul(X.pow(2)).add(lam2.pow(2).mul(H.pow(2).add(H.pow(4))));
  P.push({id:P.length,j,hp,vp,X,H,L,f:[q(1),X,X.pow(2).add(lam2.mul(H.pow(2).add(H.pow(4)))),H,H.pow(2)]});
 }
 let paths=d===3?[[2,0],[4,0],[0,2],[6,0],[2,4],[0,0],[4,4]]:[[2,0],[4,0],[0,0],[6,0]];
 for(let mode of (d===3?[0,1,2,3,4]:[0,1,3,4])){
  let stock=P.filter(p=>mode===0||mode===1&&p.id%3!==0||mode===2&&p.hp%4!==0||mode===3&&((p.hp===0)||(p.hp===2**p.j-2))||mode===4&&p.hp===0);
  if(!stock.length)continue;stocks++;actualRetainedRows+=stock.length;physicallyDeletedRows+=P.length-stock.length;
  let activeIds=new Set(stock.map(p=>p.id)),weights=new Map(stock.map(p=>[p.id,1+(p.id*13+mode)%5])),queries=[],bestMargin=null;
  for(let [s,t] of paths){
   let old=[As[s].pow(2),As[s].mul(-2),q(1),V[t].mul(-2),V[t].pow(2)],oldVals=stock.map(p=>dot(p.f,old)),truth=stock.map(p=>hit(p,s,t,d)),neg=oldVals.filter((_,i)=>truth[i]),pos=oldVals.filter((_,i)=>!truth[i]),shift=q(0);
   for(let i=0;i<stock.length;i++)A(oldVals[i].cmp(0)===(truth[i]?-1:1),"literal initial retained trace");
   if(neg.length&&pos.length){let mx=neg.reduce(max),mn=pos.reduce(min);shift=(mode%3===0?mx.add(mn).div(-2):mode%3===1?mx.neg().mul(q(3,4)):mn.neg().mul(q(3,4)))}
   let W=old.map((z,i)=>i===0?z.add(shift):z),vals=stock.map(p=>dot(p.f,W)),N=norm(spatial(W,lam));A(N.cmp(0)>0,"actual strict representative normalized spatial coefficient");
   arbitraryCovectors++;
   for(let i=0;i<stock.length;i++){A(vals[i].cmp(0)===(truth[i]?-1:1),"arbitrary affine representative actual retained sign");retainedTrueSigns++}
   for(let p of P)if(!activeIds.has(p.id)){let val=dot(p.f,W);if(val.cmp(0)!==(hit(p,s,t,d)?-1:1))changedDeletedSigns++}
   let ci=0;for(let i=1;i<stock.length;i++)if(vals[i].abs().mul(q(1).add(stock[ci].L)).cmp(vals[ci].abs().mul(q(1).add(stock[i].L)))<0)ci=i;
   let mg={num:vals[ci].pow(2),den:q(1).add(stock[ci].L).pow(2).mul(N)};
   if(!bestMargin||mg.num.mul(bestMargin.den).cmp(bestMargin.num.mul(mg.den))<0)bestMargin=mg;
   let H=stock.filter((p,i)=>truth[i]&&weights.get(p.id)>0),mass=H.reduce((w,p)=>w+weights.get(p.id),0);
   queries.push({s,t,W,vals,N,H,mass,mg,idx:new Map(stock.map((p,i)=>[p.id,i]))});
  }
  let lists=new Map;for(let p of stock){let key=p.j+","+p.vp;if(!lists.has(key))lists.set(key,[]);lists.get(key).push(p)}for(let v of lists.values())v.sort((a,b)=>a.hp-b.hp);
  for(let threshold of (d===3?[2,5,10]:[2,5])){
   let qual=queries.filter(Q=>Q.mass>=threshold);if(!qual.length)continue;
   let eligible=new Map,bracket=[];
   for(let Q of qual)for(let p of Q.H){eligible.set(p.id,p);let row=lists.get(p.j+","+p.vp),j=row.findIndex(z=>z.id===p.id);if(j<=0||j>=row.length-1)continue;
    let l=row[j-1],r=row[j+1],kl=p.j-Math.floor(Math.log2(p.hp^l.hp)),kr=p.j-Math.floor(Math.log2(p.hp^r.hp)),k=Math.max(kl,kr),dl=p.X.sub(l.X),dr=r.X.sub(p.X),prod=dl.mul(dr);
    A(l.H.eq(p.H)&&r.H.eq(p.H)&&!hit(l,Q.s,Q.t,d)&&!hit(r,Q.s,Q.t,d),"actual retained same-H bracket misses");bracketCandidates++;
    A(dl.cmp(0)>0&&dr.cmp(0)>0&&min(dl,dr).cmp(S[k].mul(3))<=0&&prod.cmp(S[k].mul(3))<=0,"actual deleted nearest retained prefix gap");prefixGapChecks++;
    let x=Q.vals[Q.idx.get(p.id)],a=Q.vals[Q.idx.get(l.id)],b=Q.vals[Q.idx.get(r.id)],D=dl.add(dr);
    A(x.mul(D).eq(a.mul(dr).add(b.mul(dl)).sub(Q.W[2].mul(D).mul(prod))),"exact new-representative retained interpolation");interpolationChecks++;
    A(Q.mg.num.mul(4).mul(Q.N).cmp(Q.mg.den.mul(Q.W[2].pow(2)).mul(prod.pow(2)))<=0,"actual new normalized bracket margin");
    bracket.push({k,p,Q});
   }
   let k0=bracket.length?Math.max(...bracket.map(b=>b.k)):0;eligibleScales++;if(!k0)noBracketCases++;else{
    A(bestMargin.num.cmp(bestMargin.den.mul(S[k0].pow(2)).mul(9))<=0,"common actual margin from one deepest retained bracket");globalMarginBounds++;
   }
   let m=k0>=2?k0-2:-1,ell=m+1,groups=new Map;
   for(let p of eligible.values())if(p.j>=ell){let key=(p.hp>>(p.j-ell))+","+p.j+","+p.vp;groups.set(key,(groups.get(key)||0)+1)}
   for(let count of groups.values()){A(count<=4,"bounded width in actual deep deleted stock");deepGroupChecks++}
   if(m<0)continue;
   for(let Q of qual)for(let J of [v(1,0,0,0,0),v(0,1,0,0,0),v(0,0,1,0,0),v(0,0,0,1,0),v(1,-1,1,-1,1)]){
    let W=[J[0].add(J[4]).div(lam2),J[1].mul(2).div(lam),J[0].sub(J[4]),J[2].mul(2),J[3].mul(2)],a=As[Q.s],vv=V[Q.t],
      cf=[W[0].add(W[1].mul(a)).add(W[2].mul(a.pow(2))),W[1].neg().sub(W[2].mul(a).mul(2)),W[2],W[3].div(vv),W[4].add(W[2].mul(lam2)).div(vv.pow(2)),W[2].mul(lam2).div(vv.pow(4))];
    for(let p of Q.H.filter(p=>p.j<=m)){
     let Del=a.sub(p.X),h2=p.H.mul(vv),terms=[cf[0],cf[1].mul(Del),cf[2].mul(Del.pow(2)),cf[3].mul(h2),cf[4].mul(h2.pow(2)),cf[5].mul(h2.pow(4))],F=sum(terms);A(F.eq(dot(p.f,W)),"exact original affine residual under deletion");
     let a0=terms.map(x=>x.abs()).filter(x=>x.cmp(0)>0).sort((a,b)=>-a.cmp(b)),ex=false;for(let i=0;i<a0.length;i++)for(let j=i+1;j<a0.length;j++)if(a0[i].cmp(a0[j].mul(16))<=0)ex=true;
     if(ex)continue;A(F.abs().cmp(a0[0].mul(q(11,16)))>=0,"exact shallow residual dominance");shallowDominance++;
     let E=q(1n<<B(Math.floor(75*4*8**k0/112))).div(1n<<18n);
     A(F.abs().cmp(q(1).add(p.L).mul(S[k0]).mul(3).mul(E))>=0,"actual new global retained-bracket margin lower charge");actualChargeBounds++;
    }
   }
  }
 }
 banks.push({d,originalRows:P.length,paths:paths.length,retentionModes:d===3?5:4});
}
const result={stocks,actualRetainedRows,physicallyDeletedRows,arbitraryCovectors,retainedTrueSigns,changedDeletedSigns,eligibleScales,bracketCandidates,globalMarginBounds,prefixGapChecks,interpolationChecks,deepGroupChecks,shallowDominance,actualChargeBounds,noBracketCases,banks};if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
