const S=1000000000000000000000000n;
function fl(a,b){let z=a/b;if(a<0n&&a%b)z--;return z}function ce(a,b){return-fl(-a,b)}
function rat(a,b=1){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}return[fl(a*S,b),ce(a*S,b)]}
const I=x=>[x,x],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]],sub=(a,b)=>add(a,neg(b));
function mul(a,b){let P=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]].sort((a,b)=>a<b?-1:a>b?1:0);return[fl(P[0],S),ce(P[3],S)]}
function div(a,b){if(b[0]<=0n)throw Error("division nonpositive");let P=[fl(a[0]*S,b[0]),fl(a[0]*S,b[1]),fl(a[1]*S,b[0]),fl(a[1]*S,b[1])],Q=[ce(a[0]*S,b[0]),ce(a[0]*S,b[1]),ce(a[1]*S,b[0]),ce(a[1]*S,b[1])];return[P.reduce((x,y)=>x<y?x:y),Q.reduce((x,y)=>x>y?x:y)]}
function pow(a,n){let r=rat(1);for(let j=0;j<n;j++)r=mul(r,a);return r}
function sum(L){return L.reduce(add,rat(0))}
function scale(a,k){return mul(a,rat(k))}
function logUnit(X,N=36){let z=div(sub(X,rat(1)),add(X,rat(1))),z2=mul(z,z),term=z,Y=rat(0);if(z[0]<-1n||z[1]>S/3n+3n)throw Error("unit log");
 for(let i=0;i<N;i++){Y=add(Y,div(term,rat(2*i+1)));term=mul(term,z2)}
 let lo=scale(Y,2),err=div(scale(term,2),mul(rat(2*N+1),sub(rat(1),z2)));return[lo[0],lo[1]+(err[1]>0n?err[1]:0n)]}
const LOG2=logUnit(rat(2));
function logPoint(x){if(x<=0n)throw Error("log nonpositive");let X=I(x),k=0;while(X[0]<S){X=scale(X,2);k--}while(X[1]>2n*S){X=div(X,rat(2));k++}
 if(X[0]<S||X[1]>2n*S+1n)throw Error("scaling");return add(logUnit(X),scale(LOG2,k))}
function logI(X){return[logPoint(X[0])[0],logPoint(X[1])[1]]}
function expPos(X,N=46){if(X[0]<0n)throw Error("exp neg");let T=rat(1),Y=T;for(let i=1;i<=N;i++){T=div(mul(T,X),rat(i));Y=add(Y,T)}let next=div(mul(T,X),rat(N+1)),ratio=div(X,rat(N+2));if(ratio[1]>=S)throw Error("exp tail");let tail=div(next,sub(rat(1),ratio));return[Y[0],Y[1]+tail[1]]}
const expNeg=X=>div(rat(1),expPos(X));const p=rat(13,25),q=rat(12,25),a=mul(p,q),B=pow(div(q,p),3),c=rat(4,3),P=[rat(0),rat(432,625),rat(36,625),rat(157,625)],f=[rat(0),rat(25,13),rat(25,169),rat(3925,2197)],s0=expNeg(scale(c,3));
const U0=[mul(q,q),a,a,mul(p,p)];
function uvec(r){let z=mul(a,r);return[add(U0[0],z),sub(a,z),sub(a,z),add(U0[3],z)].map(x=>[x[0]<0n?0n:x[0],x[1]<0n?0n:x[1]])}
function info(r){let U=uvec(r);return sum(U.map((x,i)=>x[1]===0n?rat(0):mul(x,logI(div(x,U0[i])))))}

function coeffs(row){
 let z=[rat(1),rat(row.x,1e6),rat(row.x,1e6),rat(row.y,1e6)],t=rat(row.t,1e6),Z=z.map(logI),pol=[];
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++){
 let a=(i>>1)+(j>>1)+(k>>1),b=(i&1)+(j&1)+(k&1),v=mul(mul(f[a],f[b]),mul(mul(z[i],z[j]),mul(z[k],pow(t,Number(a===2)+Number(b===2)))));
 if(v[1]>0n)pol.push({w:[i,j,k],v});
 }
 return{Z,T:logI(t),pol}
}
function A(r,PAR){let U=uvec(r);return sum(PAR.pol.map(t=>mul(t.v,mul(mul(U[t.w[0]],U[t.w[1]]),U[t.w[2]]))))}

