'use strict';
// Exact physical coupled-anchor aperture and global chord-direction degeneration controls.
const B=BigInt,A=(x,m)=>{if(!x)throw Error(m);},ab=x=>x<0n?-x:x,dot=(a,b)=>a.reduce((z,x,j)=>z+x*b[j],0n),norm=a=>dot(a,a),sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const pow=(p,c,r2)=>r2-norm(sub(p,c));
let S=100000000n,balls=[[-S,0n,0n],[S,0n,0n],[-10n*S,0n,0n],[10n*S,0n,0n]],radii=[S*S,S*S,S*S/4n,S*S/4n],good=[[-S/2n,0n,0n],[S/2n,0n,0n],balls[2],balls[3]],bad=[[-1n,0n,0n],[1n,10000n,0n],balls[2],balls[3]],checks=0;
for(let P of [good,bad]){for(let i=0;i<4;i++)for(let j=0;j<4;j++){let g=pow(P[i],balls[j],radii[j]);A(g!==0n&&(g>0n)===(i===j),'real exclusive anchor rows');checks++;}
 A(16n*norm(sub(P[0],P[1]))<=norm(sub(P[2],P[3])),'short actual pair with fixed diameter witnesses');}
let aperture=P=>4n*(P[0][0]-P[1][0])**2n>=norm(sub(P[0],P[1]));
A(aperture(good)&&!aperture(bad),'independent anchor replacements can destroy chord aperture without changing incidence or shortness');
// Weak outsider inequalities can force a section; cannot replace by generic perturbation.
let weakCenters=[[1n,0n,0n],[-1n,0n,0n],[0n,1n,0n],[0n,-1n,0n],[0n,0n,1n],[0n,0n,-1n]].map(p=>p.map(x=>x*16n)),weak=0;
for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++)for(let z=-4;z<=4;z++){let p=[B(x),B(y),B(z)];if(norm(p)>=64n)continue;
 let miss=weakCenters.every(c=>pow(p,c,256n)<=0n);A(miss===(x===0&&y===0&&z===0),'actual weak section on rational test grid');weak++;}
let stats={stocks:0,anchors:0,shortChords:0,apertureChecks:0,determinantChecks:0,globalSpanChecks:0,normalDirectionChecks:0,componentChecks:0,maxComponents:0},D=1000000n,E=1000n;
function stock(line,z){let P=[];for(let group=0;group<4;group++)for(let i=0;i<7;i++){
 let x=D*B(30*group+z)+D*B(i)/10n,y=line?B((i*i+z)%11):D*B((2*i+z)%7)/20n,zz=B((i*7+group+z)%17);
 P.push([x,y,zz]);}return P;}
function pairs(P){let all=[],max=0n;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let v=sub(P[i],P[j]),l=norm(v);if(l>max)max=l;all.push({i,j,v,l});}return{diam2:max,edges:all.filter(e=>e.l>0n&&16n*e.l<=max)};}
for(let line of [true,false]){let C=[],V=Array.from({length:17},(_,i)=>line?[B(i%3),D*B(i+1),D*B(18-i)]:[B(i%7-3),B(i%5-2),D]);let stocks=[];
 for(let z=1;z<=5;z++){let P=stock(line,z),F=pairs(P);stocks.push({P,F});stats.stocks++;stats.anchors+=P.length;
 for(let e of F.edges){C.push(e.v);stats.shortChords++;
  for(let d of V){A(dot(e.v,d)**2n*E*E<=e.l*norm(d),'tiny physical aperture across all chosen actual lines');stats.apertureChecks++;}}}
 let e=C[0],f=C.reduce((a,b)=>norm(cross(b,e))*norm(a)>norm(cross(a,e))*norm(b)?b:a,C[0]),n=cross(e,f);
 for(let k=0;k<1800;k++){let a=C[(17*k+3)%C.length],b=C[(31*k+7)%C.length],c=C[(127*k+9)%C.length],det=dot(a,cross(b,c));
 A(det*det*E*E<=9n*norm(a)*norm(b)*norm(c),'global three-chord determinant control');stats.determinantChecks++;}
 if(line){for(let c of C){A(norm(cross(e,c))*100n*100n<=norm(e)*norm(c),'near common chord line');stats.globalSpanChecks++;} }
 else{A(100n*norm(n)>=norm(e)*norm(f),'robust physical chord pair');for(let c of C){A(dot(n,c)**2n*E*E<=900n*norm(n)*norm(c),'all short chords near same actual plane');stats.globalSpanChecks++;}
 for(let d of V){A(norm(cross(n,d))*E*E<=900n*norm(n)*norm(d),'actual lines near same plane normal');stats.normalDirectionChecks++;}}
 for(let {P,F} of stocks){let L=P.map((_,i)=>i);function root(i){while(L[i]!==i)i=L[i];return i;}
 for(let {i,j} of F.edges)L[root(i)]=root(j);
 let G=new Map;for(let i=0;i<P.length;i++){let r=root(i);if(!G.has(r))G.set(r,[]);G.get(r).push(P[i]);}A(G.size<=729,'short chord connected components packing');stats.maxComponents=Math.max(stats.maxComponents,G.size);
 for(let points of G.values())for(let p of points){let w=sub(p,points[0]);if(line)A(norm(cross(e,w))*100n<=F.diam2*norm(e),'component close to parallel actual line');else A(dot(n,w)**2n*100n<=F.diam2*norm(n),'component close to parallel actual plane');stats.componentChecks++;}}
}
// Capacity margins permitting exp(-gamma*m) favorable-block and column fractions;
// choose a conservative integer surrogate 2^(-m/128) for the small exponent.
let capacity={depths:0,layerPairs:0,minBits:1e9};
for(let m=256;m<=768;m+=32){let Q=e=>16n**B(e),loss=Math.ceil(m/128),den=2n**B(loss)*B(m)**8n;
 // For large m, a polynomial thinning loss plus tiny exponential remains below q^j vs q^(j-O(m)).
 for(let i=m/2;i<=5*m/8;i++)for(let j=3*m/4;j<=7*m/8;j++){
  let lo=Q(j)/den,hi=2n*Q(i)+(Q(m/16)+B(1000*m*m))*Q(j-i)+Q(m/16);
  A(lo>hi,'exponentially sparse favorable aperture still exceeds descendant capacity');capacity.layerPairs++;capacity.minBits=Math.min(capacity.minBits,lo.toString(2).length-hi.toString(2).length);}
 capacity.depths++;}
console.log(JSON.stringify({complete:true,coupledAnchor:{physicalQueries:balls.length,exactMemberships:checks,goodAperture:aperture(good),independentBadAperture:aperture(bad),weakSectionGridChecks:weak},geometry:stats,capacity},null,2));