from system import *
from pathlib import Path
import json,math
# Entire verification rational arithmetic. SymPy is used solely for exact polynomial differentiation.
D=Path(__file__).parent;rec=json.loads(D.joinpath('stationary-candidate.json').read_text());assert rec['variables']==list(map(str,z)) and rec['active_low']==list(map(list,LO)) and rec['active_high']==list(map(list,HI)) and rec['signs']==SIG
center=list(map(F,rec['center']));rad=F(rec['radius']);A=[list(map(F,row)) for row in rec['inverse']];n=len(z);assert len(center)==len(A)==n and all(len(v)==n for v in A) and 0<rad<F(1,10**20)
I=lambda x:(F(x),F(x));add=lambda a,b:(a[0]+b[0],a[1]+b[1]);neg=lambda a:(-a[1],-a[0]);subi=lambda a,b:add(a,neg(b));
def mul(a,b):v=[x*y for x in a for y in b];return min(v),max(v)
def sq(a):return (F(0) if a[0]<=0<=a[1] else min(x*x for x in a),max(x*x for x in a))
def div(a,b):assert b[0]*b[1]>0;return mul(a,(1/b[1],1/b[0]))
def mag(a):return max(abs(v) for v in a)
def sumi(vals):
 t=I(0)
 for v in vals:t=add(t,v)
 return t
box=[(c-rad,c+rad) for c in center];pt=list(map(I,center))
# Reuse exact interval powers for every polynomial, avoiding huge repeated arithmetic.
from functools import lru_cache
@lru_cache(None)
def poly(f):return tuple((ee,F(int(c.p),int(c.q))) for ee,c in sy.Poly(f,*z).terms())
def evaluator(B):
 pp=[]
 for q in B:
    v=[I(1)]
    for k in range(8):v.append(mul(v[-1],q))
    pp.append(v)
 def ev(f):
    vals=[]
    for ee,c in poly(f):
       q=I(c)
       for j,k in enumerate(ee):
          if k:q=mul(q,pp[j][k])
       vals.append(q)
    return sumi(vals)
 return ev
ev=evaluator(box);ep=evaluator(pt);J=sy.Matrix(system).jacobian(z);Fpt=[ep(f)[0] for f in system];JB=[[ev(J[i,j]) for j in range(n)] for i in range(n)]
AF=[sum(A[i][j]*Fpt[j] for j in range(n)) for i in range(n)];B0=[[subi(I(1 if i==j else 0),sumi(mul(I(A[i][k]),JB[k][j]) for k in range(n))) for j in range(n)] for i in range(n)];eta=max(sum(mag(v) for v in row) for row in B0);res=max(map(abs,AF));assert eta<F(1,10**20) and res+eta*rad<rad/2
print('exact rational contraction: 22-variable cube radius',rad,'row norm <1e-20, image radius <1/2 cube, existence and uniqueness PASS',flush=True)
# Full strict signs away from the 8 active endpoint contacts.
coords=box[:14];rr,ss=coords[-2:];assert 0<rr[0]<rr[1]<ss[0] and all(v[0]>0 for v in box[14:]);g2=div(ss,rr)
scale=10**28;lo=math.isqrt((g2[0]*scale*scale).__floor__());hi=math.isqrt((g2[1]*scale*scale).__ceil__())+1;assert F(lo,scale)**2<=g2[0] and F(hi,scale)**2>=g2[1]
print('certified local axis-ratio interval',str(F(lo,scale)),str(F(hi,scale)),flush=True)
def orientation(q):i,j,k=q;return sy.expand(cr(sub(P[j],P[i]),sub(P[k],P[i])))
for q in T:assert mul(ev(orientation(q)),I(ori(q)))[0]>0
# Independently regenerate crossing ownership from orientation signs and crossing tests.
from collections import defaultdict
G=defaultdict(list);quad={}
for q in Q:
 i,j,k,l=q
 for e,f in [((i,j),(k,l)),((i,k),(j,l)),((i,l),(j,k))]:
    if ori(e+(f[0],))*ori(e+(f[1],))<0 and ori(f+(e[0],))*ori(f+(e[1],))<0:
       assert q not in quad;quad[q]=(e,f);G[e].append(f);G[f].append(e)
col={}
for e in G:
 if e in col:continue
 assert not col;col[e]=0;todo=[e]
 while todo:
    p=todo.pop()
    for q in G[p]:
       if q in col:assert col[q]!=col[p]
       else:col[q]=1-col[p];todo.append(q)
