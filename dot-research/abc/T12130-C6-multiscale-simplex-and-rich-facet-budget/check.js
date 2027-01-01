"use strict";
const A=(x,m)=>{if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c;}return a;};
function det(M){let a=M.map(r=>r.slice()),n=a.length,prev=1n,sgn=1n;if(!n)return 1n;for(let i=0;i<n-1;i++){if(!a[i][i]){let j=i+1;while(j<n&&!a[j][i])j++;if(j===n)return 0n;[a[i],a[j]]=[a[j],a[i]];sgn=-sgn;}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++){let x=a[j][k]*p-a[j][i]*a[i][k];A(x%prev===0n,"Bareiss");a[j][k]=x/prev;}for(let j=i+1;j<n;j++)a[j][i]=0n;prev=p;}return sgn*a[n-1][n-1];}
function comb(n,k){let out=[];function rec(i,q){if(q.length===k){out.push(q.slice());return;}for(let j=i;j+k-q.length<=n;j++){q.push(j);rec(j+1,q);q.pop();}}rec(0,[]);return out;}
const key=a=>a.slice().sort((a,b)=>a-b).join(","),dot=(a,b)=>a.reduce((m,x,i)=>m+x*b[i],0n),prime=a=>{let g=a.reduce(gcd,0n)||1n;return a.map(x=>x/g)};
function cov(Q){return prime(Array.from({length:Q.length+1},(_,j)=>(j%2?-1n:1n)*det(Q.map(r=>r.filter((_,i)=>i!==j)))));}
function old(k){return Array.from({length:k},(_,i)=>{let t=2n**BigInt(i+1),D=5n*(1n+t*t)**2n,U=[3n*(1n-t**4n),6n*t*(1n+t*t),4n*(1n-6n*t*t+t**4n),16n*t*(1n-t*t)];A(dot(U,U)===D*D,"unit macro");return prime(U.concat(D));});}
function facetList(P){let out=new Map();for(let Q of comb(P.length,4)){let n=cov(Q.map(i=>P[i]));if(n.every(x=>!x))continue;let sg=0,close=Q.slice(),ok=true;for(let j=0;j<P.length;j++)if(!Q.includes(j)){let v=dot(n,P[j]);stats.supportSigns++;if(!v){close.push(j);continue;}let s=v>0n?1:-1;if(sg&&sg!==s){ok=false;break;}sg=s;}if(ok&&sg)out.set(key(close),{I:close.sort((a,b)=>a-b),n:n.map(x=>x*BigInt(-sg))});}return [...out.values()];}
function expected(k){let out=new Set();for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){let a=[i,(i+1)%k],b=[j,(j+1)%k],z=[...new Set([...a,...b])];if(z.length===4)out.add(key(z));}return out;}
function independent3(U,a,b){return comb(4,3).some(q=>det([U,a,b].map(v=>q.map(i=>v[i])))!==0n);}
function maxCoplanar(U,N){let best=0,checks=0;for(let i=0;i<N.length;i++)for(let j=0;j<i;j++)if(independent3(U,N[i],N[j])){let m=0;for(let h=0;h<N.length;h++){if(!det([U,N[i],N[j],N[h]]))m++;checks++;}best=Math.max(best,m);}A(best>=2,"span projected normals");stats.normalTests+=checks;return best;}
function tangentOrth(U,N){for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)if(U[a]*N[b]!==U[b]*N[a]){let c=[0,1,2,3].find(i=>i!==a&&i!==b),v=Array(4).fill(0n);v[a]=U[b]*N[c]-U[c]*N[b];v[b]=U[c]*N[a]-U[a]*N[c];v[c]=U[a]*N[b]-U[b]*N[a];A(v.some(x=>x)&&dot(v,U)===0n&&dot(v,N)===0n,"tangent tie");return prime(v);}throw Error("parallel");}
function daughter(P,v,K,sign){let U=P.slice(0,4),D=P[4],V=v.map(x=>x*BigInt(sign)),r=dot(V,V),den=K*K+r,nn=U.map((u,j)=>(K*K-r)*u+2n*K*D*V[j]),dd=D*den;A(dot(nn,nn)===dd*dd,"daughter unit");return prime(nn.concat(dd));}

