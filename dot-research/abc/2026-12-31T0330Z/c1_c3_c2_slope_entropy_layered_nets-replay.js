"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let x=a%b;a=b;b=x}return a};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;

const sum=A=>A.reduce((s,x)=>s.add(x),q(0));
const min=(a,b)=>a.cmp(b)<=0?a:b;
function floorQ(x){let z=x.a/x.b;if(x.a<0n&&x.a%x.b!==0n)z--;return z}
const roundStep=(x,step)=>q(floorQ(x.div(step).add(q(1,2)))).mul(step);
let projectionMarginChecks=0,projectionTrueSigns=0,projectionNormChecks=0,projectionQueries=0,layerBudgetChecks=0,layerCostChecks=0,balancedScaleChecks=0,balancedTrueSigns=0,balancedQueries=0;
for(let prec of [1,20,100,500])for(let M of [1,4,16,64]){
 const A=dyad(prec),gamma=dyad(prec+20),P=Array.from({length:24},(_,i)=>({x:v(q(i-12,13),q((i*7)%17-8,11),q((i*i)%13-6,9)),h:gamma.mul(M).mul(q((i*5)%19-9,9))}));
 for(let shape of [v(1,q(1,2),q(-1,3)),v(q(-1,3),1,q(2,5)),v(q(1,4),q(-1,2),1)])for(let b of [q(-3,4),q(1,2),q(0)]){
   let a=scale(shape,A),a2=norm(a);assert(a2.cmp(A.pow(2))>=0&&a2.cmp(A.mul(2).pow(2))<=0&&a2.cmp(1)<=0,"tangential band");projectionNormChecks++;
   const vv=scale(a,b.div(a2)),step=q(1).div(A.mul(16*M)),vg=vv.map(x=>roundStep(x,step)),d=sub(vg,vv);
   assert(norm(d).cmp(q(1).div(A.mul(4*M)).pow(2))<=0&&vg.every(x=>x.div(step).abs().cmp(16*M+1)<=0),"projection grid coverage");projectionNormChecks++;
   const raw=P.map(({x,h})=>dot(a,x).add(b.mul(h))),mapped=P.map(({x,h})=>dot(a,add(x,scale(vg,h))));
   for(let i=0;i<P.length;i++){assert(mapped[i].sub(raw[i]).eq(dot(a,d).mul(P[i].h))&&mapped[i].sub(raw[i]).abs().cmp(gamma.div(2))<=0,"exact projection margin");projectionMarginChecks++}
   let sorted=[...raw].sort((a,b)=>a.cmp(b));
   for(let i=0;i<sorted.length-1;i++)if(sorted[i+1].sub(sorted[i]).cmp(gamma.mul(2))>=0){
     const c=sorted[i].add(sorted[i+1]).div(-2);projectionQueries++;
     for(let z=0;z<P.length;z++){let f=raw[z].add(c),g=mapped[z].add(c);assert(f.abs().cmp(gamma)>=0&&f.cmp(0)===g.cmp(0),"actual separated test signs");projectionTrueSigns++}
   }
 }
}
for(let L of [5,10,20,40,60])for(let scaleK of [1n,9n,12345n]){
 const N=(1n<<B(L))*scaleK,counts=[0n];
 for(let j=1;j<=L;j++)counts.push(N/((1n<<B(j))*B((j+1)**2)));
 counts[0]=N-counts.slice(1).reduce((a,b)=>a+b,0n);
 let moment=counts.reduce((s,n,j)=>s+n*(1n<<B(j)),0n);assert(moment<=3n*N&&counts[0]>=0n,"first moment budget");layerBudgetChecks++;
 for(let R of [2n,10n,123n,10000n])for(let logL of [1n,7n,32n]){
    let r=q(N,R),ts=counts.map((_,j)=>r.mul(dyad(Math.floor(j/2))).div(8));assert(sum(ts).cmp(r)<0,"threshold allocation");layerBudgetChecks++;
    let cost=q(0);for(let j=0;j<counts.length;j++)if(q(counts[j]).cmp(ts[j])>=0){cost=cost.add(q(counts[j]).div(ts[j]).mul(q(1+j).add(logL)));layerCostChecks++}
    assert(cost.cmp(q(R).mul(200n*(1n+logL)))<=0,"linear slope layer accounting");layerBudgetChecks++;
 }
}
for(let prec of [2,20,100,500]){
 let t=dyad(prec),gamma=t.pow(2),stock=[];
 for(let i=0;i<24;i++){
    let v0=v(q(i-12,6),q((i*11)%17-8,8),q((i*i)%13-6,6)),u=scale(v0,t),den=q(1).add(norm(u)),
        y=scale(u,q(2).div(den)),z=q(1).sub(norm(u)).div(den),
        Y=scale(y,q(1).div(t)),H=z.sub(1).div(gamma);
    assert(norm(y).add(z.pow(2)).eq(1)&&norm(Y).cmp(H.mul(-2))<=0,"literal spherical cap");balancedScaleChecks++;
    stock.push({y,z,Y,H});
 }
 const moment=sum(stock.map(p=>p.H.neg())).div(stock.length);assert(moment.cmp(30)<=0,"bounded cap moment");balancedScaleChecks++;
 let M=1;for(let p of stock)for(let x of [...p.Y,p.H])while(x.abs().cmp(M)>0)M++;
 for(let A of [v(0,0,0),v(q(1,2),q(-1,3),1),v(1,0,0),v(q(-2,3),1,q(1,5))])for(let b of [q(-1),q(1,2),q(1)]){
   const a=scale(A,t),raw=stock.map(p=>dot(A,p.Y).add(b.mul(p.H))),sorted=[...raw].sort((a,b)=>a.cmp(b));
   const step=q(1,32*M),Ra=A.map(x=>roundStep(x,step)),Rb=roundStep(b,step);
   for(let j=0;j<sorted.length-1;j++)if(sorted[j+1].sub(sorted[j]).cmp(2)>=0){
      let c=sorted[j].add(sorted[j+1]).div(-2),Rc=roundStep(c,q(1,32));balancedQueries++;
      for(let i=0;i<stock.length;i++){
        const p=stock[i],f=raw[i].add(c),literal=dot(a,p.y).add(b.mul(p.z.sub(1))).add(c.mul(gamma)).div(gamma),rounded=dot(Ra,p.Y).add(Rb.mul(p.H)).add(Rc);
        assert(f.eq(literal)&&f.abs().cmp(1)>=0&&rounded.sub(f).abs().cmp(q(1,2))<0&&rounded.cmp(0)===f.cmp(0),"balanced literal score and finite grid");balancedTrueSigns++;
      }
   }
 }
}
const unit=t=>[q(1).sub(t.pow(2)).div(q(1).add(t.pow(2))),t.mul(2).div(q(1).add(t.pow(2)))];
function rng(s){let n=s>>>0;return()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n}}
function popcount(x){let n=0;while(x){x&=x-1n;n++}return n}
let mapPowerSigns=0,setCoverStates=0;const mapBanks=[];
for(let H of [4,6,8,10]){
 const R=5,r=5,n=R*r,rand=rng(403+H),blocks=[];
 const U=Array.from({length:R},(_,j)=>unit(q(j+1,R+1)));
 for(let j=0;j<H;j++){
   let ids=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){let p=rand()%(i+1);[ids[i],ids[p]]=[ids[p],ids[i]]}
   let own=Array(n);for(let b=0;b<R;b++){let L=ids.slice(b*r,(b+1)*r);for(let i of L)own[i]=b;blocks.push(L)}
   for(let b=0;b<R;b++){
     let x=q(-1);for(let l=0;l<R;l++)if(l!==b)x=max(x,dot(U[b],U[l]));const c=x.add(1).div(2);
     for(let i=0;i<n;i++){assert((dot(U[b],U[own[i]]).cmp(c)>0)===(own[i]===b),"literal halfspace block");mapPowerSigns++}
   }
 }
 const cover=Array(n).fill(0n);for(let j=0;j<blocks.length;j++)for(let i of blocks[j])cover[i]|=1n<<B(j);
 const full=(1n<<B(blocks.length))-1n;
 function solve(k){
   let memo=new Set();
   function dfs(U,k){
     setCoverStates++;
     if(U===0n)return true;if(k===0)return false;
     let m=0;for(let a of cover)m=Math.max(m,popcount(a&U));if(popcount(U)>m*k)return false;
     let key=U.toString()+":"+k;if(memo.has(key))return false;memo.add(key);
     let L=null,best=Infinity;
     for(let j=0;j<blocks.length;j++)if((U&(1n<<B(j)))!==0n){
       const gains=blocks[j].map(i=>popcount(cover[i]&U)),score=gains.reduce((a,b)=>a+b,0);if(score<best){best=score;L=blocks[j]}
     }
     const cand=[...L].sort((a,b)=>popcount(cover[b]&U)-popcount(cover[a]&U));
     for(let i of cand)if(dfs(U&~cover[i],k-1))return true;
     return false;
   }
   return dfs(full,k)
 }
 let opt=R;while(!solve(opt))opt++;assert(opt>=R,"cover exact");
 mapBanks.push({H,R,r,n,blocks:blocks.length,exactTransversal:opt});
}
const report={projectionMarginChecks,projectionTrueSigns,projectionNormChecks,projectionQueries,layerBudgetChecks,layerCostChecks,balancedScaleChecks,balancedTrueSigns,balancedQueries,mapPowerSigns,setCoverStates,mapBanks};
if(typeof console!=="undefined")console.log(JSON.stringify(report,null,2));else text(JSON.stringify(report,null,2));
