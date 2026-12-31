'use strict';
// Exact off-query-line Euclidean tube chart, arbitrary ambient integer coordinates.
// Model costs are exact comparisons/arithmetic, not bit/wall-clock guarantees.
const bi=BigInt,sg=x=>x<0n?-1:x>0n?1:0,ab=x=>x<0n?-x:x;
const gcd=(a,b)=>{a=ab(a);b=ab(b);while(b){let c=a%b;a=b;b=c;}return a;};
function rat(n,d=1n){n=bi(n);d=bi(d);if(!d)throw Error('zero denominator');if(d<0n){n=-n;d=-d;}let g=gcd(n,d);n/=g;d/=g;return{k:'q:'+n+'/'+d,n,d,type:0};}
function cc(x,y){return sg(x.n*y.d-y.n*x.d);}
function isqrt(n){if(n<0n)throw Error('negative sqrt');if(n<2n)return n;let x=1n<<bi((n.toString(2).length+1)>>1);
 for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y;}}
function roots(a,b,c){
 if(!a){if(!b)return[];return[rat(-c,b)];}let g=gcd(gcd(a,b),c);a/=g;b/=g;c/=g;if(a<0n){a=-a;b=-b;c=-c;}
 let disc=b*b-4n*a*c;if(disc<0n)return[];let f=isqrt(disc);if(f*f===disc){let U=rat(-b-f,2n*a),V=rat(-b+f,2n*a);return U.k===V.k?[U]:[U,V];}
 return [-1n,1n].map(s=>({type:1,k:'i:'+a+','+b+','+c+','+s,a,b,c,s,disc,cache:new Map}));
}
function box(t,bits){if(!t.type)return[t,t];if(t.cache.has(bits))return t.cache.get(bits);
 let n=1n<<bi(bits),f=isqrt(t.disc*n*n),den=2n*t.a*n;
 let l=t.s<0n?-t.b*n-f-1n:-t.b*n+f,h=l+1n,r=[rat(l,den),rat(h,den)];t.cache.set(bits,r);return r;}
function sep(x,y){for(let b=4;;b*=2){let [xl,xh]=box(x,b),[yl,yh]=box(y,b);
 if(cc(xh,yl)<0)return[-1,xh,yl];if(cc(yh,xl)<0)return[1,yh,xl];}}
function cmp(x,y){if(x.k===y.k)return 0;if(!x.type&&!y.type)return cc(x,y);return sep(x,y)[0];}
function sampleBetween(x,y){if(x&&y){let [_,l,h]=sep(x,y);return rat(l.n*h.d+h.n*l.d,2n*l.d*h.d);}
 if(x){let h=box(x,4)[1];return rat(h.n+h.d,h.d);}if(y){let l=box(y,4)[0];return rat(l.n-l.d,l.d);}return rat(0);}
function polySign(f,t){let [a,b,c]=f;if(!t.type)return sg(a*t.n*t.n+b*t.n*t.d+c*t.d*t.d);
 let u=b*t.a-a*t.b,v=c*t.a-a*t.c;if(!u)return sg(v);return sg(u)*cmp(t,rat(-v,u));}
function sub(a,b,A=1n,B=1n){return a.map((x,i)=>A*x-B*b[i]);}
function uniqRoots(forms){let M=new Map;for(let f of forms)for(let t of roots(...f))M.set(t.k,t);return[...M.values()].sort(cmp);}
function cutCells(cuts){let C=[];for(let i=0;i<=cuts.length;i++){C.push({pt:sampleBetween(i?cuts[i-1]:null,i<cuts.length?cuts[i]:null),endpoint:false});if(i<cuts.length)C.push({pt:cuts[i],endpoint:true});}return C;}
function distPolys(P,line){let O=line.origin.map(bi),u=line.slope.map(bi),A=u.reduce((z,v)=>z+v*v,0n);if(!A)throw Error('line direction zero');
 return P.map(p=>{let h=p.map((v,i)=>bi(v)-O[i]);return[A,-2n*h.reduce((z,x,i)=>z+x*u[i],0n),h.reduce((z,x)=>z+x*x,0n)];});}

