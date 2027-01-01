
import json,sys,itertools as it,math
from fractions import Fraction as Q
import sympy as s
d=json.loads(sys.stdin.read());base=d['base'];cert=d['cert'];X0=[tuple(map(Q,x)) for x in base['X']]
pole=tuple(map(Q,cert['pole']));delta=Q(cert['full_lift_neighborhood_delta']);R=int(cert['safe_projection_radius']);L=int(cert['translation_spacing'])
o0=pole+(sum(z*z for z in pole),1);Z=s.symbols('z0:4');W=Z+(1,)
# Modestly perturbed second copy, deterministic exact rational coordinates.
changes=[(1,-2,4),(3,5,-2),(-4,2,1),(2,-3,5),(6,1,-4),(-1,4,3),(2,-5,-2),(-3,-2,1)]
X1=[tuple(a+Q(b,10**8) for a,b in zip(x,w)) for x,w in zip(X0,changes)]
blocks=[X0,X1];Y=[];allballs=[];records=[]
def norm2(x):return sum(z*z for z in x)
def inv(x):
 a=tuple(z-o for z,o in zip(x,pole));D=norm2(a);assert D>0;return tuple(z/D for z in a)
def det(A):return s.Matrix(A).det()
def vp(x):return tuple(x)+(norm2(x),1)
def dc(expr,sg):
 F=s.expand(expr);c=[Q(F.coeff(z)) for z in Z];a=Q(F.subs({z:v for z,v in zip(Z,o0)}));b=delta/2*sum(abs(x) for x in c)
 assert sg*a>b;return str(sg*a-b)
for k,X in enumerate(blocks):
 V=[vp(x) for x in X];F=(0,1,2,7);RR=(0,1,3,7);U=(0,1,2,3,7);I=(0,1,2,5,6,7)
 # exact own local physical signs
 sf=[int(s.sign(det([V[i] for i in F+(j,)]))) for j in (3,4,5,6)];sr=[int(s.sign(det([V[i] for i in RR+(j,)]))) for j in (2,4,5,6)]
 assert sf==[1,1,1,1] and sr==[-1,1,1,1]
 for rec in base['blocks']:
  J=rec['I'];e=set(rec['e']);w=[(-1)**j*det([V[i] for i in J if i!=a]) for j,a in enumerate(J)]
  neg={i for i,a in zip(J,w) if a<0};pos={i for i,a in zip(J,w) if a>0}
  assert (neg==e or pos==e) and set(J)-e<=set(rec['U'])
 # strict uniform safety for every inverse remote 4D point in delta/2 box
 margins=[dc(det([V[i] for i in F]+[W]),1),dc(det([V[i] for i in RR]+[W]),1)]
 for j,i in enumerate(I):
  A=[W if x==5 else V[x] for x in I if x!=i]
  margins.append(dc((-1)**j*det(A),[1,1,-1,1,-1,1][j]))
 # generic coordinates in transformed chart then translate
 centers=(Q(k*L),Q(0),Q(0));P=[tuple(a+b for a,b in zip(inv(x),centers)) for x in X]
 assert all(norm2(tuple(a-b for a,b in zip(y,centers)))<R*R for y in P)
 Y+=P
 for T in base['repair_triples']:
  ref=next(b for b in cert['inverted_balls'] if b['T']==T)
  c=tuple(Q(a)+b for a,b in zip(ref['center'],centers));R2=Q(ref['radius_squared']);allballs.append((tuple(i+8*k for i in T),c,R2))
 records.append({"gadget":k,"uniform_box_margins":margins,"F_side":sf,"R_side":sr})
for T,c,R2 in allballs:
 P=[R2-norm2(tuple(a-b for a,b in zip(y,c))) for y in Y]
 assert all(P) and tuple(i for i,a in enumerate(P) if a>0)==T
# all mixed ordinary/lifted GP in the 16-point rational stock (with pole)
V=[vp(y) for y in Y]+[(Q(0),Q(0),Q(0),Q(1),Q(0))]
def rankdet(A,p):
 A=[[a.numerator*pow(a.denominator,-1,p)%p for a in r] for r in A];f=1
 for i in range(len(A)):
  k=next((j for j in range(i,len(A)) if A[j][i]),None)
  if k is None:return 0
  if k!=i:A[k],A[i]=A[i],A[k];f=-f
  a=A[i][i];f=f*a%p;b=pow(a,-1,p)
  for j in range(i+1,len(A)):
   t=A[j][i]*b%p
   for z in range(i+1,len(A)):A[j][z]=(A[j][z]-t*A[i][z])%p
   A[j][i]=0
 return f%p
z=[0,0]
for I in it.combinations(range(17),5):
 a=rankdet([V[i] for i in I],1000000007);b=rankdet([V[i] for i in I],1000000009);z[0]+=not a;z[1]+=not b;assert a or b
# every remote actual point far from each projection center
for k in range(2):
 c=(Q(k*L),Q(0),Q(0));assert all(norm2(tuple(a-b for a,b in zip(Y[i],c)))>R*R for i in range(8*(1-k),8*(1-k)+8))
print(json.dumps({"sites":len(Y),"strict_actual_traces":len(allballs),"rational_points":[list(map(str,y)) for y in Y],"balls":[{"T":T,"center":list(map(str,c)),"radius_squared":str(R2)} for T,c,R2 in allballs],"actual_GP_five_tests":6188,"mod_zero_counts":z,"local_uniform_records":records,"disjoint_projection_radius":R,"translation_spacing":L,"Steiner_lower_bound":2},sort_keys=True))
