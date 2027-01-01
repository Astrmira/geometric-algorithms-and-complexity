
import sys,json,itertools as it,math
from fractions import Fraction as Q
import sympy as s
d=json.loads(sys.stdin.read());X=[tuple(map(Q,x)) for x in d['X']];V=[x+(sum(z*z for z in x),1) for x in X];a=Q(1,2048);o=(2+a,a*a,2+a*a*a);O=o+(sum(z*z for z in o),1)
Z=s.symbols('z0:4');Y=Z+(1,)
def det(A):return s.Matrix(A).det()
func=[]
for J in [(0,1,2,7),(0,1,3,7)]:
 func.append(("side_"+''.join(map(str,J)),det([V[i] for i in J]+[Y]),1))
I=(0,1,2,5,6,7)
for j,i in enumerate(I):
 F=(-1)**j*det([Y if k==5 else V[k] for k in I if k!=i]);func.append(("replacement_cofactor_"+str(i),F,[1,1,-1,1,-1,1][j]))
balls=[]
for rec in d['simple']:
 if rec['T']==[1,3,5]:c=(Q(0),Q(9),Q(2));R=Q(174081,2048)
 else:c=tuple(map(Q,rec['center']));R=Q(rec['radius2'])
 balls.append((rec['T'],c,R))
 F=R-sum(z*z for z in c)+2*sum(a*b for a,b in zip(c,Z))-Z[3]
 func.append(("ball_"+''.join(map(str,rec['T'])),F,-1))
bounds=[];coeff=[]
for name,F,sg in func:
 F=s.expand(F);lin=[Q(F.coeff(z)) for z in Z];base=Q(F.subs({z:v for z,v in zip(Z,O)}));assert base*sg>0
 bound=abs(base)/(2*(1+sum(abs(x) for x in lin)));bounds.append(bound)
 coeff.append({"name":name,"sign":sg,"linear_coefficients":list(map(str,lin)),"value_at_o":str(base),"box_radius_bound":str(bound)})
delta=min(bounds);assert delta>0
# round downward to dyadic for small clear proof
bits=0
while Q(1,2**bits)>delta:bits+=1
delta=Q(1,2**bits)
Rceil=math.ceil((2*sum(abs(z) for z in o)+2)*4/delta)+1
def norm2(x):return sum(z*z for z in x)
inv=[]
for x in X:
 u=tuple(a-b for a,b in zip(x,o));D=norm2(u);assert D>0;inv.append(tuple(a/D for a in u))
invB=[]
for T,c,R0 in balls:
 u=tuple(a-b for a,b in zip(c,o));D=norm2(u)-R0;assert D>0
 C=tuple(a/D for a in u);R2=R0/(D*D)
 invB.append({"T":T,"center":list(map(str,C)),"radius_squared":str(R2)})
 assert sum(abs(x) for x in C)<Rceil and (Rceil-sum(abs(x) for x in C))**2>R2
assert max(sum(abs(x) for x in u) for u in inv)<Rceil
assert Q(1,Rceil)<delta/4 and 2*sum(abs(z) for z in o)/Rceil+Q(1,Rceil*Rceil)<delta/4
# check transformed balls by exact Euclidean powers, transformed finite GP all subsets
for B in invB:
 C=tuple(map(Q,B['center']));R=Q(B['radius_squared']);powers=[R-norm2(tuple(a-b for a,b in zip(x,C))) for x in inv]
 assert all(powers) and [j for j,x in enumerate(powers) if x>0]==B['T']
print(json.dumps({"pole":list(map(str,o)),"full_lift_neighborhood_delta":str(delta),"delta_bits":bits,"safe_interval_functions":coeff,"safe_projection_radius":Rceil,"translation_spacing":4*Rceil,"inverted_sites":[list(map(str,x)) for x in inv],"inverted_balls":invB,"uniform_inverse_bounds":[str(Q(1,Rceil)),str(2*sum(abs(z) for z in o)/Rceil+Q(1,Rceil*Rceil))]},sort_keys=True))
