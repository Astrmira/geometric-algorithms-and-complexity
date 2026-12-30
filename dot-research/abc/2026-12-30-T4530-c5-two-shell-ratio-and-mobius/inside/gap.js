function physicalGapControl(){
 const X=[[Q(1),Q(0),Q(0)],[Q(4,5),Q(3,5),Q(0)]],uv=[[1,-1,10],[-1,-1,10],[2,-1,10],[-2,-1,10],[0,-2,10],[0,-1,10]];
 for(let [u,v,d]of uv){u=BigInt(u);v=BigInt(v);d=BigInt(d);let a=d*d+u*u+v*v;X.push([Q(d*d-u*u-v*v,a),Q(2n*u*d,a),Q(2n*v*d,a)]);}
 const Y=[[Q(3,5),Q(4,5),Q(0)],[Q(3,5),Q(-4,5),Q(0)],[Q(3,5),Q(0),Q(4,5)],[Q(0),Q(0),Q(-1)],[Q(3,5),Q(0),Q(-4,5)],[Q(-3,5),Q(0),Q(-4,5)],[Q(0),Q(3,5),Q(-4,5)],[Q(0),Q(-3,5),Q(-4,5)]];
 const norm=p=>p.reduce((s,x)=>add(s,mul(x,x)),Q(0)),proj=(p,u)=>p.reduce((s,x,i)=>add(s,mul(x,Q(u[i]))),Q(0)),T=7<<8;
 assert(X.length===8&&Y.length===8&&new Set(X.map(p=>p.map(x=>x.join('/')).join())).size===8&&new Set(Y.map(p=>p.map(x=>x.join('/')).join())).size===8,'gap sites distinct inside layers');
 assert(X.concat(Y).every(p=>cmp(norm(p),Q(1))===0),'gap rational unit sites');assert(X.every(p=>cmp(p[0],Q(4,5))>=0&&p[2][0]<=0n),'inner angular cap');
 let checks=[],positive=0,negative=0;
 for(let [s,a,c,r2]of [[1,Q(1,2),[5,0,20],Q(3361,8)],[-1,Q(4,5),[-5,0,20],Q(21601,50)]]){let u=[s,0,4],h=Y.slice(0,3).map(p=>proj(p,u)).sort(cmp)[0],g=X.map(p=>proj(p,u)).sort(cmp).at(-1);
 assert(cmp(h,Q(s*3,5))===0&&cmp(g,s>0?Q(1):Q(-4,5))===0,'gap endpoint projection');
 assert(Y.slice(3).every(p=>cmp(proj(p,u),h)<0),'outer direction selects exactly target');
 let P=X.map(p=>p.map(x=>mul(x,a))).concat(Y),pow=P.map(p=>sub(r2,norm(p.map((x,k)=>sub(x,Q(c[k]))))));assert(pow.every((x,i)=>x[0]!==0n&&(x[0]>0n)===Boolean(T>>i&1)),'literal strict real ordinary-ball gap witness');positive+=pow.filter(x=>x[0]>0n).length;negative+=pow.filter(x=>x[0]<0n).length;checks.push({a:a.map(String),c,r2:r2.map(String),pow:pow.map(x=>x.map(String))});}
 // At every alpha in [3/5,3/4], exact symbolic affine segment intersects the target chord.
 // Parameter lambda=5-3/alpha in [0,1], y=3 alpha-9/5 in [0,9/20].
 let gap=[];for(let a of [Q(3,5),Q(2,3),Q(3,4)]){let l=sub(Q(5),div(Q(3),a)),p=X[0].map((x,k)=>mul(a,add(mul(sub(Q(1),l),x),mul(l,X[1][k]))));assert(cmp(l,Q(0))>=0&&cmp(l,Q(1))<=0&&cmp(p[0],Q(3,5))===0&&p[2][0]===0n&&cmp(p[1],Q(-4,5))>=0&&cmp(p[1],Q(4,5))<=0,'closed gap segment/chord intersection');gap.push({a:a.map(String),lambda:l.map(String),p:p.map(x=>x.map(String))});}
 return {X:X.map(p=>p.map(x=>x.map(String))),Y:Y.map(p=>p.map(x=>x.map(String))),target:T,checks,positive,negative,gap};}