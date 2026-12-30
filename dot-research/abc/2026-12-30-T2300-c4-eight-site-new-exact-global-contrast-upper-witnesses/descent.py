"""Coordinate descent in strict rank-one sign cells; every improvement is checked with exact Fraction ellipses."""
from pathlib import Path
from scipy.optimize import minimize_scalar
from fractions import Fraction as F
import json,math,numpy as np
ns={};exec(Path('/tmp/c4-axis-order-coordinate-pilot/search.py').read_text().split('\nout=Path(sys.argv[1])')[0],ns);verify=ns['verify'];W=ns['W'];T=ns['T'];Q=ns['Q'];ori=ns['ori'];determinants=ns['determinants'];cross_edges=ns['cross_edges'];TT=np.asarray(T);QQ=np.asarray(Q);rng=np.random.default_rng(421)
D=Path(__file__).parent;raw=[json.loads(l) for l in (D/'results.jsonl').read_text().splitlines()];opt=[json.loads(l) for l in (D/'optimized.jsonl').read_text().splitlines()];starts=[]
# One class2 optimized witness, up to four distinct class3 feasibility witnesses, old class4 near global.
starts.append((2,min((r['best'] for r in opt if 'best' in r and r['class']==2),key=lambda z:F(z['g2']))))
A=[r['exact'] for r in raw if 'exact' in r and r['class']==3];starts.extend((3,z) for z in sorted(A,key=lambda z:F(z['g2']))[:4]);starts.append((4,min((r['best'] for r in opt if 'best' in r and r['class']==4),key=lambda z:F(z['g2']))))
cr=lambda a,b:a[:,0]*b[:,1]-a[:,1]*b[:,0]
def inc(P,power):
 a=P[QQ[:,:3]]-P[QQ[:,3]][:,None,:];q=power[QQ[:,:3]]-power[QQ[:,3]][:,None];return cr(a[:,0],a[:,1])*q[:,2]+cr(a[:,1],a[:,2])*q[:,0]+cr(a[:,2],a[:,0])*q[:,1]
out=(D/'descent.jsonl').open('x',buffering=1)
for sid,(cl,rec) in enumerate(starts):
 w=W[cl];P=np.array([[float(F(x)) for x in p] for p in rec['P']]);P=(P-P.min(axis=0))/(P.max(axis=0)-P.min(axis=0));X=np.argsort(P[:,0]);Y=np.argsort(P[:,1]);dx,dy,_=determinants(w);D1=np.array([dx[q] for q in Q]);D2=np.array([dy[q] for q in Q]);s=np.array([ori(w,q) for q in T]);C=np.array([cross_edges(w,q) is not None for q in Q]);V=[(int(i),0) for i in X[1:-1]]+[(int(i),1) for i in Y[1:-1]]
 def bank(P):
    ox=cr(P[TT[:,1]]-P[TT[:,0]],P[TT[:,2]]-P[TT[:,0]])*s;d1=inc(P,P[:,0]**2)*D1;d2=inc(P,P[:,1]**2)*D2
    return np.r_[ox,d1,d2]
 def score(P):
    z=bank(P)
    if min(z)<=1e-15:return float('inf')
    x=z[len(T):len(T)+len(Q)][C];y=z[len(T)+len(Q):][C];r=np.log(x)-np.log(y);return float(max(r)-min(r))
 def interval(P,i,o):
    order=X if o==0 else Y;k=int(np.flatnonzero(order==i)[0]);x=P[i,o];lo=P[order[k-1],o]-x;hi=P[order[k+1],o]-x
    p0=bank(P);P1=P.copy();P1[i,o]=x+1;pp=bank(P1);P1[i,o]=x-1;pm=bank(P1);B=(pp-pm)/2;C0=(pp+pm-2*p0)/2
    for a,b,c in zip(C0,B,p0):
       assert c>0
       roots=[]
       if abs(a)<1e-11*max(abs(b),abs(c),1e-15):
          if abs(b)>1e-15:roots=[-c/b]
       else:
          disc=b*b-4*a*c
          if disc>=0:
             d=math.sqrt(disc);q=-(b+math.copysign(d,b))/2
             if q==0:roots=[-b/(2*a)]
             else:roots=[q/a,c/q]
       for r in roots:
          if lo<r<0:lo=r
          if 0<r<hi:hi=r
    # Keep a tiny strict margin, even for a very short feasible interval.
    gap=max(1e-13,1e-7*(hi-lo));return lo+min(gap,-lo/3),hi-min(gap,hi/3)
 best=rec;v0=score(P);print('START',sid,cl,math.exp(v0/2),flush=True)
 for sweep in range(18):
    old=v0
    for k in rng.permutation(len(V)):
       i,o=V[int(k)];lo,hi=interval(P,i,o)
       if hi-lo<1e-11:continue
       def f(a):
          Z=P.copy();Z[i,o]+=a;return score(Z)
       grid=np.r_[np.linspace(lo,hi,11),0.];grid.sort();vals=[f(x) for x in grid];j=int(np.argmin(vals));t=grid[j];val=vals[j]
       if 0<j<len(grid)-1 and grid[j+1]-grid[j-1]>1e-10:
          z=minimize_scalar(f,bounds=(grid[j-1],grid[j+1]),method='bounded',options={'xatol':1e-10});
          if z.fun<val:val,t=float(z.fun),float(z.x)
       if val<v0-1e-10:P[i,o]+=t;v0=val
    if sweep%3==0 or old-v0<1e-8:
       q=verify(P[:,0],P[:,1],w)
       if q and F(q['g2'])<F(best['g2']):best=q;out.write(json.dumps({'class':cl,'seed':sid,'sweep':sweep,'exact':q},separators=(',',':'))+'\n')
       print('SWEEP',sid,cl,sweep,'numeric',math.exp(v0/2),'exact',best['strict_g'],flush=True)
    if old-v0<1e-8:break
 out.write(json.dumps({'class':cl,'seed':sid,'best':best},separators=(',',':'))+'\n');print('BEST',sid,cl,best['strict_g'],flush=True)
out.close()
