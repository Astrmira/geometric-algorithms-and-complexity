'use strict';
const A=(x,m)=>{if(!x)throw Error(m||'assert')};
const pc=x=>{let c=0;while(x){x&=x-1;c++;}return c;};
function C(n,k){if(k<0||k>n)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return r;}
function gateAllowed(h,e,p,S){if(!(S>>p&1)||pc(S)<3||!(pc(S)&1))return false;let k=0;for(let i=(e+1)%h;i!==p;i=(i+1)%h)if(S>>i&1)k++;return 2*k+1===pc(S);}
function cyclic(x,y,z,N){return ((y-x+N)%N)<((z-x+N)%N);}
function crossing(h,g,t){let a=2*g.p,b=2*g.e+1,c=2*t.p,d=2*t.e+1,N=2*h;return a!==c&&b!==d&&cyclic(a,c,b,N)!==cyclic(a,d,b,N);}
function arcCount(h,x,y,omit){let z=0,N=2*h;for(let i=0;i<h;i++)if(!omit.includes(i)&&cyclic(x,2*i,y,N)&&2*i!==x)z++;return z;}
let R={hBanks:0,groups:0,pairs:0,positiveIntersections:0,sameAnchorPairs:0,crossingPairs:0,noncrossingPairs:0,gradeChecks:0,codesChecked:0};
for(let h=3;h<=10;h++){
 let G=[];for(let e=0;e<h;e++)for(let p=0;p<h;p++)if(p!==e&&p!==(e+1)%h){let L=[];for(let S=1;S<(1<<h);S++)if(gateAllowed(h,e,p,S))L.push(S);G.push({e,p,L});R.groups++;R.codesChecked+=L.length;}
 for(let i=0;i<G.length;i++)for(let j=i+1;j<G.length;j++){let g=G[i],f=G[j],I=g.L.filter(S=>f.L.includes(S)),hist={};for(let S of I)hist[pc(S)]=(hist[pc(S)]||0)+1;R.pairs++;if(I.length)R.positiveIntersections++;
 let counts={};
 if(g.p===f.p){R.sameAnchorPairs++;let N=2*h,p=2*g.p,ee=2*g.e+1,ff=2*f.e+1;if((ee-p+N)%N>(ff-p+N)%N)[ee,ff]=[ff,ee];let a=arcCount(h,p,ee,[g.p]),d=arcCount(h,ff,p,[g.p]);for(let r=1;r<=h;r++)counts[2*r+1]=C(a,r)*C(d,r);A(I.length===C(a+d,a)-1);}
 else if(crossing(h,g,f)){R.crossingPairs++; // rotate/reverse circle so p,q,e,f order
 let N=2*h,p=2*g.p,q=2*f.p,e=2*g.e+1,t=2*f.e+1,reverse=false;if(!cyclic(p,q,e,N)){reverse=true;[p,q,e,t]=[(-p+N)%N,(-q+N)%N,(-e+N)%N,(-t+N)%N];}
 let map=z=>reverse?(-z+N)%N:z;A(cyclic(p,q,e,N)&&cyclic(q,e,t,N)&&cyclic(e,t,p,N));
 function ac(x,y){let v=0;for(let k=0;k<h;k++)if(k!==g.p&&k!==f.p&&cyclic(x,map(2*k),y,N))v++;return v;}
 let a=ac(p,q),b=ac(q,e),c=ac(e,t),d=ac(t,p);A(a+b+c+d===h-2);
 for(let u=0;u<=a;u++)for(let v=0;v<=b;v++){let s=2*(u+v)+3;counts[s]=(counts[s]||0)+C(a,u)*C(c,u+1)*C(b,v)*C(d,v);}A(I.length===C(a+c,a+1)*C(b+d,b));}
 else {R.noncrossingPairs++;A(I.length===0);}
 for(let s=3;s<=h;s+=2){A((hist[s]||0)===(counts[s]||0));R.gradeChecks++;}
 }
 R.hBanks++;
}
console.log(JSON.stringify(R,null,2));
