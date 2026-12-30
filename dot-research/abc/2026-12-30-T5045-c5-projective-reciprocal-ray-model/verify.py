from fractions import Fraction as Q
import json,itertools
assert __debug__
P=[[Q(1),Q(0),Q(0),Q(0)],[Q(-2),Q(0),Q(0),Q(0)],
   [Q(-1,2),Q(1),Q(1,4),Q(1,4)],[Q(-1,2),Q(1,4),Q(1),Q(-1,4)],
   [Q(-1,2),Q(-1,4),Q(1),Q(1,4)],[Q(-1,2),Q(-1),Q(-1,4),Q(1,4)]]
scores=[([Q(1),Q(20),Q(0),Q(0)],Q(-9,10)),([Q(1),Q(0),Q(20),Q(0)],Q(-11,10)),
        ([Q(-1),Q(20),Q(0),Q(0)],Q(-19,10)),([Q(-1),Q(0),Q(20),Q(0)],Q(-21,10))]
A=[Q(1,2),Q(1),Q(1),Q(1)];b=[Q(1,2),Q(0),Q(0),Q(0)]
B=[[A[i]*(i==j)+b[i]*b[j]/4 for j in range(4)] for i in range(4)]
assert B[0][0]==Q(9,16) and all(B[i][j]==0 for i in range(4) for j in range(4) if i!=j)
W=[];D=[]
for x in P:
 assert sum(a*z*z for a,z in zip(A,x))+sum(a*z for a,z in zip(b,x))==1
 d=1-sum(a*z for a,z in zip(b,x))/2;assert d>0;D.append(d)
 y=[z/d for z in x];W.append(y)
 assert sum(B[i][j]*y[i]*y[j] for i in range(4) for j in range(4))==1
 u=1+sum(a*z for a,z in zip(b,y))/2;assert u>0 and [z/u for z in y]==x
T=[];checks=0
for a,c in scores:
 out=[]
 z=[x+c*y/2 for x,y in zip(a,b)]
 for i,(x,y,d) in enumerate(zip(P,W,D)):
  p=sum(a0*x0 for a0,x0 in zip(a,x))+c
  q=sum(a0*x0 for a0,x0 in zip(z,y))+c
  assert p!=0 and q==p/d and (p>0)==(q>0)
  if p>0:out.append(i)
  checks+=1
 assert len(out)==3 and 5 not in out;T.append(out)
# Both opposite ray labels now have equal absolute radius, despite the old fixed-witness interval conflict.
assert W[0][0]==-W[1][0]==Q(4,3)
# Independent reciprocal-radius affine score identity: rays are original raw points, t_old=1, t_new=1/d.
for i,v in enumerate(P):
 s=D[i];assert s*s==sum(B[j][k]*v[j]*v[k] for j in range(4) for k in range(4))
 for a,c in scores:
  h=[x+c*y/2 for x,y in zip(a,b)]
  assert sum(x*y for x,y in zip(a,v))+c==sum(x*y for x,y in zip(h,v))+c*s
print(json.dumps({'MATCH':True,'labels':len(P),'allScoreChecks':checks,'reciprocalIdentityChecks':24,'strictCapMasks':T,'centeredMetricDiagonal':[str(B[i][i]) for i in range(4)],'oppositeCenteredAbsoluteRadius':str(W[0][0]),'minimumProjectiveDenominator':str(min(D))}))
