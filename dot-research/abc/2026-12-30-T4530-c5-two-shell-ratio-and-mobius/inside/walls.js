function coneRayCatalogue(rows){
 let found=new Map,covered=0n,all=(1n<<BigInt(rows.length))-1n;
 for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){let x=cross(rows[i],rows[j]);if(!x.some(z=>z!==0n))continue;let pos=0n,neg=0n;for(let k=0;k<rows.length;k++){let z=dot(rows[k],x);if(z>0n)pos|=1n<<BigInt(k);else if(z<0n)neg|=1n<<BigInt(k);if(pos&&neg)break;}if(pos&&neg)continue;if(!pos&&!neg)throw Error('rank3 cone ray cannot be common zero');if(neg){x=x.map(a=>-a);pos=neg;}let g=x.reduce((d,a)=>gcd(d,a),0n);x=x.map(a=>a/g);covered|=pos;found.set(x.join(),x);}
 return {strict:covered===all,rays:[...found.values()]};
}
function concentricTraceWalls(A,B,relax){
 const J=Array.from({length:8},(_,i)=>i),rows=[],stats={cones:0,strict:0,rays:0,plusInfinite:0,minusInfinite:0,noLower:0},U=new Set(relax.T);
 function scalar(P,i,x){return Q(dot(P[i].slice(0,3),x),P[i][3]);}
 for(let K of C(16,3)){let m=mask(K);if(!U.has(m))continue;let I=K.filter(i=>i<8),L=K.filter(i=>i>=8).map(i=>i-8),w=J.filter(i=>!I.includes(i)),R=targetRows(A,I).concat(targetRows(B,L));if(!L.length||!w.length){stats.noLower++;rows.push({m,all:true});continue;}
 let Bp=null,Bm=null,infp=false,infm=false,Wp=null,Wm=null;
 for(let i of w)for(let j of L){let V=R.concat(w.filter(k=>k!==i).map(k=>A.N[i][k]),L.filter(k=>k!==j).map(k=>B.N[k][j]));
 for(let s of [-1,1]){let W=V.concat([A.P[i].slice(0,3).map(x=>BigInt(s)*x)]),Z=coneRayCatalogue(W);stats.cones++;if(!Z.strict)continue;stats.strict++;stats.rays+=Z.rays.length;
 for(let x of Z.rays){let g=mul(Q(s),scalar(A.P,i,x)),h=scalar(B.P,j,x);assert(g[0]>=0n,'weak sign ray');if(!g[0]){if(h[0]>0n){if(s===1)infp=true;else infm=true;}continue;}let t=div(h,g),rec={i,j,s,x:x.map(String),h:h.map(String),g:g.map(String)};if(s===1){if(!Bp||cmp(t,Bp)>0){Bp=t;Wp=rec;}}else if(!Bm||cmp(t,Bm)>0){Bm=t;Wm=rec;}}
 }}
 if(infp)stats.plusInfinite++;if(infm)stats.minusInfinite++;
 rows.push({m,p:infp?'inf':Bp?Bp.map(String):null,q:infm?'inf':Bm?Bm.map(String):null,Wp,Wm});
 }
 function pred(row,a){return row.all||row.p==='inf'||row.q==='inf'||(row.p&&cmp(Q(...row.p),a)>0)||(row.q&&cmp(Q(...row.q),mul(Q(-1),a))>0);}
 let wall=new Map;for(let r of rows){for(let [k,s]of [['p',1],['q',-1]])if(Array.isArray(r[k])){let x=mul(Q(s),Q(...r[k]));if(x[0]>0n&&cmp(x,Q(1))<0)wall.set(x.join('/'),x);}}
 let walls=[...wall.values()].sort(cmp),ratios=[];let last=Q(0);for(let x of walls){ratios.push(mid(last,x),x);last=x;}ratios.push(mid(last,Q(1)));
 function actualAt(a){let T=[];for(let K of C(16,3)){let I=K.filter(i=>i<8),L=K.filter(i=>i>=8).map(i=>i-8),w=J.filter(i=>!I.includes(i)),R=targetRows(A,I).concat(targetRows(B,L));let X=L.flatMap(j=>w.map(i=>B.P[j].slice(0,3).map((x,k)=>x*A.P[i][3]*a[1]-a[0]*A.P[i][k]*B.P[j][3])));if(coneRayCatalogue(R.concat(X)).strict)T.push(mask(K));}return T.sort((a,b)=>a-b);}
 let checks=[],common=null,min=null,nonmono=[];for(let a of ratios){let T=rows.filter(r=>pred(r,a)).map(r=>r.m).sort((a,b)=>a-b),U=actualAt(a);assert(JSON.stringify(T)===JSON.stringify(U),'direct center direction inequalities match ratio ray threshold, '+a);let S=new Set(T),safe=[];for(let K of C(16,5))if([...C(5,3)].every(J=>!S.has(mask(J.map(i=>K[i])))))safe.push(mask(K));if(!common)common=new Set(safe);else common=new Set(safe.filter(m=>common.has(m)));if(!min||safe.length<min.safe.length)min={a:a.map(String),T,safe};checks.push({a:a.map(String),T:T.length,safe:safe.length});}
 for(let r of rows)if(Array.isArray(r.p)&&Array.isArray(r.q)){let p=Q(...r.p),q=mul(Q(-1),Q(...r.q));if(p[0]>0n&&cmp(p,q)<0&&cmp(q,Q(1))<0)nonmono.push(r);}
 let ends=new Set(rows.filter(r=>pred(r,ratios[0])||pred(r,ratios.at(-1))).map(r=>r.m)),allSafe=[];for(let K of C(16,5))if([...C(5,3)].every(J=>!ends.has(mask(J.map(i=>K[i])))))allSafe.push(mask(K));assert(JSON.stringify([...common])===JSON.stringify(allSafe),'two endpoint trace union exact all-ratio common safe');
 return {rows,stats,walls:walls.map(a=>a.map(String)),checks,min,common:allSafe,nonmono};}