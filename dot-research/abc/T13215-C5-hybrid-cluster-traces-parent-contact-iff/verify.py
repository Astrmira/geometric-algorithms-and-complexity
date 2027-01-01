
import sys,json,itertools as it,random
from fractions import Fraction as Q
import sympy as s
d=json.loads(sys.stdin.read());X=[tuple(map(Q,x)) for x in d['X']];rng=random.Random(714)
def norm2(x):return sum(a*a for a in x)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sm(t,a):return tuple(t*x for x in a)
def sumv(xs):return tuple(map(sum,zip(*xs)))
def vp(x):return x+(norm2(x),Q(1))
def rankdet(A,p):
 A=[[a.numerator*pow(a.denominator,-1,p)%p for a in r] for r in A];f=1
 for i in range(len(A)):
  j=next((k for k in range(i,len(A)) if A[k][i]),None)
  if j is None:return 0
  if j!=i:A[i],A[j]=A[j],A[i];f=-f
  a=A[i][i];f=f*a%p;iv=pow(a,-1,p)
  for j in range(i+1,len(A)):
   t=A[j][i]*iv%p
   for k in range(i+1,len(A)):A[j][k]=(A[j][k]-t*A[i][k])%p
   A[j][i]=0
 return f%p
delta=Q(1,2**20)
def clusters(sizes):
 out=[];rows=[];group=[]
 for i,m in enumerate(sizes):
  js=[]
  for j in range(m):
   if m==1:q=X[i]
   else:q=add(X[i],tuple(delta*rng.randint(-8,8) for _ in range(3)))
   assert q not in out
   js.append(len(out));out.append(q);group.append(i)
  rows.append(js)
 H=[vp(x) for x in out]+[(Q(0),Q(0),Q(0),Q(1),Q(0))]
 z=[0,0];c=0
 for I in it.combinations(range(len(H)),5):
  a=rankdet([H[j] for j in I],1000000007);b=rankdet([H[j] for j in I],1000000009);z[0]+=not a;z[1]+=not b;c+=1
  if not(a or b):return None
 return out,rows,group,c,z
def make(sizes):
 while True:
  q=clusters(sizes)
  if q is not None:return q
def positive(F,S,c0,R0,sizes):
 Q0,rows,group,cnt,z=make(sizes);fat=tuple(F);inside=set(j for i in S for j in rows[i]);assert all(len(rows[i])==1 for i in S)
 p=[X[i] for i in fat];assert all(norm2(sub(x,c0))==R0 for x in p)
 assert all((norm2(sub(X[i],c0))<R0) if i in S else (norm2(sub(X[i],c0))>R0) for i in range(8) if i not in fat)
 W=[sub(x,p[0]) for x in p[1:]]
 U=[tuple(map(Q,x)) for x in s.Matrix(W).nullspace()] if W else [tuple(Q(int(i==j)) for i in range(3)) for j in range(3)]
 for aa in it.product([Q(-1,1000),Q(0),Q(1,1000)],repeat=len(U)):
  u=sumv([sm(a,x) for a,x in zip(aa,U)]) if U else (Q(0),)*3;cu=add(c0,u)
  for I in it.product(*(rows[i] for i in F)):
   a=Q0[I[0]];D=[sub(Q0[i],a) for i in I[1:]]
   if W:
    A=s.Matrix([[2*dot(r,w) for w in W] for r in D]);rhs=s.Matrix([norm2(Q0[i])-norm2(a)-2*dot(r,cu) for r,i in zip(D,I[1:])]);assert A.det()
    lam=list(map(Q,A.inv()*rhs));c=add(cu,sumv([sm(t,w) for t,w in zip(lam,W)]))
   else:c=cu
   B=[norm2(sub(x,c)) for x in Q0];v=B[I[0]]
   assert all(B[i]==v for i in I)
   want=set(I)|inside;outside=[B[j] for j in range(len(B)) if j not in want]
   if outside and min(outside)<=v:continue
   if any(B[j]>=v for j in inside):continue
   R=(v+min(outside))/2 if outside else v+1
   P=[R-b for b in B];assert R>0 and all(P) and {j for j,x in enumerate(P) if x>0}==want
   return {"boundary_parent":F,"interior_singleton_parent":S,"parent_center":list(map(str,c0)),"parent_radius2":str(R0),"cluster_sizes":sizes,"actual_points":[list(map(str,q)) for q in Q0],"cluster_rows":rows,"aug_GP_tests":cnt,"mod_zero_counts":z,"equal_minimum":str(v),"center":list(map(str,c)),"radius2":str(R),"chosen_labels":sorted(want),"powers":list(map(str,P))}
 raise AssertionError("no ball")
# true parent Delaunay triangle 016: all three clusters fat, some outsiders fat too.
pos=[]
for sizes in ([2,3,1,2,1,1,4,2],[3,2,1,1,2,2,3,1],[4,4,1,1,1,1,2,1]):
 pos.append(positive((0,1,6),(),tuple(map(Q,("133/110","343/330","-639/110"))),Q(245849,9900),sizes))
# missing parent pair04, two fat endpoints and singleton repair6 strictly inside.
for sizes in ([3,2,1,2,4,2,1,1],[2,1,2,1,2,1,1,2],[4,1,1,1,3,1,1,1]):
 pos.append(positive((0,4),(6,),tuple(map(Q,("13/4","3","-13/4"))),Q(301,8),sizes))
# all three parent labels fat; every possible transversal exact triple impossible.
Q0,rows,group,c,z=make([2,1,1,1,2,1,2,1]);V=[vp(x) for x in Q0];neg=[]
for a,b,c1 in it.product(rows[0],rows[4],rows[6]):
 c2=next(j for j in rows[6] if j!=c1);I=[a,rows[1][0],rows[2][0],b,c2,rows[7][0]]
 w=[(-1)**j*Q(s.Matrix([V[i] for k,i in enumerate(I) if k!=j]).det()) for j in range(6)]
 if w[0]>0:w=[-x for x in w]
 assert all(w[j]<0 for j in (0,3)) and all(w[j]>0 for j in (1,2,4,5))
 assert all(dot(w,[V[i][k] for i in I])==0 for k in range(5))
 neg.append({"prohibited_triple":[a,b,c1],"circuit_labels":I,"circuit_weights":list(map(str,w))})
print(json.dumps({"positive_cases":pos,"negative_all_fat_case":{"actual_points":[list(map(str,q)) for q in Q0],"rows":rows,"GP_tests":c,"mod_zero_counts":z,"eight_prohibited_triples":neg},"delta":str(delta)},sort_keys=True))
