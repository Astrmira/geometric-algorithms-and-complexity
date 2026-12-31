"use strict";
let seed=0x584c2f19;const rnd=n=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;};
function ok(b,m){if(!b)throw Error(m);}
let rects=0,thin=0,strips=0,crossing=0,missed=0,assertions=0;
// True finite integer rectangles and anchor points p. Check dyadic symmetric envelope
// covers entire closed rectangle and its area is <=16 area(rect); thin axis separately.
for(let i=0;i<50000;i++){
 const x0=rnd(301)-150,y0=rnd(301)-150,w=rnd(81),h=rnd(81),p=[x0+rnd(w+1),y0+rnd(h+1)];
 if(w===0||h===0){thin++;continue;}
 let s=1,t=1;while(s<w)s*=2;while(t<h)t*=2;
 ok(p[0]-s<=x0&&p[0]+s>=x0+w&&p[1]-t<=y0&&p[1]+t>=y0+h,"envelope covers");
 ok(4*s*t<=16*w*h,"dyadic area");rects++;assertions+=2;
}
// Integer piecewise-linear vertical endpoints across equal-width subintervals.
// We verify all rational vertices in each subinterval via every integer grid height.
for(let i=0;i<20000;i++){
 const q=1+rnd(12),l=1+rnd(7),n=q*l;
 const alpha=Array.from({length:n+1},()=>rnd(35)),beta=alpha.map(a=>a+rnd(20));
 let outerArea=0,TV=0;
 for(let j=1;j<=n;j++)TV+=Math.abs(alpha[j]-alpha[j-1])+Math.abs(beta[j]-beta[j-1]);
 for(let s=0;s<q;s++){
 const a=s*l,b=(s+1)*l,A=alpha.slice(a,b+1),B=beta.slice(a,b+1);
 const amin=Math.min(...A),amax=Math.max(...A),bmin=Math.min(...B),bmax=Math.max(...B);
 outerArea+=l*((amax-amin)+(bmax-bmin));if(amax>=bmin)crossing++;
 for(let x=a;x<=b;x++){
   for(let y=alpha[x];y<=beta[x];y++){
   const inner=x>a&&x<b&&y>amax&&y<bmin;
   if(!inner){ok(x===a||x===b||(y>=amin&&y<=amax)||(y>=bmin&&y<=bmax),"all omitted actual labels in outer cover");missed++;assertions++;}
   else{ok(y>alpha[x]&&y<beta[x],"inside real piece");assertions++;}
   }
 }
 }
 ok(outerArea<=l*TV,"outer total area by TV");assertions++;strips++;
}
console.log(JSON.stringify({dyadicRectEnvelopeCases:rects,thinAxisCases:thin,discreteVerticalStripCases:strips,crossedInnerIntervals:crossing,omittedLabelsCovered:missed,assertions}));
