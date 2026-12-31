function roundedCovariogram(R,N){
 const Z=1000000000n,H=57735n,S=930000000n,denH=100000n;
 const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t}return a},fdiv=(a,b)=>a<0n?-((-a+b-1n)/b):a/b;
 function norm(x,y,d){if(d<0n){x=-x;y=-y;d=-d}let z=gcd(gcd(x,y),d);return [x/z,y/z,d/z]}
 function clip(P,A,B,C){if(!P.length)return P;let out=[],a=P.at(-1),fa=A*a[0]+B*a[1]-C*a[2];for(let b of P){let fb=A*b[0]+B*b[1]-C*b[2];if((fa>0n)!==(fb>0n)){let q=norm(fa*b[0]-fb*a[0],fa*b[1]-fb*a[1],fa*b[2]-fb*a[2]);if(!out.length||out.at(-1)[0]*q[2]!==q[0]*out.at(-1)[2]||out.at(-1)[1]*q[2]!==q[1]*out.at(-1)[2])out.push(q)}if(fb<=0n&&(out.length===0||out.at(-1)[0]*b[2]!==b[0]*out.at(-1)[2]||out.at(-1)[1]*b[2]!==b[1]*out.at(-1)[2]))out.push(b);a=b;fa=fb}
 if(out.length>1&&out[0][0]*out.at(-1)[2]===out.at(-1)[0]*out[0][2]&&out[0][1]*out.at(-1)[2]===out.at(-1)[1]*out[0][2])out.pop();return out}
 const ori=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
 function hull(P){let map=new Map(P.map(p=>[p[0]+','+p[1],p]));P=[...map.values()].sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:a[1]<b[1]?-1:a[1]>b[1]?1:0);function half(A){let L=[];for(let p of A){while(L.length>1&&ori(L.at(-2),L.at(-1),p)<=0n)L.pop();L.push(p)}return L.slice(0,-1)}return half(P).concat(half(P.slice().reverse()))}
 let P=[];for(let j=0n;j<=6n;j++){let a=Z*(256n-j*j)/(2n*(256n+j*j)),b=Z*32n*j/(2n*(256n+j*j));for(let [x,y] of [[a,b],[b,a]])for(let sx of [-1n,1n])for(let sy of [-1n,1n])P.push([sx*x,sy*y,1n])}P=hull(P);
 // affine-regular hexagon: |y|<=s/2, |x|/h + |y|<=s
 for(let [A,B,C] of [[0n,2n,S],[0n,-2n,S],[denH,H,S*H],[denH,-H,S*H],[-denH,H,S*H],[-denH,-H,S*H]])P=clip(P,A,B,C);
 P=hull(P.map(([x,y,t])=>[x/t,y/t,1n]));let edges=P.map((a,i)=>{let b=P[(i+1)%P.length],A=b[1]-a[1],B=a[0]-b[0],C=A*a[0]+B*a[1],z=gcd(gcd(A,B),C);return [A/z,B/z,C/z]});
 for(let a of P){if(4n*(a[0]*a[0]+a[1]*a[1])>Z*Z||2n*(a[1]<0n?-a[1]:a[1])>S||denH*(a[0]<0n?-a[0]:a[0])+H*(a[1]<0n?-a[1]:a[1])>S*H)throw Error('polygon not within shape')}
 if((3n*H*S*S)%(2n*denH)!==0n)throw Error('exact cell area');const cellArea=3n*H*S*S/(2n*denH);if(7n*cellArea<=5n*Z*Z)throw Error('area lower');let perm=new Set(P.map(([x,y])=>x+','+y));for(let [x,y] of P)if(!perm.has((-x)+','+y)||!perm.has(x+','+(-y)))throw Error('axis reflection');
 function overlap(j,i){let L=BigInt(2*N),t=BigInt(2*i+1),d=BigInt(R)*(L*L+t*t),x=Z*BigInt(j)*(L*L-t*t),y=Z*BigInt(j)*2n*L*t,g=gcd(gcd(x,y),d);x/=g;y/=g;d/=g;
 let O=P;for(let [A,B,C] of edges){O=clip(O,A*d,B*d,C*d+A*x+B*y);if(O.length<3)return 0n}
 let sum=0n;for(let k=0;k<O.length;k++){let [a,b,c]=O[k],[f,g,h]=O[(k+1)%O.length];sum+=fdiv(a*g-b*f,c*h)}return sum>0n?sum:0n
 }
 // quadrature over t in [0,1], angle density 2/(1+t²); first quadrant average 2/pi>=7/11.
 // midpoint angular Lipschitz loss <=r/N, overlap area Lipschitz <=Z*shift in scaled units.
 // Return miss upper in fixed-point grid 2^40, all operations rational outward.
 const B=1n<<40n,arr=[];
 for(let j=0;j<=R;j++){let lower=0n;
 for(let i=0;i<N;i++){let twiceArea=overlap(j,i),lossNumer=2n*Z*Z*BigInt(j),lossDen=BigInt(R*N),Y=BigInt(i+1),Nd=BigInt(N),probAt=(twiceArea*lossDen-lossNumer)*B;
 if(probAt<=0n)continue;
 // angle probability mass lower: (7/11)*2N/(N²+(i+1)²)
 lower+=probAt*14n*Nd/(2n*cellArea*lossDen*11n*(Nd*Nd+Y*Y));
 }
 arr.push(B-lower);
 }
 for(let i=1;i<arr.length;i++)if(arr[i]<arr[i-1])arr[i]=arr[i-1];
 return {N,R,B:String(B),polygon:P.map(([x,y])=>[String(x),String(y)]),cellArea:String(cellArea),miss:arr.map(String)}
}
function lengthBound(data,bnum=179n,bden=100n){
 const B=BigInt(data.B),R=BigInt(data.R),Q=data.miss.map(BigInt),ceil=(a,b)=>(a+b-1n)/b,N=1024n,levels=30n;let sum=0n;
 function miss(num,den){let j=ceil(R*num,den);if(j>R)j=R;return Q[Number(j)]}
 if(4n*miss(bden**4n,bnum**4n)>B)throw Error('tail threshold');
 for(let j=0n;j<N;j++){let p=bden*N+(bnum-bden)*j,q=bden*N,prod=B,z=B;
 for(let k=1n;k<=levels;k++){let m=miss(q,p);prod=ceil(prod*m,B); // Q(1/(t beta^{k-1}))
 let term=ceil((bnum-bden)*bnum**(k-1n)*prod,bden**k);z+=term;
 p*=bnum;q*=bden
 }sum+=z}
 let tail=ceil(B*(bnum-bden)*bnum**levels*(4n*bden),bden**(levels+1n)*4n**27n*(4n*bden-bnum));
 let integral=ceil((sum+N*tail)*(bnum-bden),N*bden);
 let log=0n,zn=bnum-bden,zd=bnum+bden;for(let j=0n;j<9n;j++){let k=2n*j+1n;log+=2n*B*zn**k/(k*zd**k)}
 let E=ceil(integral*B,log),coef=4n*B+ceil(4n*bnum*E,bnum-bden);
 return {integral:String(integral),log:String(log),E:String(E),coef:String(coef),coefReal:Number(coef)/Number(B),tail:String(tail),N:String(N),b:String(bnum)+'/'+String(bden)}
}
function finiteAngles(data){
 const B=BigInt(data.B),Q=data.miss.map(x=>{let y=BigInt(x)+(7n*B+65535n)/65536n;return String(y>B?B:y)}),d={...data,miss:Q},r=lengthBound(d),E=BigInt(r.E);
 if(100n*201n**128n<=179n*200n**128n)throw Error('phase factor');
 let det=(1001n*(4n*B*79n*200n+4n*179n*E*201n)+1000n*79n*200n-1n)/(1000n*79n*200n);
 if(det*1000n>=40083n*B)throw Error('det cap');
 return {bound:r,det:String(det),detReal:Number(det)/Number(B)}
}
let data=roundedCovariogram(640,384),exact=lengthBound(data),det=finiteAngles(data);if(BigInt(exact.coef)*1000n>=39854n*BigInt(data.B))throw Error('expected cap');console.log(JSON.stringify({data,exact,det},null,2))