let stats={macroBanks:0,macroFacets:0,childFacets:0,transversals:0,actualSimplex:0,possibleProtected:0,totalExcess:0,allNodeBounds:0,supportSigns:0,normalTests:0,details:[],equatorial:null};
// Exact Cayley rotation in plane span(original u, fixed old tangent w).
// Its derivative at u is 2w. Rational denominators multiply, not square.
function turn(P,O,w,K,s){let U=O.slice(0,4),D=O[4],x=P.slice(0,4),E=P[4],M=w.reduce((m,x)=>abs(x)>m?abs(x):m,0n),H=M*K,r=dot(w,w);A(dot(U,w)===0n&&M>0n,"tangent");function B(y){let a=dot(U,y),b=dot(w,y);return w.map((v,i)=>v*a-U[i]*b);}let b=B(x),c=B(b),den=D*D*(H*H+r),y=x.map((v,i)=>den*v+BigInt(s)*2n*H*D*b[i]+2n*c[i]);A(dot(y,y)===(E*den)**2n,"rational turn sphere");return prime(y.concat(E*den));}
function split(P,O,w,K){return [-1,1].map(s=>turn(P,O,w,K,s));}
function wdiff(P,j){let U=P.slice(0,4),w=Array(4).fill(0n),a=(j+1)%4;w[j]=U[a];w[a]=-U[j];if(!w.some(x=>x)){w[j]=1n;}A(dot(w,U)===0n&&w.some(x=>x),"tangent basis");return prime(w);}
for(let k of [5,6,7]){
 const P=old(k),F=facetList(P),want=expected(k);A(F.length===k*(k-3)/2&&F.every(f=>want.has(key(f.I))),"macro");
 stats.macroBanks++;stats.macroFacets+=F.length;
 const W=P.map((p,i)=>[wdiff(p,i%4),tangentOrth(p.slice(0,4),F.find(f=>f.I.includes(i)).n.slice(0,4)),wdiff(p,(i+2)%4)]);
 let X=[],lab=[],dirs=[],counts=[];
 const K=2n**34n;
 for(let i=0;i<k;i++){
  let D=[],cs=split(P[i],P[i],W[i][0],K);D.push(W[i][0]);
  let Z=split(cs[1],P[i],W[i][1],K*K);D.push(W[i][1]);
  if(i%3===0){let L=split(Z[1],P[i],W[i][2],K*K*K);D.push(W[i][2]);Z=[Z[0],...L];}
  let C=[cs[0],...Z];for(let p of C){lab.push(i);X.push(p);}
  dirs.push(D);counts.push(C.length);A(D.length===C.length-1&&D.length<=3*C.length-6,"tree edge budget");stats.allNodeBounds++;
 }
 const FF=facetList(X),UU=FF.map(f=>({f,I:[...new Set(f.I.map(v=>lab[v]))]})).filter(o=>o.I.length>=4);
 A(UU.length===F.length&&UU.every(o=>o.I.length===4&&want.has(key(o.I)))&&new Set(UU.map(o=>key(o.I))).size===F.length,"unique parent");
 let possible=0,simple=0,excess=0,m=P.map((p,i)=>maxCoplanar(p.slice(0,4),F.filter(f=>f.I.includes(i)).map(f=>f.n.slice(0,4))));
 A(m.every(x=>x===2),"generic macro normals in controls");for(let f of F)possible+=f.I.reduce((s,i)=>s+dirs[i].filter(w=>!dot(f.n.slice(0,4),w)).length,0);
 A(possible<=m.reduce((s,x,i)=>s+x*dirs[i].length,0),"covered budget");
 for(let o of UU){if(o.f.I.length===4)simple++;excess+=o.f.I.length-4;let f=F.find(f=>key(f.I)===key(o.I));for(let i of f.I)A(o.f.I.filter(j=>lab[j]===i).length-1<=dirs[i].filter(w=>!dot(f.n.slice(0,4),w)).length,"incidence covered");}
 A(excess<=possible&&possible<=m.reduce((s,x,i)=>s+x*(3*counts[i]-6),0),"theorem bound");
 stats.childFacets+=FF.length;stats.transversals+=UU.length;stats.actualSimplex+=simple;stats.possibleProtected+=possible;stats.totalExcess+=excess;stats.details.push({k,N:X.length,counts,treeEdges:dirs.reduce((s,d)=>s+d.length,0),macro:F.length,possible,excess,simple,childFacets:FF.length,scales:[String(K),String(K*K),String(K*K*K)]});
}
{
 let P=[[1n,0n,0n,0n,1n],[0n,1n,0n,0n,1n],[0n,0n,1n,0n,1n],[-1n,0n,0n,0n,1n],[0n,0n,0n,-1n,1n]],v=[0n,0n,0n,1n],h=[0n,1n,0n,0n],K=100n,L=K*K*K;
 let C0=split(P[0],P[0],v,K),top=C0[1],bot=C0[0];
 let X=[bot,...split(top,P[0],h,L),...P.slice(1,4).map(p=>split(p,p,v,K)[1]),P[4]],lab=[0,0,0,1,2,3,4];X.forEach(p=>A(dot(p.slice(0,4),p.slice(0,4))===p[4]*p[4],"unit"));
 let F=facetList(P),G=facetList(X),oldF=F.find(f=>key(f.I)==="0,1,2,3"),newF=G.find(f=>key([...new Set(f.I.map(i=>lab[i]))])==="0,1,2,3");
 A(oldF&&newF&&key(newF.I)==="1,2,3,4,5","actual upper fifth vertex");
 A(dot(oldF.n.slice(0,4),v)!==0n&&dot(oldF.n.slice(0,4),h)===0n,"tie is deep only");
 A(newF.I.every(i=>X[i][3]*top[4]===top[3]*X[i][4]),"same upper plane");
 A(!newF.I.includes(0)&&!newF.I.includes(6),"first lower branch rejected");
 stats.equatorial={oldFacet:oldF.I,newFacet:newF.I,coords:X.map(p=>p.map(String)),firstScaleNormalDot:String(dot(oldF.n.slice(0,4),v)),secondScaleNormalDot:String(dot(oldF.n.slice(0,4),h))};
}
{
 let P=[[1n,0n,0n,0n,1n],[0n,1n,0n,0n,1n],[0n,0n,1n,0n,1n],[-1n,0n,0n,0n,1n],[0n,0n,0n,-1n,1n]],v=[0n,0n,0n,1n],h=[0n,1n,0n,0n],K=100n,L=K*K*K;
 let [bot,top]=split(P[0],P[0],v,K);
 // Cayley rotations by 2 arctan(c/L), so five distinct collinear limits.
 let T=[-2n,-1n,0n,1n,2n].map(c=>{let [x,y,z,d,E]=top,R=L*L+c*c;return prime([(L*L-c*c)*x-2n*c*L*y,(L*L-c*c)*y+2n*c*L*x,R*z,R*d,R*E]);});
 let X=[bot,...T,...P.slice(1,4).map(p=>split(p,p,v,K)[1]),P[4]],lab=[0,0,0,0,0,0,1,2,3,4];X.forEach(p=>A(dot(p.slice(0,4),p.slice(0,4))===p[4]*p[4],"unit"));
 let F=facetList(P),G=facetList(X),oldF=F.find(f=>key(f.I)==="0,1,2,3"),newF=G.find(f=>key([...new Set(f.I.map(i=>lab[i]))])==="0,1,2,3");
 A(oldF&&newF&&key(newF.I)==="1,2,3,4,5,6,7,8","actual 8-vertex facet");
 A(newF.I.every(i=>X[i][3]*top[4]===top[3]*X[i][4]),"same upper plane");
 A(dot(oldF.n.slice(0,4),v)!==0n&&dot(oldF.n.slice(0,4),h)===0n,"tie deep");
 let maxEdges=4,excess=newF.I.length-4;A(excess===maxEdges,"subdivide segment all five collinear reps");
 stats.equatorialRich={oldFacet:oldF.I,newFacet:newF.I,coords:X.map(p=>p.map(String)),secondLevelChildRepresentatives:5,refinedSegmentEdges:maxEdges,excess,unrefinedHullEdges:1};
}
console.log(JSON.stringify(stats,null,2));
