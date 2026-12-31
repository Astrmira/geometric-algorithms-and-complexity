"use strict";
const F=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}if(!d)throw Error("den");let a=n<0n?-n:n,b=d;while(b){let t=a%b;a=b;b=t}return[n/a,d/a]};
const A=(x,y)=>F(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),N=x=>[-x[0],x[1]],S=(x,y)=>A(x,N(y)),M=(x,y)=>F(x[0]*y[0],x[1]*y[1]),D=(x,y)=>F(x[0]*y[1],x[1]*y[0]),Q=x=>M(x,x),sg=x=>x[0]>0n?1:x[0]<0n?-1:0,C=(x,y)=>{let v=x[0]*y[1]-y[0]*x[1];return v>0n?1:v<0n?-1:0},ab=x=>x[0]<0n?N(x):x,mn=(x,y)=>C(x,y)<=0?x:y,mx=(x,y)=>C(x,y)>=0?x:y,one=F(1),two=F(2),zero=F(0),p2=n=>F(1n,1n<<BigInt(n));
function pow(x,k){let y=one;while(k--)y=M(y,x);return y}
function down(x){if(sg(x)<=0)throw Error("down");return p2(Math.max(0,x[1].toString(2).length-x[0].toString(2).length+3))}
function E(t){let d=A(one,Q(t));return [D(S(one,Q(t)),d),D(M(two,t),d)]}
const rot=(t,u)=>D(A(t,u),S(one,M(t,u)));
function power(p,w){let delta=(x,y)=>[x[0]*y[1]-y[0]*x[1],x[1]*y[1]],x=delta(p.E[0],w.cx),y=delta(p.E[1],w.cy),z=delta(p.v,w.cz),a=x[1]**2n,b=y[1]**2n,c=z[1]**2n;return [(x[0]**2n*b*c+y[0]**2n*a*c+z[0]**2n*a*b)*w.r2[1]-w.r2[0]*a*b*c,a*b*c*w.r2[1]]}
const pts=[[-2,1],[-1,-2],[1,2],[2,-1]].map(a=>a.map(x=>F(x)));
let table=[],seen=new Set;
for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(let ax of [1,2,3,4])for(let by of [1,2,3,4]){
 let m=0,valid=true;for(let i=0;i<pts.length;i++){let [x,y]=pts[i],s=S(A(Q(D(S(x,F(a)),F(ax))),Q(D(S(y,F(b)),F(by)))),one);if(!sg(s)){valid=false;break}if(sg(s)<0)m|=1<<i}
 let pop=m.toString(2).replace(/0/g,"").length;if(valid&&pop>=2&&pop<=3&&!seen.has(m)){seen.add(m);table.push({a:F(a),b:F(b),ax:F(ax),by:F(by),mask:m})}
}
let n=pts.length,full=(1<<n)-1;function cover(ms){let v=n;for(let z=0;z<=full;z++)if(ms.every(m=>m&z))v=Math.min(v,z.toString(2).replace(/0/g,"").length);return v}
let out={assertions:0,baseLabels:n,baseWitnesses:table.length,baseHitting:cover(table.map(x=>x.mask)),generations:[],cylinderFormula:0,allHistoryTrueSigns:0,exactBoxMargins:0,verticalIsolation:0,flatSiblingGaps:0,physicalCommonKernel:0,physicalPowerTests:0};
const assert=(v,m)=>{out.assertions++;if(!v)throw Error(m)};
function pt(t,v,path,T,V){return {t,v,path,T,V,E:E(t)}}
let P=[pt(zero,zero,"",F(1,16),F(1,16))],W=[];
for(let j=1;j<=3;j++){
 let banks=[],g=one;
 for(let p of P){let lam=mn(p2(8),down(D(p.T,F(100)))),ts=pts.map(a=>rot(p.t,M(lam,a[0])));
  for(let t of ts)assert(C(ab(S(t,p.t)),D(p.T,two))<0,"horizontal interior");
  let gg=one;for(let i=0;i<n;i++)for(let k=i+1;k<n;k++)gg=mn(gg,ab(S(ts[i],ts[k])));
  g=mn(g,D(gg,two));banks.push({p,lam,ts});
 }
 let child=[],newW=[];
 for(let bank of banks){let{p,lam,ts}=bank,H=down(mn(D(p.V,F(128)),mn(D(pow(g,j+1),F(128)),Q(lam))));
  for(let i=0;i<n;i++){let t=ts[i],v=A(p.v,M(H,pts[i][1]));assert(C(ab(S(v,p.v)),D(p.V,two))<0,"vertical interior");child.push(pt(t,v,p.path+String(i),mn(D(p.T,F(8)),D(g,F(8))),D(H,F(16))))}
  for(let q of table){let s=D(M(Q(H),Q(q.by)),M(F(4),M(Q(lam),Q(q.ax)))),ct=rot(p.t,M(lam,q.a)),ce=E(ct),cz=A(p.v,M(H,q.b)),r2=A(Q(S(one,s)),M(Q(H),Q(q.by))),w={cx:M(s,ce[0]),cy:M(s,ce[1]),cz,r2,gen:j,par:p.path,mask:q.mask};
    assert(C(r2,one)<0&&C(r2,F(9,16))>0,"actual positive near-unit radius");
    assert(C(A(A(Q(w.cx),Q(w.cy)),Q(w.cz)),F(1,16))<0,"common origin inner kernel");out.physicalCommonKernel++;
    assert(C(A(ab(S(cz,p.v)),M(H,q.by)),p.V)<0,"true whole-cylinder vertical window");out.verticalIsolation++;
    for(let i=0;i<n;i++){let pp=child[child.length-n+i],x=pts[i][0],y=pts[i][1],expected=A(S(Q(S(y,q.b)),Q(q.by)),D(M(D(Q(q.by),Q(q.ax)),Q(S(x,q.a))),M(A(one,Q(M(lam,x))),A(one,Q(M(lam,q.a))))));
      assert(C(power(pp,w),M(Q(H),expected))===0,"exact physical circle power");assert((sg(expected)<0)===Boolean(q.mask&(1<<i)),"strict true local trace");out.cylinderFormula++;
    }
    newW.push(w)
  }
  let Pch=child.slice(-n),low=Pch[0].v,high=Pch[0].v;for(let p2x of Pch){low=mn(low,S(p2x.v,p2x.V));high=mx(high,A(p2x.v,p2x.V))}
  assert(C(S(high,low),pow(g,j+1))<=0,"flat sibling vertical-span guarantee");out.flatSiblingGaps++;
 }
 W.push(...newW);
 // Choose explicit child box with certified whole-box historical signs, not just representative signs.
 for(let p of child){let margin=one;
  for(let w of W){let val=power(p,w),expected=p.path.startsWith(w.par)&&Boolean(w.mask&(1<<Number(p.path[w.gen-1])));out.physicalPowerTests++;
    assert(sg(val)!==0&&(sg(val)<0)===expected,"actual all-history prefix trace");out.allHistoryTrueSigns++;margin=mn(margin,ab(val))
  }
  let d=down([margin[0],margin[1]*256n]);p.T=mn(p.T,d);p.V=mn(p.V,d);
  assert(C(M(F(100),mx(p.T,p.V)),margin)<0,"whole box Euclidean power margin");out.exactBoxMargins++;
 }
 // The disjoint height/angle windows and certified margins persist under descendant boxes.
 let ph=child.slice().sort((a,b)=>C(a.t,b.t)),pv=child.slice().sort((a,b)=>C(a.v,b.v));
 for(let i=1;i<child.length;i++){assert(C(A(ph[i-1].t,ph[i-1].T),S(ph[i].t,ph[i].T))<0,"all horizontal child windows disjoint");
  assert(C(A(pv[i-1].v,pv[i-1].V),S(pv[i].v,pv[i].V))<0,"all vertical child windows disjoint")}
 // Independent actual local trace bitmask and hitting number replay, not assignment alone.
 let minsum=0;
 for(let b of banks){let cc=child.filter(p=>p.path.startsWith(b.p.path)),ms=[];
  for(let w of newW.filter(w=>w.par===b.p.path)){let m=0;for(let i=0;i<n;i++)if(sg(power(cc[i],w))<0)m|=1<<i;assert(m===w.mask,"direct real mask");ms.push(m)}minsum+=cover(ms)
 }
 assert(minsum===P.length*out.baseHitting,"repeated actual trace hitting product");
 out.generations.push({level:j,parents:P.length,children:child.length,newWitnesses:newW.length,totalWitnesses:W.length,netLower:minsum});P=child
}
console.log(JSON.stringify(out));
