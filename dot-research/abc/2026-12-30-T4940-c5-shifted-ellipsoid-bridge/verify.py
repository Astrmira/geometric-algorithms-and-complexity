from fractions import Fraction as Q
import json
assert __debug__
P=[[Q(1),Q(0),Q(0),Q(0)],[Q(-2),Q(0),Q(0),Q(0)],
   [Q(-1,2),Q(1),Q(1,4),Q(1,4)],[Q(-1,2),Q(1,4),Q(1),Q(-1,4)],
   [Q(-1,2),Q(-1,4),Q(1),Q(1,4)],[Q(-1,2),Q(-1),Q(-1,4),Q(1,4)]]
scores=[([Q(1),Q(20),Q(0),Q(0)],Q(-9,10)),([Q(1),Q(0),Q(20),Q(0)],Q(-11,10)),
        ([Q(-1),Q(20),Q(0),Q(0)],Q(-19,10)),([Q(-1),Q(0),Q(20),Q(0)],Q(-21,10))]
A=[Q(1,2),Q(1),Q(1),Q(1)];b=[Q(1,2),Q(0),Q(0),Q(0)]
def f(v,t):return t*t*sum(a*x*x for a,x in zip(A,v))+t*sum(y*x for y,x in zip(b,v))-1
L=[Q(0)]*len(P);U=[None]*len(P);T=[];n=0;checks=0
for w,c in scores:
 out=[]
 for i,p in enumerate(P):
  a=sum(x*y for x,y in zip(w,p));z=a+c;assert z
  s=1 if z>0 else -1;out.append(i) if s>0 else None
  assert s*(a+c)>0;n+=1
  if s*a>0:L[i]=max(L[i],-c/a)
  elif s*a<0:
   q=-c/a;U[i]=q if U[i] is None else min(U[i],q)
  else:assert s*c>0
 assert len(out)==3 and 5 not in out;T.append(out)
for i,p in enumerate(P):
 assert f(p,Q(1))==0 and L[i]<1 and (U[i] is None or U[i]>1)
 assert f(p,L[i])<0;checks+=1
 if U[i] is not None:assert f(p,U[i])>0;checks+=1
assert (L[0],U[0])==(Q(9,10),Q(11,10))
assert (2*L[1],2*U[1])==(Q(19,10),Q(21,10))
assert U[0]<2*L[1]
# All ray directions are distinct up to positive scaling.
for i in range(len(P)):
 for j in range(i):
  q=next(k for k in range(4) if P[i][k])
  if P[j][q]:
   s=P[j][q]/P[i][q]
   assert s<=0 or any(a*s!=b0 for a,b0 in zip(P[i],P[j]))
# We know the affine map of the shifted ellipsoid to unit sphere explicitly:
# x'=(2*x+1)/3, (y',z',w')=(2*sqrt(2)/3)*(y,z,w).
# Its unit norm identity is checked exactly without irrational arithmetic.
for p in P:
 assert ((2*p[0]+1)/3)**2+Q(8,9)*sum(x*x for x in p[1:])==1
print(json.dumps({'MATCH':True,'labels':len(P),'strictTripleWitnesses':T,'strictSignChecks':n,'endpointChecks':checks,'positiveRayAbsoluteInterval':[str(L[0]),str(U[0])],'negativeRayAbsoluteInterval':[str(2*L[1]),str(2*U[1])],'shiftedQuadraticCenter':['-1/2','0','0','0'],'everyLabelUnitAfterAffineMap':True}))
