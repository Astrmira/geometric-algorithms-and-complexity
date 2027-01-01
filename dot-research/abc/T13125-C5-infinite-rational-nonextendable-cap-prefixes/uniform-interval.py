
import json,sys,itertools as it,math
from fractions import Fraction as Q
import sympy as s
d=json.loads(sys.stdin.read());X=d['X'];V=[tuple(x)+(sum(z*z for z in x),1) for x in X];tau=s.symbols('t')
q=(2+tau,tau**2,2+tau**3);W=q+(sum(z*z for z in q),1);eps=Q(1,1024)
def poly(expr):return [Q(x) for x in reversed(s.Poly(expr,tau).all_coeffs())]
def det(A):return s.Matrix(A).det()
def sign_certificate(name,F,allow_zero=False):
 a=poly(F);i=next(i for i,x in enumerate(a) if x);lead=a[i];bound=sum(abs(a[j])*eps**(j-i) for j in range(i+1,len(a)))
 assert abs(lead)>bound and (allow_zero or i==0)
 return {"name":name,"coefficients":[str(x) for x in a],"leading_order":i,"sign":1 if lead>0 else -1,"margin":str(abs(lead)-bound)}
out=[]
for F,name in [((0,1,2,7),"F0127"),((0,1,3,7),"R0137")]:
 g=sign_certificate(name,det([V[i] for i in F]+[W]));assert g['sign']==1;out.append(g)
I=(0,1,2,5,6,7)
for j,i in enumerate(I):
 A=[W if k==5 else V[k] for k in I if k!=i]
 g=sign_certificate("B_cofactor_"+str(i),(-1)**j*det(A));out.append(g)
# exact signs of circuit B must be equal to one common sign times desired row
sg=[r['sign'] for r in out[-6:]]
assert sg in ([1,1,-1,1,-1,1],[-1,-1,1,-1,1,-1])
# three unchanged strict ball powers (exclude 5)
for rec in d['simple']:
 if rec['T']==[1,3,5]:continue
 c=list(map(Q,rec['center']));R=Q(rec['radius2']);g=sign_certificate("fixed_ball_"+''.join(map(str,rec['T'])),R-sum((a-b)**2 for a,b in zip(q,c)));assert g['sign']==-1;out.append(g)
power=tuple(85-sum((a-b)**2 for a,b in zip(x,(0,9,2))) for x in X);assert power==(-88,4,-41,50,-1,0,-9,-25)
excess=s.expand(sum((a-b)**2 for a,b in zip(q,(0,9,2)))-85)
assert excess==tau**6+tau**4-17*tau**2+4*tau
delta=eps/2;assert delta<Q(1,2) and 4-17*eps>3
# Find surviving hull facet for every nonmatching pair in four chosen triples.
pairs=[tuple(e) for e in d['pairs']];F0=sorted(tuple(sorted(J)) for J in it.product(*pairs))
keys={e for T in d['repair_triples'] for e in it.combinations(T,2)}-set(pairs)
facet_certs=[]
for e in sorted(keys):
 found=None
 for F in F0:
  if not set(e)<=set(F):continue
  A=[V[i] for i in F];vals=[int(det(A+[V[j]])) for j in range(8) if j not in F];sg0=1 if vals[0]>0 else -1;assert all(sg0*x>0 for x in vals)
  try:g=sign_certificate("surviving_edge_"+str(e),sg0*det(A+[W]),True)
  except AssertionError:continue
  if g['sign']==1:found={"edge":e,"facet":F,"all_old_outside_signs":vals,"new_sign":g};break
 if found is None:raise ValueError(e)
 facet_certs.append(found)
print(json.dumps({"curve":"(2+t,t^2,2+t^3)","epsilon":str(eps),"t_interval":[str(eps/2),str(eps)],"new_135_center":[0,9,2],"new_135_radius2":str(85+delta),"through5_power":power,"new_separation_excess":str(excess),"all_primary_interval_signs":out,"surviving_nonmatching_edges":facet_certs},sort_keys=True))