function compact(F,ids){
 if(!ids.length)return {cuts:[],open:[-1],point:[],contactLines:0};
 let lines=[...ids].sort((i,j)=>sg(F[j][1]-F[i][1])||sg(F[i][2]-F[j][2])||i-j);
 let Q=[];for(let i of lines)if(!Q.length||F[i][1]!==F[Q[Q.length-1]][1])Q.push(i);
 let hull=[],starts=[];for(let i of Q){let cross=null;
   while(hull.length){let j=hull[hull.length-1];cross=rat(F[i][2]-F[j][2],F[j][1]-F[i][1]);
     // Equality keeps a zero-length exposed interval, possibly the sole winning ID at that t.
     if(hull.length>1&&cc(cross,starts[starts.length-1])<0){hull.pop();starts.pop();}else break;}
   if(!hull.length)cross=null;hull.push(i);starts.push(cross);}
 let cuts=[],open=[hull[0]],point=[];for(let j=1;j<hull.length;){let a=j,x=starts[j],best=hull[j-1];while(j<hull.length&&cc(starts[j],x)===0){best=Math.min(best,hull[j]);j++;}
  cuts.push(x);open.push(hull[j-1]);point.push(best);}
 return{cuts,open,point,contactLines:hull.length};
}
function lookup(T,t){let l=0,r=T.cuts.length,comparisons=0;while(l<r){let i=(l+r)>>1,z=cmp(t,T.cuts[i]);comparisons++;
 if(!z)return{winner:T.point[i],comparisons};if(z<0)r=i;else l=i+1;}return{winner:T.open[l],comparisons};}

