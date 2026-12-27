// Exact finite-support posterior tree aggregation: uniformly weak vs rare hard erasures.
function run(){const rt=Math.sqrt(2);function aggregate(L,row){let M=[];for(const [a,pa] of L)for(const [b,pb] of L){const den=row?1-a*b/2:1+a*b;if(den<1e-12)continue;const z=row?(-(a+b)/2+a*b/rt)/den:(a+b+a*b/rt)/den;M.push([z,pa*pb*den])}return M}
const varr=L=>L.reduce((s,[m,p])=>s+p*m*m,0),mean=L=>L.reduce((s,[m,p])=>s+p*m,0),mass=L=>L.reduce((s,[m,p])=>s+p,0);
const cases=[];for(const x of [0.01,0.001,0.0001,0.00001])for(const law of ["weak","erasure"]){const L=law==="weak"?[[-Math.sqrt(x),.5],[Math.sqrt(x),.5]]:[[0,1-x],[-1/rt,2*x/3],[rt,x/3]],R=aggregate(L,true),V=aggregate(R,false),y=varr(R),z=varr(V);if(Math.abs(mass(V)-1)>1e-10||Math.abs(mean(V))>1e-10)throw Error("mass");cases.push({x,law,rowCoefficient:(y-.5*x)/(x*x),twoStepCoefficient:(z-x)/(x*x)})}
return {cases,scope:"finite posterior law numerical controls, not proof of uniform inequality or loggirth reconstruction"};
}
run()
