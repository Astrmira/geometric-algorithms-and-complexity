"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i);
function inv(x){let z=norm(x);A(z.cmp(0)>0,"nonzero inverse");return scale(x,q(1).div(z))}
function dir(a,b){let den=q(1).add(a.pow(2)).add(b.pow(2));return [a.mul(2).div(den),b.mul(2).div(den),q(1).sub(a.pow(2)).sub(b.pow(2)).div(den)]}
let seed=2729,rand=n=>{seed=(seed*1664525+1013904223)>>>0;return seed%n};
let banks=[],circlePointChecks=0,sharedPointChecks=0,involutionChecks=0,queryChecks=0,realPowerChecks=0,signChecks=0,interiorReferenceChecks=0,interiorRankChecks=0,exteriorEndpointChecks=0,halfspaceEndpointChecks=0,radialPrefixChecks=0,poleChecks=0,apexChecks=0,strictTransferChecks=0,transferTraces=new Set();
for(let g of [3,6,8]){
 const apex=v(7,3,4),invApex=inv(apex);
 let P=[{id:0,ray:-1,line:-1,x:q(0),X:v(0,0,0),Y:null}],lines=[],rays=[];
 for(let i=0;i<g;i++){
  let u=dir(q(i+1,g+1),q(i*i+2,g*g+5));
  A(norm(u).eq(1),"exact unit direction");
  let foot=sub(apex,scale(u,dot(apex,u))),foot2=norm(foot);
  A(foot2.cmp(0)>0&&dot(foot,u).eq(0),"line does not contain pole");
  let ctr=scale(foot,q(1).div(foot2.mul(2))),radius2=q(1).div(foot2.mul(4));
  for(let X of [v(0,0,0),invApex]){
   A(norm(sub(X,ctr)).eq(radius2),"same two circle points");sharedPointChecks++;
  }
  let line={u,foot,foot2,ctr,radius2,ids:[]};lines.push(line);
  for(let s of [-1,1]){
   let ur=scale(u,q(s)),ray=rays.length,ids=[];rays.push(ids);let xx=q(1,1n<<B(10+rand(6)));
   for(let j=0;j<10;j++){
    if(j%3===0)xx=xx.mul(q(1n<<B(1+rand(9))));
    else if(j%3===1)xx=xx.add(q(1,1n<<B(75+rand(70))));
    else xx=xx.add(q(rand(20)+1,8));
    let Y=add(apex,scale(ur,xx)),X=inv(Y);
    A(inv(X).every((z,a)=>z.eq(Y[a])),"involution exact");
    A(norm(sub(X,ctr)).eq(radius2),"actual sphere equation");
    A(add(scale(foot,dot(X,foot).div(foot2)),scale(u,dot(X,u))).every((z,a)=>z.eq(X[a])),"actual circle plane");circlePointChecks++;involutionChecks++;
    let obj={id:P.length,line:i,ray,s,x:xx,t:xx.mul(s),u:ur,Y,X};P.push(obj);line.ids.push(obj);ids.push(obj);
   }
  }
 }
 P.push({id:P.length,line:0,ray:-1,x:q(0),t:q(0),Y:apex,X:invApex,apex:true});lines[0].ids.push(P.at(-1));
 const queries=[];
 // Original ball coordinates: D positive, negative and zero.
 for(let k=0;k<90;k++){
  let c=v(q(rand(100)-50,50),q(rand(100)-50,50),q(rand(100)-50,50)),c2=norm(c);
  if(c2.eq(0))continue;
  for(let d of [c2.div(2),q(0),q(-1,100)])queries.push({c,d,r2:c2.sub(d),trans:false});
 }
 // Prescribe transformed balls near actual labels, so nontrivial interior/exterior traces occur.
 for(let k=0;k<80;k++){
  let p=P[1+rand(P.length-2)],c0=add(p.Y,scale(lines[rand(g)].u,q(1,1n<<B(2+rand(9))))),r20=q(1,1n<<B(1+rand(20))),d0=norm(c0).sub(r20);
  if(d0.eq(0))continue;
  let c=scale(c0,q(1).div(d0)),r2=r20.div(d0.pow(2)),d=q(1).div(d0);
  A(norm(c).sub(r2).eq(d),"inverse ball parameters exact");
  queries.push({c,d,r2,trans:d0.cmp(0)>0,source:c0,sourceR:r20});
 }
 // Deliberate inverse exteriors around the origin and halfspaces.
 for(let k=1;k<=18;k++){
   let c0=v(q(k,12),q(1-k,9),q(k+2,15)),r20=norm(c0).add(q(k,3)),d0=norm(c0).sub(r20);
   let c=scale(c0,q(1).div(d0)),r2=r20.div(d0.pow(2)),d=q(1).div(d0);
   queries.push({c,d,r2,trans:false});
 }
 let classes=[0,0,0],shallow=[0,0,0];
 for(let si=0;si<4;si++){
  let P0=P.filter(p=>si===0||rand(5)<=si),rm=rays.map(r=>r.filter(p=>P0.includes(p))),lm=lines.map(L=>L.ids.filter(p=>P0.includes(p)).sort((a,b)=>a.t.cmp(b.t))),O=P0.find(p=>p.id===0),AA=P0.find(p=>p.apex);
  let cnt={m:P0.length,traces:[new Set(),new Set(),new Set()]};
  for(let Qr of queries){
   let {c,d,r2}=Qr;A(norm(c).sub(r2).eq(d)&&r2.cmp(0)>0,"actual positive radius");
   queryChecks++;let k=d.cmp(0)+1;classes[k]++;
   let H=new Set();
   for(let p of P0){
    let pwr=norm(sub(p.X,c)).sub(r2);realPowerChecks++;
    if(!p.Y){A(pwr.eq(d),"pole exact power");poleChecks++}
    else {
     let x2=norm(p.X), expr=q(1).sub(dot(c,p.Y).mul(2)).add(d.mul(norm(p.Y)));
     A(pwr.eq(expr.mul(x2)),"strict signed inversion identity");signChecks++;
     if(Qr.trans){let p0=norm(sub(p.Y,Qr.source)).sub(Qr.sourceR);A(pwr.cmp(0)===p0.cmp(0),"lower witness strict trace survives inversion");strictTransferChecks++}
    }
    if(pwr.cmp(0)<0)H.add(p.id);
   }
   if(!H.size||H.size>12)continue;
   let j=H.size;shallow[k]++;cnt.traces[k].add([...H].join(","));
   if(O)A(H.has(O.id)===(d.cmp(0)<0),"pole included precisely for exterior");
   if(Qr.trans)transferTraces.add([...H].join(","));
   if(d.cmp(0)>0){
    let C=sub(scale(c,q(1).div(d)),apex),D=norm(C).sub(r2.div(d.pow(2)));
    if(AA){A(H.has(AA.id)===(D.cmp(0)<0),"common apex hit check");apexChecks++}
    for(let r of rm){
     if(D.cmp(0)>0){
      let before=r.filter(p=>p.x.pow(2).cmp(D)<0).slice(-j);
      let after=r.filter(p=>p.x.pow(2).cmp(D)>0).slice(0,j),equal=r.filter(p=>p.x.pow(2).eq(D)),bank=new Set([...before,...after,...equal].map(p=>p.id));
      for(let p of r)if(H.has(p.id)){
       A(bank.has(p.id),"true concurrent shallow trace after inversion");interiorRankChecks++;
       let t=dot(C,p.u);A(t.cmp(0)>0&&t.pow(2).cmp(D)>0,"common radial reference exact");interiorReferenceChecks++;
      }
     }else {let missing=false;for(let p of r){if(H.has(p.id)){A(!missing,"radial prefix after inversion");radialPrefixChecks++}else missing=true}}
    }
   }else for(let l of lm){
    let S=new Set([...l.slice(0,j),...l.slice(-j)].map(a=>a.id));
    for(let p of l)if(H.has(p.id)){A(S.has(p.id),"exterior or halfspace endpoints");if(d.cmp(0)<0)exteriorEndpointChecks++;else halfspaceEndpointChecks++}
   }
  }
  banks.push({g,m:cnt.m,traceNumber:cnt.traces.map(s=>s.size)});
 }
}
const result={banks,circlePointChecks,sharedPointChecks,involutionChecks,queryChecks,realPowerChecks,signChecks,interiorReferenceChecks,interiorRankChecks,exteriorEndpointChecks,halfspaceEndpointChecks,radialPrefixChecks,poleChecks,apexChecks,strictTransferChecks,distinctTransferredShallowTraces:transferTraces.size};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