function derivative(r){let U=uvec(r);return mul(a,logI(div(mul(U[0],U[3]),mul(U[1],U[2]))))}
function conjugateUpper(lambda,root){let R=rat(root,1e8),D=derivative(R),diff=sub(lambda,D),e0=mul(diff,neg(R))[1],e1=mul(diff,sub(rat(1),R))[1],E=add(sub(mul(lambda,R),info(R)),I(e0>e1?e0:e1));return E[1]}
function lowerJ(row){let lo=rat(row.lo,row.den),lambda=rat(row.lam,1e8),B0=conjugateUpper(scale(lambda,3),row.r3),B1=conjugateUpper(scale(lambda,5),row.r5);return sub(scale(mul(lambda,lo),4),div(I(B0+B1),rat(2)))[0]}
function test(row){
 let lo=rat(row.lo,row.den),hi=rat(row.hi,row.den),PAR=coeffs(row),d=div(sub(hi,lo),rat(3)),V=[A(lo,PAR),A(add(lo,d),PAR),A(add(lo,scale(d,2)),PAR),A(hi,PAR)];
 let w1=sub(sub(scale(V[1],27),scale(V[0],8)),V[3]),w2=sub(sub(scale(V[2],27),V[0]),scale(V[3],8)),b1=div(sub(scale(w1,2),w2),rat(18)),b2=div(sub(scale(w2,2),w1),rat(18)),upper=[V[0],V[3],b1,b2].reduce((a,b)=>a>b[1]?a:b[1],0n);
 let intercept=r=>neg(scale(sum(uvec(r).map((u,i)=>mul(u,PAR.Z[i]))),3)),i0=intercept(lo)[1],i1=intercept(hi)[1],E=add(add(logI(I(upper)),I(i0>i1?i0:i1)),neg(scale(mul(P[2],PAR.T),2)));
 return lowerJ(row)-mul(c,I(E[1]>0n?E[1]:0n))[1]
}
function check(rows){
 let prev=1,den=8,mi=null;for(let row of rows){
 if(row.lo*den!==prev*row.den||row.t<1e6||row.x<=0||row.y<=0)throw Error("tile coverage");
 let M=test(row);if(M<=0n)throw Error("tile fails "+JSON.stringify(row));mi=mi===null||M<mi?M:mi;prev=row.hi;den=row.den;
 }if(prev!==den)throw Error("end");let low=sub(mul(scale(pow(a,2),8),rat(16,17)),div(mul(c,B),rat(8)));if(low[0]<=0n)throw Error("low gap");
 let Q=Array.from({length:4},(_,j)=>mul(rat([1,3,3,1][j]),mul(pow(p,j),pow(q,3-j)))),D=sum(P.map((v,j)=>v[1]===0n?rat(0):mul(v,logI(div(v,Q[j]))))),H=neg(sum([p,q].map(v=>mul(v,logI(v))))),detect=sub(mul(rat(5,3),D),H);
 if(detect[0]<=0n)throw Error("detect");let selected=sub(mul(rat(62n**3n,48n*59n**2n),D),H);if(selected[0]<=0n)throw Error("heterogeneous detect");
 return {scale:S.toString(),tiles:rows.length,minMarginScaled:mi.toString(),smallMargin:low.map(String),degree5FitMargin:detect.map(String),selected62Margin:selected.map(String),rows};
}

