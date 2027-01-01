function verifyQuarticTranslateRaw(stock,balls,graph3=true){
 const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a},lcm=(a,b)=>a/gcd(a,b)*b,parse=s=>{let z=String(s).split("/");let n=BigInt(z[0]),d=BigInt(z[1]||"1");if(d<=0n)throw Error("denominator");return[n,d]},common=arr=>{let q=arr.map(parse),d=q.map(x=>x[1]).reduce(lcm,1n);return[q.map(x=>x[0]*(d/x[1])),d]},sgn=a=>a>0n?1:a<0n?-1:0,sq=a=>a*a;
 const P=stock.map(common),ballList=balls.map(b=>{let [cx,cd]=parse(b.centerX),[[ny,nz],nd]=common(b.centerYZUnitDirection),[rn,rd]=parse(b.centerYZNormSquared);if(b.radiusSquared!=="1"||rn<=0n||sq(ny)+sq(nz)!==sq(nd))throw Error("not unit sphere");return{cx,cd,ny,nz,nd,rn,rd,labels:b.labels};});
 function powerSign(p,b){let [[px,py,pz],pd]=p,{cx,cd,ny,nz,nd,rn,rd}=b;let dx=px*cd-cx*pd,baseD=sq(pd)*sq(cd),qd=sq(baseD)*rd,qn=(sq(dx)*rd+(sq(py)+sq(pz))*sq(cd)*rd+(rn-rd)*baseD)*baseD+sq(sq(dx))*rd,sd=pd*nd,sn=-2n*(py*ny+pz*nz);let a=sgn(qn),c=sgn(sn);if(!a)return c;if(!c)return a;if(a===c)return a;let l=sq(qn)*sq(sd)*rd,r=sq(sn)*sq(qd)*rn;return l===r?0:l>r?a:c;}
 let signs=0,primalStabbed=0,dualStabbed=0;
 if(new Set(P.map(([[x,y,z],d])=>[x,y,z,d].map(String).join("/"))).size!==P.length)throw Error("duplicate physical points");
 for(let p of P){let [[x,y,z],d]=p;if((sq(x)+sq(y)+sq(z))*sq(d)+sq(sq(x))>=sq(sq(d)))throw Error("dual not stabbed");dualStabbed++;}
 let stab=common(["0","1/2","0"]);
 for(let b of ballList){if(powerSign(stab,b)>=0)throw Error("primal not stabbed");primalStabbed++;
  let labs=[...b.labels].sort((a,b)=>a-b);if(new Set(labs).size!==labs.length||labs.some(i=>i<0||i>=P.length))throw Error("invalid labels");
  for(let i=0;i<P.length;i++){let s=powerSign(P[i],b);if(!s||((s<0)!==labs.includes(i)))throw Error("strict actual quartic translate incidence "+i);signs++;}
 }
 let graphCases=0,graphEdges=0;if(graph3){if(P.length!==90||balls.length!==171||balls.some(b=>b.labels.length!==2))throw Error("graph size");let E=new Set(balls.map(b=>b.labels.slice().sort((a,b)=>a-b).join(",")));if(E.size!==171)throw Error("duplicate edges");graphEdges=E.size;const edge=(i,j)=>E.has([i,j].sort((a,b)=>a-b).join(",")),tri=(i,j,k)=>edge(i,j)&&edge(i,k)&&edge(j,k);
 for(let j=0;j<3;j++)if(!tri(3*j,3*j+1,3*j+2))throw Error("root triangle");
 const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
 for(let A of perms)for(let B of perms)for(let C of perms){let i=A.indexOf(0),j=B.indexOf(0),k=C.indexOf(0),idx=i*9+j*3+k,b=9+3*idx;if(!tri(b,b+1,b+2)||!edge(i,b)||!edge(3+j,b+1)||!edge(6+k,b+2))throw Error("monochromatic path graph certificate");graphCases++;}
 }
 return{n:P.length,balls:balls.length,signs,primalStabbed,dualStabbed,graphEdges,graphCases};
}
const fs=require('fs'),raw=JSON.parse(fs.readFileSync('actual-stock-balls.json')),e=JSON.parse(fs.readFileSync('quartic-result.json')),r=verifyQuarticTranslateRaw(raw.stock,raw.balls,true);for(const k of Object.keys(r))if(r[k]!==e[k])throw Error('mismatch '+k);console.log('PASS',r);
