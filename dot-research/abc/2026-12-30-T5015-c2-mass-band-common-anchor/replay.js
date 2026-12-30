'use strict';
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
class Q{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d;}let g=gcd(n,d);this.n=n/g;this.d=d/g;}add(q){return new Q(this.n*q.d+q.n*this.d,this.d*q.d);}sub(q){return new Q(this.n*q.d-q.n*this.d,this.d*q.d);}mul(q){return new Q(this.n*q.n,this.d*q.d);}sq(){return this.mul(this);}sign(){return this.n<0n?-1:this.n>0n?1:0;}cmp(q){return this.sub(q).sign();}}
const q=(a,b=1)=>new Q(a,b),zero=q(0),one=q(1),two=q(2),sum=L=>L.reduce((x,y)=>x.add(y),zero),norm=P=>sum(P.map(x=>x.sq())),sub=(P,Q)=>P.map((x,i)=>x.sub(Q[i]));

Q.prototype.div=function(b){assert(b.n!==0n);return new Q(this.n*b.d,this.d*b.n)};
Q.prototype.neg=function(){return new Q(-this.n,this.d)};
const dot=(a,b)=>sum(a.map((x,i)=>x.mul(b[i]))),scale=(a,b)=>a.map(x=>x.mul(b)),p3=(x,y,z)=>[x,y,z].map(v=>v instanceof Q?v:q(v)),pow=(p,c,R2)=>norm(sub(p,c)).sub(R2),key=p=>p.map(x=>x.n+"/"+x.d).join(",");
const floor=(a,b)=>{assert(b>0n);let r=a/b;if(a<0n&&a%b!==0n)r--;return r};
function side(e){return e>=0?q(2n**BigInt(e)):q(1n,2n**BigInt(-e))}
function cellIndex(P,e,a){let D=side(e),sig=e%2===0?1:-1;return P.map((v,i)=>{let t=v.div(D).sub(q(sig*a[i],3));return floor(t.n,t.d).toString()}).join(":")}
const grids=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)grids.push([a,b,c]);
let result={banks:[],literal_power_signs:0,point_pair_budget_checks:0,grid_membership_nodes:0,band_components:0,terminal_anchor_groups:0,aggregate_group_stock:0,pair_LCA_adjacent_cover_checks:0,selected_chain_contexts:0,terminal_descendant_contexts:0,anchor_shift_checks:0,common_radial_gap_checks:0,central_window_checks:0,anchor_hit_contexts:0,anchor_miss_contexts:0,deep_angle_contexts:0,shallow_angle_contexts:0,shallow_true_center_angle_checks:0,exact_deep_filter_checks:0};
function band(size,N,F){let j=0,d=BigInt(F);while(BigInt(size)*d<=BigInt(N)){j++;d*=BigInt(F)}return j}
function makeGrid(P,shift,F,eHi,eLo){
  let W=new Map;
  for(let e=eLo;e<=eHi;e++){
    let cells=new Map;
    for(let i=0;i<P.length;i++){
      let z=cellIndex(P[i],e,shift);if(!cells.has(z))cells.set(z,[]);cells.get(z).push(i);
    }
    for(let labs of cells.values()){let k=labs.join(",");if(!W.has(k))W.set(k,{labs,mem:new Set(labs),e,j:band(labs.length,P.length,F),children:[],parent:null,comp:null})}
  }
  let V=[...W.values()].sort((a,b)=>a.labs.length-b.labs.length||a.e-b.e);assert(V.filter(x=>x.labs.length===1).length===P.length);
  for(let i=0;i<V.length;i++){
    let a=V[i];
    for(let z=i+1;z<V.length;z++){let b=V[z];if(b.labs.length>a.labs.length&&a.labs.every(p=>b.mem.has(p))){a.parent=b;b.children.push(a);break}}
  }
  let components=[];
  function visit(a,comp){
    if(!comp||comp.j!==a.j){comp={j:a.j,root:a,terms:[]};components.push(comp)}
    a.comp=comp;if(!a.children.some(b=>b.j===a.j))comp.terms.push(a);
    for(let b of a.children)visit(b,comp);
  }
  for(let a of V)if(!a.parent)visit(a,null);
  let J=1+Math.ceil(Math.log(P.length)/Math.log(F)),cost=0,massByBand=new Map;
  for(let comp of components){
    assert(comp.terms.length<=F);
    let S=new Set;
    for(let a of comp.terms){
      a.rep=a.labs[0];
      for(let p of a.labs){assert(!S.has(p));S.add(p)}
      assert(a.j===comp.j&&a.labs.every(p=>comp.root.mem.has(p)));
    }
    cost+=comp.terms.length*comp.root.labs.length;let rootLabels=massByBand.get(comp.j)||new Set;
    for(let p of comp.root.labs){assert(!rootLabels.has(p));rootLabels.add(p)}
    massByBand.set(comp.j,rootLabels);
  }
  assert(cost<=F*P.length*J);
  result.grid_membership_nodes+=V.length;result.band_components+=components.length;result.terminal_anchor_groups+=components.reduce((s,c)=>s+c.terms.length,0);result.aggregate_group_stock+=cost;
  function lca(i,j){return V.find(a=>a.mem.has(i)&&a.mem.has(j))}
  return {V,components,cost,lca};
}
function testBank({bits,gapBit,marks,Fm,Fa,decoys}){
  let P=[],rows=[],G=2n**BigInt(gapBit),D=q(2n**5n),M=2n**BigInt(bits),A=q(M*M-1n,M*M+1n),Z=q(2n*M,M*M+1n);
  let rmax=D.mul(q(G**BigInt(marks-1))),C=rmax.div(Z), R2=C.sq();
  // label zero is an actual common missed candidate, not a synthetic geometric pole.
  P.push(p3(0,0,0));
  for(let sign of [-1,1]){
    let anchor=P.length;P.push(p3(0,0,q(sign,4)));
    let chain=[],directions=[];
    for(let j=0;j<marks;j++){
      let [x,y]=[[1,0],[0,1],[-1,0],[0,-1]][j%4],d=p3(A.mul(q(x)),A.mul(q(y)),Z.mul(q(sign)));
      let rho=D.mul(q(G**BigInt(j)));assert(norm(d).cmp(one)===0);
      let k=P.length;P.push(scale(d,rho));chain.push(k);directions.push(d);
    }
    rows.push({anchor,chain,c:p3(0,0,C.mul(q(sign))),R2});
  }
  for(let j=0;j<decoys;j++){
    let k=j%(marks+1),rho=q(2n**BigInt(2+gapBit*k));
    // All decoys lie in z=0, and are genuine misses for both tangent balls.
    P.push(p3(rho.mul(q(j+3)),rho.mul(q((j%7)+1)),0));
  }
  assert(new Set(P.map(key)).size===P.length);
  let hit=rows.map(B=>P.map(p=>pow(p,B.c,B.R2).sign()<0));result.literal_power_signs+=P.length*rows.length;
  for(let i=0;i<rows.length;i++)for(let p=0;p<P.length;p++)assert(hit[i][p]===[rows[i].anchor,...rows[i].chain].includes(p));
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){assert(hit.filter(H=>H[i]&&H[j]).length<=1);result.point_pair_budget_checks++}
  let eHi=gapBit*marks+25,GG=grids.map(g=>makeGrid(P,g,Fm,eHi,-bits-15)),bankStats={bits,gapBit,marks,Fm,Fa,decoys,labels:P.length,groupStock:GG.reduce((s,h)=>s+h.cost,0),maxBandMarks:0,contexts:0,hit:0,miss:0,deep:0,shallow:0};
  for(let b=0;b<rows.length;b++){
    let B=rows[b],p=P[B.anchor],Rs=B.chain.map(k=>norm(sub(P[k],p))),Q0=q(G/2n);
    for(let i=1;i<Rs.length;i++)assert(Rs[i].cmp(Rs[i-1].mul(Q0.sq()))>=0);
    let groups=new Map;
    for(let i=0;i<B.chain.length;i++){
      let k=B.chain[i],a=null,jBest=-1;
      for(let j=0;j<GG.length;j++){let h=GG[j].lca(B.anchor,k);if(h&&(!a||h.e<a.e)){a=h;jBest=j}}
      assert(a&&side(a.e).sq().cmp(Rs[i].mul(q(36)))<=0&&Rs[i].cmp(side(a.e).sq().mul(q(3)))<=0);
      result.pair_LCA_adjacent_cover_checks++;
      let key=jBest+":"+a.j;if(!groups.has(key))groups.set(key,[]);
      groups.get(key).push({k,a,i,grid:jBest});
    }
    for(let A0 of groups.values()){
      A0.sort((a,b)=>a.i-b.i);
      bankStats.maxBandMarks=Math.max(bankStats.maxBandMarks,A0.length);
      let m=A0.length;if(m<4)continue;
      result.selected_chain_contexts++;
      let inner=A0[0].a,comp=inner.comp;
      assert(A0.every(a=>a.a.comp===comp&&inner.labs.every(p=>a.a.mem.has(p))));
      for(let V of comp.terms.filter(V=>V.labs.every(p=>inner.mem.has(p)))){
        result.terminal_descendant_contexts++;bankStats.contexts++;
        let o=P[V.rep],shift=norm(sub(o,p)),rho0=Rs[A0[0].i];
        assert(shift.cmp(side(inner.e).sq().mul(q(3)))<=0&&shift.cmp(rho0.mul(q(108)))<=0);result.anchor_shift_checks++;
        let marked=A0.map(a=>norm(sub(P[a.k],o)));
        for(let j=2;j<m;j++){assert(marked[j].cmp(marked[j-1].mul(Q0.div(two).sq()))>=0);result.common_radial_gap_checks++}
        if(hit[b][V.rep]){result.anchor_hit_contexts++;bankStats.hit++;continue}
        result.anchor_miss_contexts++;bankStats.miss++;
        let groupHits=comp.root.labs.filter(k=>hit[b][k]),allR=groupHits.map(k=>norm(sub(P[k],o))),lo=allR.reduce((a,b)=>a.cmp(b)<0?a:b),hi=allR.reduce((a,b)=>a.cmp(b)>0?a:b),exterior=pow(o,B.c,B.R2),bv=scale(sub(o,B.c),two),bnorm=norm(bv);
        assert(exterior.sign()>=0&&bnorm.sign()>0);
        let deep=0;
        for(let j=2;j+1<m;j++){
          let k=A0[j].k,v=sub(P[k],o),r2=norm(v),d=dot(bv,v),angle2=d.sq(),th=q(4,Fa).sq().mul(bnorm).mul(r2);
          assert(r2.cmp(lo.mul(q(Fa).sq()))>=0&&r2.mul(q(Fa).sq()).cmp(hi)<=0);result.central_window_checks++;
          assert(d.sign()<0&&pow(P[k],B.c,B.R2).sign()<0);
          if(angle2.cmp(th)>0){deep++;continue}
          let bp=sub(p,B.c),v0=sub(P[k],p);
          assert(dot(bp,v0).sq().cmp(norm(bp).mul(norm(v0)).mul(q(12,Fa).sq()))<=0);result.shallow_true_center_angle_checks++;
        }
        // Independently check the central-window residual bound for all labels in this group.
        // A true hit with angular margin >2/Fa is forced by the two nonnegative residuals.
        for(let k of comp.root.labs){
          if(k===V.rep)continue;
          let v=sub(P[k],o),r2=norm(v);
          if(r2.cmp(lo.mul(q(Fa).sq()))<0||r2.mul(q(Fa).sq()).cmp(hi)>0)continue;
          assert(exterior.sq().mul(q(Fa).sq()).cmp(bnorm.mul(r2))<0&&r2.mul(q(Fa).sq()).cmp(bnorm)<0);
          let d=dot(bv,v);
          if(d.sign()<0&&d.sq().cmp(q(2,Fa).sq().mul(bnorm).mul(r2))>0)assert(hit[b][k]);
          result.exact_deep_filter_checks++;
        }
        if(deep>=2){result.deep_angle_contexts++;bankStats.deep++}else{result.shallow_angle_contexts++;bankStats.shallow++}
      }
    }
  }
  result.banks.push(bankStats);
}
testBank({bits:1,gapBit:8,marks:14,Fm:8,Fa:16,decoys:8});
testBank({bits:30,gapBit:9,marks:16,Fm:8,Fa:16,decoys:12});
testBank({bits:50,gapBit:12,marks:15,Fm:4,Fa:32,decoys:18});
assert(result.deep_angle_contexts>0&&result.shallow_angle_contexts>0&&result.anchor_hit_contexts>0,"all mechanisms need actual witnesses");
console.log(JSON.stringify(result,null,2));