const ROWS=[
  {
    "lo": 16,
    "hi": 23,
    "den": 128,
    "lam": 3615403,
    "r3": 10807118,
    "r5": 17890729,
    "x": 1031374,
    "y": 1002064,
    "t": 1004467
  },
  {
    "lo": 23,
    "hi": 30,
    "den": 128,
    "lam": 4950947,
    "r3": 14750305,
    "r5": 24274817,
    "x": 1055241,
    "y": 1003409,
    "t": 1010324
  },
  {
    "lo": 30,
    "hi": 37,
    "den": 128,
    "lam": 6323141,
    "r3": 18753896,
    "r5": 30622662,
    "x": 1084956,
    "y": 1004901,
    "t": 1019443
  },
  {
    "lo": 37,
    "hi": 44,
    "den": 128,
    "lam": 7744523,
    "r3": 22836666,
    "r5": 36923000,
    "x": 1120536,
    "y": 1006481,
    "t": 1032405
  },
  {
    "lo": 44,
    "hi": 51,
    "den": 128,
    "lam": 9229980,
    "r3": 27019570,
    "r5": 43163258,
    "x": 1162289,
    "y": 1008110,
    "t": 1049882
  },
  {
    "lo": 51,
    "hi": 58,
    "den": 128,
    "lam": 10797786,
    "r3": 31326518,
    "r5": 49329089,
    "x": 1210817,
    "y": 1009759,
    "t": 1072729
  },
  {
    "lo": 58,
    "hi": 65,
    "den": 128,
    "lam": 12471131,
    "r3": 35785409,
    "r5": 55403754,
    "x": 1267055,
    "y": 1011413,
    "t": 1102098
  },
  {
    "lo": 65,
    "hi": 72,
    "den": 128,
    "lam": 14280495,
    "r3": 40429544,
    "r5": 61367274,
    "x": 1332353,
    "y": 1013064,
    "t": 1139602
  },
  {
    "lo": 144,
    "hi": 151,
    "den": 256,
    "lam": 15751242,
    "r3": 44058343,
    "r5": 65752494,
    "x": 1388393,
    "y": 1014299,
    "t": 1174446
  },
  {
    "lo": 151,
    "hi": 158,
    "den": 256,
    "lam": 16798454,
    "r3": 46558153,
    "r5": 68627608,
    "x": 1429691,
    "y": 1015122,
    "t": 1201615
  },
  {
    "lo": 158,
    "hi": 165,
    "den": 256,
    "lam": 17909145,
    "r3": 49130688,
    "r5": 71459087,
    "x": 1474588,
    "y": 1015947,
    "t": 1232556
  },
  {
    "lo": 165,
    "hi": 172,
    "den": 256,
    "lam": 19094244,
    "r3": 51784116,
    "r5": 74242030,
    "x": 1523553,
    "y": 1016775,
    "t": 1267963
  },
  {
    "lo": 172,
    "hi": 179,
    "den": 256,
    "lam": 20367448,
    "r3": 54527836,
    "r5": 76970798,
    "x": 1577139,
    "y": 1017611,
    "t": 1308727
  },
  {
    "lo": 179,
    "hi": 186,
    "den": 256,
    "lam": 21746247,
    "r3": 57372763,
    "r5": 79638842,
    "x": 1636006,
    "y": 1018458,
    "t": 1356015
  },
  {
    "lo": 372,
    "hi": 379,
    "den": 512,
    "lam": 22863119,
    "r3": 59580502,
    "r5": 81595449,
    "x": 1684083,
    "y": 1019106,
    "t": 1396681
  },
  {
    "lo": 379,
    "hi": 386,
    "den": 512,
    "lam": 23653720,
    "r3": 61090994,
    "r5": 82876653,
    "x": 1718209,
    "y": 1019545,
    "t": 1426726
  },
  {
    "lo": 386,
    "hi": 393,
    "den": 512,
    "lam": 24486201,
    "r3": 62634820,
    "r5": 84137858,
    "x": 1754133,
    "y": 1019993,
    "t": 1459470
  },
  {
    "lo": 393,
    "hi": 400,
    "den": 512,
    "lam": 25365774,
    "r3": 64214268,
    "r5": 85377689,
    "x": 1791981,
    "y": 1020450,
    "t": 1495283
  },
  {
    "lo": 400,
    "hi": 407,
    "den": 512,
    "lam": 26298650,
    "r3": 65831869,
    "r5": 86594629,
    "x": 1831884,
    "y": 1020919,
    "t": 1534600
  },
  {
    "lo": 407,
    "hi": 414,
    "den": 512,
    "lam": 27292301,
    "r3": 67490432,
    "r5": 87786991,
    "x": 1873972,
    "y": 1021403,
    "t": 1577949
  },
  {
    "lo": 828,
    "hi": 835,
    "den": 1024,
    "lam": 28082822,
    "r3": 68763112,
    "r5": 88664008,
    "x": 1907046,
    "y": 1021778,
    "t": 1613483
  },
  {
    "lo": 835,
    "hi": 842,
    "den": 1024,
    "lam": 28633886,
    "r3": 69626062,
    "r5": 89239988,
    "x": 1929841,
    "y": 1022035,
    "t": 1638785
  },
  {
    "lo": 842,
    "hi": 849,
    "den": 1024,
    "lam": 29205986,
    "r3": 70501150,
    "r5": 89808685,
    "x": 1953244,
    "y": 1022297,
    "t": 1665501
  },
  {
    "lo": 849,
    "hi": 856,
    "den": 1024,
    "lam": 29800873,
    "r3": 71388876,
    "r5": 90369800,
    "x": 1977266,
    "y": 1022567,
    "t": 1693747
  },
  {
    "lo": 856,
    "hi": 863,
    "den": 1024,
    "lam": 30420517,
    "r3": 72289770,
    "r5": 90923013,
    "x": 2001912,
    "y": 1022843,
    "t": 1723657
  },
  {
    "lo": 863,
    "hi": 870,
    "den": 1024,
    "lam": 31067152,
    "r3": 73204403,
    "r5": 91467983,
    "x": 2027184,
    "y": 1023129,
    "t": 1755376
  },
  {
    "lo": 870,
    "hi": 877,
    "den": 1024,
    "lam": 31743319,
    "r3": 74133384,
    "r5": 92004345,
    "x": 2053076,
    "y": 1023424,
    "t": 1789068
  },
  {
    "lo": 1754,
    "hi": 1761,
    "den": 2048,
    "lam": 32271560,
    "r3": 74839927,
    "r5": 92400731,
    "x": 2072895,
    "y": 1023652,
    "t": 1815741
  },
  {
    "lo": 1761,
    "hi": 1768,
    "den": 2048,
    "lam": 32634532,
    "r3": 75315789,
    "r5": 92662089,
    "x": 2086294,
    "y": 1023808,
    "t": 1834236
  },
  {
    "lo": 1768,
    "hi": 1775,
    "den": 2048,
    "lam": 33006674,
    "r3": 75795624,
    "r5": 92921063,
    "x": 2099838,
    "y": 1023967,
    "t": 1853335
  },
  {
    "lo": 1775,
    "hi": 1782,
    "den": 2048,
    "lam": 33388470,
    "r3": 76279527,
    "r5": 93177596,
    "x": 2113523,
    "y": 1024129,
    "t": 1873063
  },
  {
    "lo": 1782,
    "hi": 1789,
    "den": 2048,
    "lam": 33780444,
    "r3": 76767598,
    "r5": 93431629,
    "x": 2127344,
    "y": 1024295,
    "t": 1893453
  },
  {
    "lo": 1789,
    "hi": 1796,
    "den": 2048,
    "lam": 34183162,
    "r3": 77259940,
    "r5": 93683099,
    "x": 2141295,
    "y": 1024464,
    "t": 1914534
  },
  {
    "lo": 1796,
    "hi": 1803,
    "den": 2048,
    "lam": 34597240,
    "r3": 77756660,
    "r5": 93931941,
    "x": 2155369,
    "y": 1024638,
    "t": 1936340
  },
  {
    "lo": 1803,
    "hi": 1810,
    "den": 2048,
    "lam": 35023343,
    "r3": 78257873,
    "r5": 94178089,
    "x": 2169557,
    "y": 1024816,
    "t": 1958906
  },
  {
    "lo": 1810,
    "hi": 1817,
    "den": 2048,
    "lam": 35462201,
    "r3": 78763694,
    "r5": 94421471,
    "x": 2183850,
    "y": 1024998,
    "t": 1982270
  },
  {
    "lo": 1817,
    "hi": 1824,
    "den": 2048,
    "lam": 35914607,
    "r3": 79274249,
    "r5": 94662013,
    "x": 2198235,
    "y": 1025186,
    "t": 2006469
  },
  {
    "lo": 3648,
    "hi": 3655,
    "den": 4096,
    "lam": 36263323,
    "r3": 79660348,
    "r5": 94840510,
    "x": 2209078,
    "y": 1025330,
    "t": 2025191
  },
  {
    "lo": 3655,
    "hi": 3662,
    "den": 4096,
    "lam": 36500499,
    "r3": 79919294,
    "r5": 94958580,
    "x": 2216329,
    "y": 1025427,
    "t": 2037955
  },
  {
    "lo": 3662,
    "hi": 3669,
    "den": 4096,
    "lam": 36741581,
    "r3": 80179499,
    "r5": 95075895,
    "x": 2223595,
    "y": 1025526,
    "t": 2050952
  },
  {
    "lo": 3669,
    "hi": 3676,
    "den": 4096,
    "lam": 36986699,
    "r3": 80440979,
    "r5": 95192444,
    "x": 2230875,
    "y": 1025627,
    "t": 2064188
  },
  {
    "lo": 3676,
    "hi": 3683,
    "den": 4096,
    "lam": 37235991,
    "r3": 80703753,
    "r5": 95308217,
    "x": 2238165,
    "y": 1025729,
    "t": 2077667
  },
  {
    "lo": 3683,
    "hi": 3690,
    "den": 4096,
    "lam": 37489602,
    "r3": 80967839,
    "r5": 95423203,
    "x": 2245464,
    "y": 1025833,
    "t": 2091396
  },
  {
    "lo": 3690,
    "hi": 3697,
    "den": 4096,
    "lam": 37747685,
    "r3": 81233258,
    "r5": 95537389,
    "x": 2252770,
    "y": 1025938,
    "t": 2105381
  },
  {
    "lo": 3697,
    "hi": 3704,
    "den": 4096,
    "lam": 38010401,
    "r3": 81500027,
    "r5": 95650765,
    "x": 2260079,
    "y": 1026045,
    "t": 2119629
  },
  {
    "lo": 3704,
    "hi": 3711,
    "den": 4096,
    "lam": 38277918,
    "r3": 81768169,
    "r5": 95763317,
    "x": 2267388,
    "y": 1026154,
    "t": 2134145
  },
  {
    "lo": 3711,
    "hi": 3718,
    "den": 4096,
    "lam": 38550416,
    "r3": 82037703,
    "r5": 95875035,
    "x": 2274695,
    "y": 1026264,
    "t": 2148935
  },
  {
    "lo": 3718,
    "hi": 3725,
    "den": 4096,
    "lam": 38828083,
    "r3": 82308650,
    "r5": 95985903,
    "x": 2281997,
    "y": 1026377,
    "t": 2164007
  },
  {
    "lo": 3725,
    "hi": 3732,
    "den": 4096,
    "lam": 39111119,
    "r3": 82581034,
    "r5": 96095911,
    "x": 2289289,
    "y": 1026491,
    "t": 2179367
  },
  {
    "lo": 3732,
    "hi": 3739,
    "den": 4096,
    "lam": 39399736,
    "r3": 82854876,
    "r5": 96205043,
    "x": 2296570,
    "y": 1026608,
    "t": 2195022
  },
  {
    "lo": 3739,
    "hi": 3746,
    "den": 4096,
    "lam": 39694156,
    "r3": 83130199,
    "r5": 96313287,
    "x": 2303834,
    "y": 1026726,
    "t": 2210978
  },
  {
    "lo": 3746,
    "hi": 3753,
    "den": 4096,
    "lam": 39994618,
    "r3": 83407028,
    "r5": 96420627,
    "x": 2311077,
    "y": 1026846,
    "t": 2227244
  },
  {
    "lo": 3753,
    "hi": 3760,
    "den": 4096,
    "lam": 40301373,
    "r3": 83685387,
    "r5": 96527049,
    "x": 2318297,
    "y": 1026969,
    "t": 2243825
  },
  {
    "lo": 3760,
    "hi": 3767,
    "den": 4096,
    "lam": 40614690,
    "r3": 83965301,
    "r5": 96632538,
    "x": 2325488,
    "y": 1027094,
    "t": 2260729
  },
  {
    "lo": 3767,
    "hi": 3774,
    "den": 4096,
    "lam": 40934854,
    "r3": 84246797,
    "r5": 96737078,
    "x": 2332646,
    "y": 1027222,
    "t": 2277963
  },
  {
    "lo": 3774,
    "hi": 3781,
    "den": 4096,
    "lam": 41262168,
    "r3": 84529903,
    "r5": 96840652,
    "x": 2339765,
    "y": 1027351,
    "t": 2295535
  },
  {
    "lo": 3781,
    "hi": 3788,
    "den": 4096,
    "lam": 41596957,
    "r3": 84814645,
    "r5": 96943244,
    "x": 2346842,
    "y": 1027484,
    "t": 2313452
  },
  {
    "lo": 3788,
    "hi": 3795,
    "den": 4096,
    "lam": 41939569,
    "r3": 85101053,
    "r5": 97044837,
    "x": 2353870,
    "y": 1027619,
    "t": 2331721
  },
  {
    "lo": 3795,
    "hi": 3802,
    "den": 4096,
    "lam": 42290374,
    "r3": 85389156,
    "r5": 97145413,
    "x": 2360845,
    "y": 1027756,
    "t": 2350351
  },
  {
    "lo": 3802,
    "hi": 3809,
    "den": 4096,
    "lam": 42649771,
    "r3": 85678986,
    "r5": 97244952,
    "x": 2367760,
    "y": 1027897,
    "t": 2369348
  },
  {
    "lo": 3809,
    "hi": 3816,
    "den": 4096,
    "lam": 43018187,
    "r3": 85970575,
    "r5": 97343437,
    "x": 2374610,
    "y": 1028040,
    "t": 2388719
  },
  {
    "lo": 3816,
    "hi": 3823,
    "den": 4096,
    "lam": 43396083,
    "r3": 86263955,
    "r5": 97440846,
    "x": 2381389,
    "y": 1028186,
    "t": 2408473
  },
  {
    "lo": 3823,
    "hi": 3830,
    "den": 4096,
    "lam": 43783952,
    "r3": 86559161,
    "r5": 97537160,
    "x": 2388090,
    "y": 1028336,
    "t": 2428617
  },
  {
    "lo": 3830,
    "hi": 3837,
    "den": 4096,
    "lam": 44182332,
    "r3": 86856229,
    "r5": 97632356,
    "x": 2394706,
    "y": 1028488,
    "t": 2449158
  },
  {
    "lo": 3837,
    "hi": 3844,
    "den": 4096,
    "lam": 44591801,
    "r3": 87155197,
    "r5": 97726413,
    "x": 2401232,
    "y": 1028644,
    "t": 2470104
  },
  {
    "lo": 3844,
    "hi": 3851,
    "den": 4096,
    "lam": 45012987,
    "r3": 87456101,
    "r5": 97819308,
    "x": 2407659,
    "y": 1028803,
    "t": 2491460
  },
  {
    "lo": 3851,
    "hi": 3858,
    "den": 4096,
    "lam": 45446571,
    "r3": 87758984,
    "r5": 97911016,
    "x": 2413980,
    "y": 1028966,
    "t": 2513236
  },
  {
    "lo": 3858,
    "hi": 3865,
    "den": 4096,
    "lam": 45893296,
    "r3": 88063886,
    "r5": 98001512,
    "x": 2420189,
    "y": 1029132,
    "t": 2535436
  },
  {
    "lo": 3865,
    "hi": 3872,
    "den": 4096,
    "lam": 46353974,
    "r3": 88370852,
    "r5": 98090770,
    "x": 2426278,
    "y": 1029302,
    "t": 2558067
  },
  {
    "lo": 3872,
    "hi": 3879,
    "den": 4096,
    "lam": 46829491,
    "r3": 88679927,
    "r5": 98178763,
    "x": 2432238,
    "y": 1029476,
    "t": 2581137
  },
  {
    "lo": 3879,
    "hi": 3886,
    "den": 4096,
    "lam": 47320823,
    "r3": 88991159,
    "r5": 98265461,
    "x": 2438063,
    "y": 1029654,
    "t": 2604650
  },
  {
    "lo": 3886,
    "hi": 3893,
    "den": 4096,
    "lam": 47829042,
    "r3": 89304597,
    "r5": 98350835,
    "x": 2443743,
    "y": 1029836,
    "t": 2628613
  },
  {
    "lo": 3893,
    "hi": 3900,
    "den": 4096,
    "lam": 48355331,
    "r3": 89620295,
    "r5": 98434854,
    "x": 2449272,
    "y": 1030022,
    "t": 2653029
  },
  {
    "lo": 3900,
    "hi": 3907,
    "den": 4096,
    "lam": 48901005,
    "r3": 89938308,
    "r5": 98517484,
    "x": 2454640,
    "y": 1030212,
    "t": 2677906
  },
  {
    "lo": 3907,
    "hi": 3914,
    "den": 4096,
    "lam": 49467523,
    "r3": 90258692,
    "r5": 98598691,
    "x": 2459841,
    "y": 1030407,
    "t": 2703245
  },
  {
    "lo": 3914,
    "hi": 3921,
    "den": 4096,
    "lam": 50056514,
    "r3": 90581511,
    "r5": 98678437,
    "x": 2464865,
    "y": 1030606,
    "t": 2729052
  },
  {
    "lo": 3921,
    "hi": 3928,
    "den": 4096,
    "lam": 50669806,
    "r3": 90906827,
    "r5": 98756685,
    "x": 2469704,
    "y": 1030810,
    "t": 2755328
  },
  {
    "lo": 1964,
    "hi": 1971,
    "den": 2048,
    "lam": 51639879,
    "r3": 91399636,
    "r5": 98871156,
    "x": 2476600,
    "y": 1031125,
    "t": 2795630
  },
  {
    "lo": 1971,
    "hi": 1978,
    "den": 2048,
    "lam": 53039970,
    "r3": 92066131,
    "r5": 99018134,
    "x": 2485074,
    "y": 1031562,
    "t": 2851030
  },
  {
    "lo": 1978,
    "hi": 1985,
    "den": 2048,
    "lam": 54584739,
    "r3": 92743994,
    "r5": 99158291,
    "x": 2492671,
    "y": 1032020,
    "t": 2908333
  },
  {
    "lo": 1985,
    "hi": 1992,
    "den": 2048,
    "lam": 56306900,
    "r3": 93433980,
    "r5": 99291175,
    "x": 2499333,
    "y": 1032499,
    "t": 2967528
  },
  {
    "lo": 1992,
    "hi": 1999,
    "den": 2048,
    "lam": 58251584,
    "r3": 94136963,
    "r5": 99416259,
    "x": 2505011,
    "y": 1033000,
    "t": 3028593
  },
  {
    "lo": 1999,
    "hi": 2006,
    "den": 2048,
    "lam": 60483519,
    "r3": 94853980,
    "r5": 99532925,
    "x": 2509660,
    "y": 1033524,
    "t": 3091487
  },
  {
    "lo": 1003,
    "hi": 1010,
    "den": 1024,
    "lam": 64598470,
    "r3": 95958628,
    "r5": 99690448,
    "x": 2514632,
    "y": 1034353,
    "t": 3189135
  },
  {
    "lo": 1010,
    "hi": 1017,
    "den": 1024,
    "lam": 72688972,
    "r3": 97495254,
    "r5": 99862223,
    "x": 2517421,
    "y": 1035544,
    "t": 3325105
  },
  {
    "lo": 1017,
    "hi": 1024,
    "den": 1024,
    "lam": 90376365,
    "r3": 99127616,
    "r5": 99976555,
    "x": 2515805,
    "y": 1036832,
    "t": 3466943
  }
];
const W=[0n,4225n,325n,3925n];
function exactControls(){
 // Uniform named d-regular slot configurations: every word gets same stub multiplicity.
 // Independent paired-type word recursion ignores names and sums exactly over allowed
 // type arrangements, retaining both replica type-two frequencies.
 let records=[],assertions=0;
 for(let degrees of [[3,4,5],[1,4,7],[2,2,8],[2,5,5],[1,2,3,3],[2,2,2,3]]){
 let n=degrees.length,N=degrees.reduce((s,x)=>s+x,0),m=N/3,labels=Array.from({length:(1<<n)-1},(_,i)=>i+1),left=degrees.slice(),word=[];
 let counts=Array.from({length:labels.length},()=>Array.from({length:labels.length},()=>new Map()));
 let words=0n,distinct=0n;
 function visit(){
  if(word.length===N){words++;let ok=true;for(let j=0;j<N;j+=3)if(word[j]===word[j+1]||word[j]===word[j+2]||word[j+1]===word[j+2])ok=false;if(ok)distinct++;
   let r=labels.map(s=>{let w=1n,k=0;for(let j=0;j<N;j+=3){let t=((s>>word[j])&1)+((s>>word[j+1])&1)+((s>>word[j+2])&1);w*=W[t];k+=t===2}return{w,k}});
   for(let a=0;a<labels.length;a++)for(let b=0;b<labels.length;b++){
    let key=r[a].k+","+r[b].k,M=counts[a][b];let o=M.get(key)||[0n,0n,0n,0n];o[0]++;o[1]+=r[a].w*r[b].w;if(ok){o[2]++;o[3]+=r[a].w*r[b].w}M.set(key,o);
   }return;
  }
  for(let v=0;v<n;v++)if(left[v]){left[v]--;word.push(v);visit();word.pop();left[v]++}
 }
 visit();
 for(let a=0;a<labels.length;a++)for(let b=0;b<labels.length;b++){
  let group=[0,0,0,0];for(let i=0;i<n;i++)group[2*((labels[a]>>i)&1)+((labels[b]>>i)&1)]+=degrees[i];
  let initial=group.slice(),memo=new Map();
  function dp(left){let key=left.join(",");if(memo.has(key))return memo.get(key);let sum=left.reduce((s,x)=>s+x,0);
   if(sum===0)return new Map([["0,0",[1n,1n]]]);let M=new Map();for(let i=0;i<4;i++)if(left[i]){left[i]--;for(let j=0;j<4;j++)if(left[j]){left[j]--;for(let k=0;k<4;k++)if(left[k]){left[k]--;let p=(i>>1)+(j>>1)+(k>>1),q=(i&1)+(j&1)+(k&1);for(let [code,v] of dp(left)){let [x,y]=code.split(",").map(Number),K=(x+Number(p===2))+","+(y+Number(q===2)),r=M.get(K)||[0n,0n];r[0]+=v[0];r[1]+=v[1]*W[p]*W[q];M.set(K,r)}left[k]++}left[j]++}left[i]++}
   memo.set(key,M);return M}
  let X=dp(initial.slice()),named=counts[a][b];
  let fact=k=>{let x=1n;for(let i=2;i<=k;i++)x*=BigInt(i);return x},mult=group.reduce((s,g)=>s*fact(g),1n)/degrees.reduce((s,g)=>s*fact(g),1n);
  if(X.size!==named.size)throw Error("type table size");
  for(let [key,v] of X){let o=named.get(key);if(!o||v[0]*mult!==o[0]||v[1]*mult!==o[1])throw Error("named/paired-type mismatch");assertions+=2}
 }
 records.push({n,degrees,m,words:words.toString(),withinSlotDistinctWords:distinct.toString(),labelPairs:labels.length**2});
 }
 return{records,assertions};
}


