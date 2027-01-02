let seed=123456789;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
function orient(a,b,c){return (b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)}
function stock(n,k,mask){
 const S=1009n;let base=Array.from({length:n},(_,i)=>({x:BigInt(i),y:(i===0||i===n-1?0n:((mask>>(i-1))&1)?1n:-1n)*BigInt(i*(n-1-i))}));
 let P=base.map((p,i)=>({x:p.x*S,y:p.y*S,inner:false,idx:i}));
 let gap=-1;for(let z=0;z<k;z++){
 let ok=false;for(let trial=0;trial<10000&&!ok;trial++){let w=Array(n).fill(1);for(let q=0;q<1009-n;q++)w[rnd(n)]++;let p={x:base.reduce((a,b,i)=>a+b.x*BigInt(w[i]),0n),y:base.reduce((a,b,i)=>a+b.y*BigInt(w[i]),0n),inner:true,idx:z};if(P.some(q=>q.x===p.x))continue;let pg=base.filter(q=>q.x*S<p.x).length;if(gap>=0&&pg!==gap)continue;let good=true;for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)if(orient(P[i],P[j],p)===0n)good=false;if(good){P.push(p);gap=pg;ok=true}}
 if(!ok)throw Error('no feasible interior');
 }
 return P.sort((a,b)=>a.x<b.x?-1:1)
}
function actual(P){let n=P.length,U=Array.from({length:n},()=>Array(n).fill(0)),C=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let u=1,c=1;for(let mask=0;mask<(1<<(j-i-1));mask++){let p=[i];for(let k=i+1;k<j;k++)if((mask>>(k-i-1))&1)p.push(k);p.push(j);let up=true,dn=true;for(let k=2;k<p.length;k++){let s=orient(P[p[k-2]],P[p[k-1]],P[p[k]]);if(s===0n)throw Error('collinear');up&&=s>0n;dn&&=s<0n}if(up)u=Math.max(u,p.length-1);if(dn)c=Math.max(c,p.length-1)}U[i][j]=u;C[i][j]=c}return {U,C,u:Array.from({length:n},(_,j)=>Math.max(...U.map(r=>r[j]))),v:C.map(r=>Math.max(...r))}}
function check(P,z,t){let E=[],D=0;for(let j=0;j<P.length;j++){let e=z.u[j];for(let i=0;i<j;i++)e=Math.max(e,E[i]-t[i]+z.U[i][j]+z.C[i][j]-1);E[j]=e;D=Math.max(D,e-t[j]+z.v[j])}let m=Math.max(...t),den=1n<<BigInt(m),s=t.reduce((a,b)=>a+(1n<<BigInt(m-b)),0n);if(s>BigInt(D+1)*den)throw Error('fail '+JSON.stringify({t,D}));}
let stocks=0,tables=0,seed0=seed;for(let n=3;n<=7;n++)for(let k=2;k<=5;k++)for(let mask=0;mask<(1<<(n-2));mask++){let P=stock(n,k,mask),z=actual(P),inners=P.map((p,i)=>p.inner?i:-1).filter(i=>i>=0);if(inners.at(-1)-inners[0]!==k-1)throw Error('cluster not adjacent');stocks++;let cases=n<=4?4**n:512;for(let m=0;m<cases;m++){let a=m,t=[];for(let i=0;i<P.length;i++){if(P[i].inner)t.push(1);else{t.push(n<=4?a%4:rnd(7));a=Math.floor(a/4)}}check(P,z,t);tables++}}console.log(JSON.stringify({stocks,tables,seed0,seed}));