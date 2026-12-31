'use strict';
// Dependency-free exact 1D query-flat validator and landmark locator. All
// coordinates are integers; queries may be rational or real quadratic roots.
// Small-instance minimum-hitting-set routine deliberately capped at 20 sites.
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
function enumerate(P,lines,ks,etaNum=1,etaDen=4,gcapNum=2,gcapDen=1){
 let N=P.length;if(N>20)throw Error('small reference: N<=20');let den=bi(etaDen)**2n,num=(bi(etaDen)+bi(etaNum))**2n;
 let atlas=[],sets=ks.map(()=>new Set);
 for(let line of lines){let F=distPolys(P,line),forms=[];
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){if(i<j)forms.push(sub(F[i],F[j]));forms.push(sub(F[i],F[j],den,num));}
 let cuts=uniqRoots(forms),cells=cutCells(cuts);
 for(let z of cells){let t=z.pt,order=F.map((_,i)=>i).sort((i,j)=>polySign(sub(F[i],F[j]),t)||i-j);
 z.res=ks.map((k,j)=>{let kth=order[k-1],count=0,eq=0;
   for(let i=0;i<N;i++){let c=polySign(sub(F[i],F[kth],den,num),t);if(c<=0)count++;if(!c)eq++;}
   let eligible=bi(count)*bi(gcapDen)<=bi(gcapNum)*bi(k);
   let mask=order.slice(0,k).reduce((a,i)=>a|(1<<i),0);
   if(eligible)sets[j].add(mask);
   return {eligible,mask,expandedCount:count,expandedEquality:eq,cutTie:k<N&&polySign(sub(F[kth],F[order[k]]),t)===0};
  });}
 atlas.push({F,cuts,cells});}
 return{atlas,sets:sets.map(F=>[...F]),ks,N};
}
function pop(n){let i=0;while(n){n&=n-1;i++;}return i;}
function minimumMask(sets,N){if(N>20)throw Error('exponential finite reference; N<=20');let best=(1<<N)-1,nb=N;
 for(let x=0;x<(1<<N);x++){let f=pop(x);if(f>=nb)continue;if(sets.every(s=>(s&x)!==0)){best=x;nb=f;}}return best;}
function buildLocator(F,mask){let ids=F.flatMap((_,i)=>mask&(1<<i)?[i]:[]);if(!ids.length)return{cuts:[],wins:[-1]};
 let forms=[];for(let i of ids)for(let j of ids)if(j<i)forms.push(sub(F[i],F[j]));
 let cuts=uniqRoots(forms),wins=cutCells(cuts).map(({pt})=>ids.reduce((a,b)=>{let z=polySign(sub(F[b],F[a]),pt);return z<0||z===0&&b<a?b:a;},ids[0]));
 return {cuts,wins};}
function lookup(locator,t){let l=0,h=locator.cuts.length,n=0;while(l<h){let m=(l+h)>>1,z=cmp(t,locator.cuts[m]);n++;if(!z)return{winner:locator.wins[2*m+1],comparisons:n};
 if(z<0)h=m;else l=m+1;}return{winner:locator.wins[2*l],comparisons:n};}
module.exports={rat,cmp,polySign,sub,enumerate,minimumMask,buildLocator,lookup,pop};
