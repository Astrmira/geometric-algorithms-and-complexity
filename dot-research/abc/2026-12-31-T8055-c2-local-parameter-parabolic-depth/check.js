'use strict';
// Actual local padded grid + tangent subball + exact angular depth control.
const B=BigInt,A=(x,m)=>{if(!x)throw Error(m);},ab=x=>x<0n?-x:x,dot=(a,b)=>a.reduce((z,x,j)=>z+x*b[j],0n),norm=a=>dot(a,a),sub=(a,b)=>a.map((x,j)=>x-b[j]),max=a=>a.reduce((x,y)=>x>y?x:y),floor=(x,d)=>x>=0n?x/d:-((-x+d-1n)/d);
const pow=(p,c,r2)=>r2-norm(sub(p,c));
let st={physicalStocks:0,actualBalls:0,paddedCubeChecks:0,actualGridMemberships:0,wholeGridIncidences:0,actualTangentBalls:0,exactTangentPowerChecks:0,outsideContainmentChecks:0,localNormalizedParamSeparationChecks:0,containedHitChecks:0,angularCapFixtures:0,parabolicDepthCertificates:0};
function padded(c,r){let L=1n;while(L<8n*r)L*=2n;let o=c.map(x=>{for(let sh of [0n,L/2n]){let a=sh+floor(x-sh,L)*L;if(a<x-r&&x+r<a+L)return a;}throw Error('missing shift');});return{o,L};}
function q(c,numR,o,L,D=1n){let a=c.map((x,j)=>x-D*o[j]);return[D*D*L*L,...a.map(v=>-2n*v*D*L),norm(a)-numR*numR];}
function unit(n){A(norm(n.v)===n.D*n.D,'rational physical unit direction');return n;}
let dirs=[unit({v:[1n,0n,0n],D:1n}),unit({v:[0n,-1n,0n],D:1n}),unit({v:[0n,0n,1n],D:1n}),unit({v:[3n,4n,0n],D:5n}),unit({v:[2n,-3n,6n],D:7n})];
for(let seed=1;seed<=9;seed++){let P=Array.from({length:42},(_,i)=>[B((i*13+seed)%101-50),B((i*i+seed*7)%89-44),B((i*11+3*seed)%97-48)]);
 st.physicalStocks++;
 for(let s=0;s<8;s++){let L=1n<<B(2+s),names=new Map;for(let sh=0;sh<8;sh++)for(let p of P){let cells=p.map((x,k)=>{let a=B(sh>>k&1)*L/2n;return String(floor(x-a,L));}),key=sh+':'+cells.join(',');names.set(key,(names.get(key)||0)+1);}let n=[...names.values()].reduce((a,b)=>a+b,0);A(n===P.length*8,'per-label per-scale grid incidence');st.wholeGridIncidences+=n;}
 for(let j=0;j<21;j++){let c=[B(j%13-6),B((j*7+seed)%17-8),B((j*11+seed)%19-9)],r=B(3+j%12)*(1n<<B(j%5)),{o,L}=padded(c,r);
 st.actualBalls++;A(8n*r<=L&&L<16n*r,'physical padded scale');st.paddedCubeChecks++;
 for(let i=0;i<P.length;i++){let hit=pow(P[i],c,r*r)>=0n;
 if(hit)A(P[i].every((x,h)=>o[h]<x&&x<o[h]+L),'all actual ball points within fixed padded grid cell');
 st.actualGridMemberships++;}
 let qb=q(c,r,o,L),mb=max(qb.map(ab));
 for(let n of dirs)for(let TN of [1n,2n,3n]){let TD=8n,D=TD*n.D,center=c.map((x,h)=>D*x+TN*r*n.v[h]),rS=(TD-TN)*n.D*r;
 let qc=q(center,rS,o,L,D),mc=max(qc.map(ab)),M=10000n;
 A(qb.some((x,h)=>M*ab(x*mc-qc[h]*mb)>mb*mc),'local projectively normalized tangent parameter leaves fine cell');st.localNormalizedParamSeparationChecks++;
 st.actualTangentBalls++;
 for(let p of P){let fp=pow(p,c,r*r),fc=pow(p.map(x=>x*D),center,rS*rS),v=sub(p,c),lin=r*n.D-dot(n.v,v);
 let expected=D*D*fp-2n*TN*r*D*lin;A(fc===expected,'true physical tangent subball power identity');st.exactTangentPowerChecks++;
 if(fc>=0n){A(fp>=0n,'actual tangent subset of original closed ball');st.containedHitChecks++;}if(fp<0n){A(fc<0n,'original physical outsider cannot enter tangent subball');st.outsideContainmentChecks++;}}
 }
 }
}
// Rational actual sphere directions, prescribed exact radial depths, exact parabolic cap certificate.
for(let h=0;h<41;h++){let U=20n,V=B(h-20),den=U*U+V*V,v=[U*U-V*V,2n*U*V,0n],sden=16n;
 let chordNum=2n*(den-v[0]);A(norm(v)===den*den,'actual true radial direction');
 for(let dp=1;dp<=15;dp++){let dDen=128n,dNum=B(dp),r=den*dDen,p=v.map(x=>x*(dDen-dNum)),depth=den*dNum;
 let tNum=1n,tDen=8n,F=pow(p,[0n,0n,0n],r*r),FC=pow(p.map(x=>x*tDen),[tNum*r,0n,0n],w((tDen-tNum)*r));
 function w(x){return x*x;}A(norm(p)===(r-depth)**2n,'exact actual radial depth');st.angularCapFixtures++;
 // Use exact angular size s²=chordNum/den. Certificate d>2t r s².
 if(depth*tDen*den>2n*tNum*r*chordNum){A(F>0n&&FC>0n,'actual angular parabolic depth implies tangent inclusion');st.parabolicDepthCertificates++;}
 }}
console.log(JSON.stringify({complete:true,physical:st},null,2));