function nonpos(B,Hsq,g,D,sign,closed){
 // sign is +1 (potential winner) or -1 (universal winner).
 let v;if(sign>0){v=B<0n?-1:sg(g*D*D*B*B-Hsq);}
 else{v=B>0n?1:-sg(g*D*D*B*B-Hsq);}
 return v<0||v===0&&closed;
}
function edge(A,B,Hsq,g,D,sign){
 // Unique root At+B=sign*sqrt(Hsq/g)/D. When norm=0 degeneracy
 // reduces to just the common rational root.
 let G=g*D*D,r=roots(G*A*A,2n*G*A*B,G*B*B-Hsq);
 return r[sg(A)===sign?r.length-1:0];
}
function segTree(arr,L,H){
 if(!arr.length)return null;let mid=(L+H)>>1,lo=[],hi=[],cover=[];
 for(let e of arr){if(e.h<mid)lo.push(e);else if(e.l>mid)hi.push(e);else cover.push(e);}
 return {mid,bylo:cover.slice().sort((a,b)=>a.l-b.l),byhi:cover.sort((a,b)=>b.h-a.h),lo:segTree(lo,L,mid-1),hi:segTree(hi,mid+1,H)};
}
function listAt(tree,t){
 let ids=[];while(tree){if(t===tree.mid){for(let e of tree.bylo)ids.push(e.id);break;}
 if(t<tree.mid){for(let e of tree.bylo){if(e.l>t)break;ids.push(e.id);}tree=tree.lo;}
 else{for(let e of tree.byhi){if(e.h<t)break;ids.push(e.id);}tree=tree.hi;}}
 return ids;
}
function eventSlot(cuts,t){let l=0,r=cuts.length;while(l<r){let m=(l+r)>>1,sgn=cmp(t,cuts[m]);if(!sgn)return 2*m+1;if(sgn<0)r=m;else l=m+1;}return 2*l;}
function build(P0,line,anchors,radNum,radDen=1){
 let P=P0.map(a=>a.map(bi)),o=line.origin.map(bi),u=line.slope.map(bi),g=u.reduce((s,x)=>s+x*x,0n),N=P.length;
 let D=bi(radDen),R=bi(radNum);if(D<=0n||R<0n||!g||!N||!anchors.length||anchors.some(i=>!Number.isInteger(i)||i<0||i>=N)||new Set(anchors).size!==anchors.length)throw Error('bad chart');
 if(o.length!==u.length||P.some(p=>p.length!==u.length))throw Error('dimension');
 let F=distPolys(P,line),loc=compact(F,anchors),charts=new Map;
 for(let i of anchors){let M=new Map,rows=[];
 for(let j=0;j<N;j++)if(j!==i){let h=P[j].map((v,l)=>v-P[i][l]),d=h.reduce((s,x,z)=>s+x*u[z],0n),w=h.reduce((s,x)=>s+x*x,0n);
 let Z=g*w-d*d,Hsq=4n*R*R*Z,A=F[j][1]-F[i][1],B=F[j][2]-F[i][2],closed=j<i;
 let desc=sign=>{if(!A)return {all:nonpos(B,Hsq,g,D,sign,closed)};
 let x=edge(A,B,Hsq,g,D,sign);M.set(x.k,x);return{x,A,closed};};
 rows.push({j,p:desc(1),c:desc(-1)});}
 let cuts=[...M.values()].sort(cmp),Q=new Map(cuts.map((x,j)=>[x.k,2*j+1])),T=2*cuts.length;
 let ar=(r)=>{if('all' in r)return r.all?[0,T]:null;let h=Q.get(r.x.k);if(r.A>0n)return[0,r.closed?h:h-1];return[r.closed?h:h+1,T];};
 let pc=Array(T+2).fill(0),cc=Array(T+2).fill(0),possible=[],uncertain=[];
 const add=(z,l,h)=>{z[l]++;z[h+1]--;};
 for(let {j,p,c} of rows){let P=ar(p),C=ar(c);if(!P)continue;add(pc,...P);possible.push({id:j,l:P[0],h:P[1]});
 if(C){if(C[0]<P[0]||C[1]>P[1])throw Error('bad containment');add(cc,...C);
 if(P[0]<C[0])uncertain.push({id:j,l:P[0],h:C[0]-1});if(C[1]<P[1])uncertain.push({id:j,l:C[1]+1,h:P[1]});}
 else uncertain.push({id:j,l:P[0],h:P[1]});}
 for(let j=1;j<=T;j++){pc[j]+=pc[j-1];cc[j]+=cc[j-1];}
 charts.set(i,{cuts,pc,cc,possible:segTree(possible,0,T),uncertain:segTree(uncertain,0,T),storedIntervals:possible.length+uncertain.length});
 }
 return {P,o,u,g,F,loc,charts,D,R};
}
function query(T,Q,den=1,anchor=null){
 let q=Q.map(bi),m=bi(den);if(m<=0n||q.length!==T.u.length)throw Error('bad query');
 let h=q.map((x,j)=>x-m*T.o[j]),v=h.reduce((s,x,j)=>s+x*T.u[j],0n),w=h.reduce((s,x)=>s+x*x,0n);
 if((T.g*w-v*v)*T.D*T.D>T.R*T.R*m*m*T.g)return{inside:false};
 let t=rat(v,m*T.g),i=anchor===null?lookup(T.loc,t).winner:anchor,C=T.charts.get(i);if(!C)throw Error('missing anchor');
 let b=eventSlot(C.cuts,t),low=1+C.cc[b],high=1+C.pc[b],cache=new Map;
 const dist=id=>{if(cache.has(id))return cache.get(id);let s=T.P[id].reduce((a,x,j)=>{let d=q[j]-m*x;return a+d*d;},0n);cache.set(id,s);return s;};
 const order=(a,b)=>sg(dist(a)-dist(b))||a-b;
 return{inside:true,id:i,t,low,high,reads:()=>cache.size,possible:()=>listAt(C.possible,b),uncertain:()=>listAt(C.uncertain,b),
 exactRank:()=>{if(low===high)return low;let n=low;for(let j of listAt(C.uncertain,b))if(order(j,i)<0)n++;return n;},
 prefix:(k,fullFallback=false)=>{if(!Number.isInteger(k)||k<1||k>T.P.length)throw Error('bad k');
 let ids=[i,...listAt(C.possible,b)].sort(order),rank=ids.indexOf(i)+1;
 if(k<=rank)return{certified:true,ids:ids.slice(0,k),rank,full:false};
 if(!fullFallback)return{certified:false,ids:null,rank,full:false};
 return{certified:true,ids:T.P.map((_,j)=>j).sort(order).slice(0,k),rank,full:true};}};
}
module.exports={build,query,eventSlot,listAt,cmp,polySign,sub,rat,cutCells};