assert len(quad)==30
loact=set(LO);hiact=set(HI);checks=0
for q,(e,f) in quad.items():
 if col[e]:e,f=f,e
 ds=-ori(e+(f[0],))*parity(e+f);assert mul(ev(det(q,0)),I(ds))[0]>0 and mul(ev(sy.expand(det(q,1)-det(q,0))),I(-ds))[0]>0;checks+=2
 if q in loact:assert SIG[LO.index(q)]==ds
 else:assert mul(ev(det(q,r)),I(ds))[0]>0;checks+=1
 if q in hiact:assert SIG[4+HI.index(q)]==-ds
 else:assert mul(ev(det(q,s)),I(-ds))[0]>0;checks+=1
print('strict orientation and rank-one/remaining endpoint signs: 56 triangle,',checks,'power signs, all 8 active masks verified PASS',flush=True)
# Use outward rational decimal enclosure after EVERY interval operation in the
# reduced Hessian proof. This controls denominator growth, retaining full rigor.
GRID=10**70
def outward(a,b):return (F((a*GRID).__floor__(),GRID),F((b*GRID).__ceil__(),GRID))
def add(a,b):return outward(a[0]+b[0],a[1]+b[1])
def mul(a,b):v=[x*y for x in a for y in b];return outward(min(v),max(v))
def sq(a):return outward(F(0) if a[0]<=0<=a[1] else min(x*x for x in a),max(x*x for x in a))
def div(a,b):assert b[0]*b[1]>0;return mul(a,outward(1/b[1],1/b[0]))
# Active gradients: choose nonsingular pivot columns by exact interval elimination.
G0=[[ev(JF[i,j]) for j in range(14)] for i in range(8)];tmp=[v[:] for v in G0];piv=[];used=set()
for k in range(8):
 choices=[(min(abs(t[0]),abs(t[1])),i,j) for i in range(k,8) for j in range(14) if j not in used and (t:=tmp[i][j])[0]*t[1]>0];assert choices
 _,i,j=max(choices);piv.append(j);used.add(j);tmp[k],tmp[i]=tmp[i],tmp[k]
 for i in range(k+1,8):
    f=div(tmp[i][j],tmp[k][j]);tmp[i]=[subi(x,mul(f,y)) for x,y in zip(tmp[i],tmp[k])]
free=[i for i in range(14) if i not in used];assert len(free)==6
P0=[[G0[i][j] for j in piv]+[I(int(i==j)) for j in range(8)] for i in range(8)]
for k in range(8):
 choices=[(min(abs(P0[i][k][0]),abs(P0[i][k][1])),i) for i in range(k,8) if P0[i][k][0]*P0[i][k][1]>0];assert choices
 _,i=max(choices);P0[i],P0[k]=P0[k],P0[i];q=P0[k][k];P0[k]=[div(x,q) for x in P0[k]]
 for i in range(8):
    if i==k:continue
    q=P0[i][k];P0[i]=[subi(x,mul(q,y)) for x,y in zip(P0[i],P0[k])]
PI0=[v[8:] for v in P0];T0=[[I(0) for j in range(6)] for i in range(14)]
for k,j in enumerate(free):T0[j][k]=I(1)
for k,j in enumerate(piv):
 for l,u in enumerate(free):T0[j][l]=neg(sumi(mul(PI0[k][i],G0[i][u]) for i in range(8)))
# Scaled Hessian of true f=s/r minus Lagrangian constraints (mu=r² lambda).
H=[[I(0) for j in range(14)] for i in range(14)];H[12][12]=mul(I(2),div(ss,rr));H[12][13]=H[13][12]=I(-1)
for k,f in enumerate(F0):
 HH=sy.hessian(f,a);mu=box[14+k]
 for i in range(14):
    for j in range(i,14):
       v=mul(mu,ev(HH[i,j]));H[i][j]=subi(H[i][j],v)
       if j!=i:H[j][i]=H[i][j]
# Reduced Hessian interval T^T H T and exact LDL positive pivots.
HT=[[sumi(mul(H[i][k],T0[k][j]) for k in range(14)) for j in range(6)] for i in range(14)]
R=[[sumi(mul(T0[k][i],HT[k][j]) for k in range(14)) for j in range(6)] for i in range(6)]
L=[[I(0) for j in range(6)] for i in range(6)];diag=[]
for i in range(6):
 d=subi(R[i][i],sumi(mul(sq(L[i][k]),diag[k]) for k in range(i)));assert d[0]>0;diag.append(d);L[i][i]=I(1)
 for j in range(i+1,6):L[j][i]=div(subi(R[j][i],sumi(mul(mul(L[j][k],L[i][k]),diag[k]) for k in range(i))),d)
print('active rank 8, positive scaled KKT multipliers 8, tangent dimension 6, all exact LDL pivot lower bounds positive PASS',flush=True)
print('LDL pivots approximate',[(float(a),float(b)) for a,b in diag],flush=True)
