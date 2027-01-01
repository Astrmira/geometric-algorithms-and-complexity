
import json,sys,itertools as it
from fractions import Fraction as Q
import sympy as s
d=json.loads(sys.stdin.read());base=d['base'];cert=d['cert'];reg=d['regular'];lit=d['literal'];X0=[tuple(map(Q,x)) for x in base['X']]
pole=tuple(map(Q,cert['pole']));L=int(cert['translation_spacing'])
changes=[(1,-2,4),(3,5,-2),(-4,2,1),(2,-3,5),(6,1,-4),(-1,4,3),(2,-5,-2),(-3,-2,1)]
X1=[tuple(a+Q(b,10**8) for a,b in zip(x,w)) for x,w in zip(X0,changes)]
V0=[x+(sum(a*a for a in x),Q(1)) for x in X0];V1=[x+(sum(a*a for a in x),Q(1)) for x in X1]
# Verify perturbation preserves literal one-Steiner triangulation orientations.
lw=lit['weights'];den=sum(lw)
def lpoint(V):return tuple(sum(w*V[i][j] for i,w in enumerate(lw))/den for j in range(5))
A0=V0+[lpoint(V0)];A1=V1+[lpoint(V1)]
for I in it.combinations(range(9),5):
 d0=s.Matrix([A0[i] for i in I]).det();d1=s.Matrix([A1[i] for i in I]).det();assert d0*d1>0
# Regular edge-split one-Steiner local heights; projective transformation and translate.
h0=list(map(Q,reg['integer_heights']));cells=[tuple(I) for I in d['regular_cells']['lower_4_simplices']]
def inv(v,a):
 p=v[:3];s0=v[3];D=s0-2*sum(i*j for i,j in zip(p,pole))+sum(i*i for i in pole);assert D>0
 y=tuple((u-v)/D for u,v in zip(p,pole));q=tuple(u+v for u,v in zip(y,a));r=1/D+2*sum(u*v for u,v in zip(a,y))+sum(u*u for u in a)
 return q+(r,Q(1)),D
h=[];V=[];centers=[(Q(0),)*3,(Q(L),Q(0),Q(0))]
for i,A in enumerate([V0,V1]):
 A=list(A)+[tuple((A[0][j]+2*A[4][j])/3 for j in range(5))]
 for a,b in zip(A,h0):
  v,D=inv(a,centers[i]);V.append(v);h.append(b/D)
# base regular subdivision heights max of supporting tangent-affine functions.
def ell(i,v):return 2*sum(a*b for a,b in zip(centers[i],v[:3]))-sum(a*a for a in centers[i])
f=[max(ell(0,v),ell(1,v)) for v in V]
forms=[];eps=Q(1)
for i in range(2):
 for I0 in cells:
  I=tuple(j+9*i for j in I0);l=tuple(Q(x) for x in s.Matrix([V[j] for j in I]).inv()*s.Matrix([h[j] for j in I]))
  for j in range(18):
   if j in I:continue
   gap=f[j]-ell(i,V[j]);df=h[j]-sum(a*b for a,b in zip(l,V[j]))
   if j//9==i:assert gap==0 and df>0
   else:
    assert gap>0
    if df<0:eps=min(eps,gap/(2*abs(df)))
  forms.append((i,I,l))
assert eps>0
H=[a+eps*b for a,b in zip(f,h)];minimum=None
for i,I,l in forms:
 for j in range(18):
  gap=H[j]-ell(i,V[j])-eps*sum(a*b for a,b in zip(l,V[j]))
  if j in I:assert not gap
  else:assert gap>0;minimum=gap if minimum is None else min(gap,minimum)
print(json.dumps({"literal_perturbed_all_126_orientation_signs_preserved":True,"strict_regular_local_maximal_cells":len(forms),"epsilon":str(eps),"min_global_lower_support_gap":str(minimum),"global_heights":list(map(str,H)),"projection_spacing":L,"selected_requests":8,"Steiner":2,"full_global_cap_upper_claim":False},sort_keys=True))