function rawG(theta){let d=div(sub(theta,p),p);return add(rat(1),pow(d,3))}
function binaryKL(theta){let z=sub(rat(1),theta);return sum([theta[1]===0n?rat(0):mul(theta,logI(div(theta,p))),z[1]===0n?rat(0):mul(z,logI(div(z,q)))])}
function severeTile(lo,hi,den){let l=rat(lo,den),h=rat(hi,den),W=add(mul(rat(3,4),h),rat(1,4)),I0=(l[0]>p[1]?binaryKL(l):h[1]<p[0]?binaryKL(h):rat(0));return sub(mul(c,sub(logI(rawG(W)),logI(rawG(l)))),I0)[1]}
function severe(){
 let todo=[[18,100,100]],tiles=[],upper=null;
 while(todo.length){let [lo,hi,den]=todo.pop(),u=severeTile(lo,hi,den);if(u<rat(1,5)[0]){tiles.push([lo,hi,den]);upper=upper===null||u>upper?u:upper}else{if(den>2**26)throw Error("severe upper");todo.push([lo*2,lo+hi,den*2],[lo+hi,hi*2,den*2])}}
 tiles.sort((a,b)=>a[0]/a[2]-b[0]/b[2]);let l=18,d=100;for(let [a,b,k] of tiles){if(l*k!==a*d)throw Error("severe cover");l=b;d=k}if(l!==d)throw Error("severe end");
 let x=rat(1,10),pi=rat(1,59),theta=add(mul(sub(rat(1),pi),x),pi),w=add(mul(rat(3,4),theta),rat(1,4)),eta=sub(scale(w,3),rat(1)),V=[sub(rat(1),eta),eta],qq=sub(rat(1),w),Q=[scale(mul(w,pow(qq,2)),3),scale(mul(pow(w,2),qq),3)];
 let DC=sum(V.map((v,i)=>mul(v,logI(div(v,Q[i]))))),lf=add(mul(V[0],logI(f[1])),mul(V[1],logI(f[2]))),I=add(mul(sub(rat(1),pi),binaryKL(x)),mul(pi,binaryKL(rat(1)))),lower=sub(mul(c,sub(sub(lf,DC),logI(rawG(theta)))),I);
 if(lower[0]<=rat(13,50)[1])throw Error("severe lower");
 let h=rat(18,100),rho=add(mul(rat(3,4),h),rat(1,4)),q0=sub(rat(1),rho),t=rat(1,4),A=sum([mul(scale(mul(rho,pow(q0,2)),3),t),mul(scale(mul(pow(rho,2),q0),3),pow(t,2)),mul(pow(rho,3),pow(t,3))]),E=mul(c,sub(logI(A),mul(scale(rho,3),logI(t)))),H=neg(sum([h,sub(rat(1),h)].map(v=>mul(v,logI(v))))),gap=neg(add(H,E));
 if(gap[0]<=0n)throw Error("cover margin");
 return{tiles:tiles.length,tileList:tiles,upperScaled:String(upper),lowerScaled:lower.map(String),coverGap:gap.map(String)};
}
function run(){return{certificate:check(ROWS),heterogeneousNamedControls:exactControls(),jointSevere:severe()}}
if(typeof module!=="undefined")module.exports={run};
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(run(),null,2));
