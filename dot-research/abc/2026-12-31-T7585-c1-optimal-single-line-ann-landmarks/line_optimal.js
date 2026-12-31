'use strict';
// Exact 1D query-flat landmark optimization, with optional growth eligibility.
// Original integer vectors of any ambient dimension; no packages or N<=20 cap.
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

function atlas(P,line,ks,options={}){
 let D=bi(options.etaDen??4),N=bi(options.etaNum??1),H=options.growthNum===null?null:bi(options.growthNum??2),hden=bi(options.growthDen??1);
 if(D<=0n||N<=0n||hden<=0n||H!==null&&H<=0n)throw Error('positive input ratios required');
 if(ks.some(k=>!Number.isInteger(k)||k<1||k>P.length))throw Error('rank outside stock');
 let d=D*D,e=(N+D)**2n,F=distPolys(P,line),forms=[];
 for(let i=0;i<F.length;i++)for(let j=0;j<F.length;j++){if(i<j)forms.push(sub(F[i],F[j]));if(H!==null)forms.push(sub(F[i],F[j],d,e));}
 let cuts=uniqRoots(forms),cells=cutCells(cuts),perRank=ks.map(()=>[]);
 for(let c of cells){let t=c.pt,order=F.map((_,i)=>i).sort((i,j)=>polySign(sub(F[i],F[j]),t)||i-j);
  c.rows=ks.map((k,j)=>{let x=order[k-1],v=H===null?0:F.filter(y=>polySign(sub(y,F[x],d,e),t)<=0).length;
   if(H!==null&&bi(v)*hden>bi(k)*H)return null;
   let ids=order.slice(0,k);perRank[j].push({t,ids});return ids;});
 }
 return{F,cuts,cells,perRank,ks};
}
function minimumLabels(rows,n){
 let seen=Array(n).fill(-2),last=Array(n),far=Array(rows.length),win=Array(rows.length);
 for(let i=rows.length-1;i>=0;i--){let best=-1,end=-1;
  for(let id of rows[i]){if(seen[id]!==i+1)last[id]=i;seen[id]=i;
   if(last[id]>end||last[id]===end&&id<best){best=id;end=last[id];}}
  if(best<0)throw Error('eligible prefix cannot be empty');win[i]=best;far[i]=end;}
 let labels=[],runs=[];for(let i=0;i<rows.length;){let id=win[i];labels.push(id);runs.push({i,end:far[i],id});i=far[i]+1;}
 return{labels:[...new Set(labels)],runs};
}
function minimumCostLabels(rows,costs){
 let n=costs.length,C=costs.map(bi);if(C.some(v=>v<0n))throw Error('nonnegative costs required');
 let seen=Array(n).fill(-2),last=Array(n),next=Array(rows.length),ids=Array(rows.length),dp=Array(rows.length+1).fill(0n);
 for(let i=rows.length-1;i>=0;i--){let best=null,w=-1,end=-1;
   for(let id of rows[i]){if(seen[id]!==i+1)last[id]=i;seen[id]=i;
    let r=last[id],v=C[id]+dp[r+1];if(best===null||v<best||v===best&&(r>end||r===end&&id<w)){best=v;w=id;end=r;}}
   if(best===null)throw Error('no accepted label');dp[i]=best;next[i]=end+1;ids[i]=w;}
 let used=new Set,runs=[];for(let i=0;i<rows.length;){used.add(ids[i]);runs.push({i,end:next[i]-1,id:ids[i]});i=next[i];}
 return{cost:dp[0],labels:[...used],runs};
}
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
module.exports={atlas,minimumLabels,minimumCostLabels,compact,lookup,rat,cmp,sub,polySign,distPolys};
