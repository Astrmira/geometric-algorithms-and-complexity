import json,random,itertools,bisect
from fractions import Fraction as F
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def n2(a):return dot(a,a)
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def mul(t,a):return tuple(t*x for x in a)
def stereo(t):
 r=n2(t);return ((1-r)/(1+r),)+tuple(2*x/(1+r) for x in t)
def geo(R):
 A=[F(0)]
 while A[-1]<R:A.append(min(R,2*A[-1]+1))
 return A
def run():
 rng=random.Random(60133);S={'banks':0,'projection_checks':0,'comparability':0,'lower_scores':0,'shell_factors':0,'outcomes':0,'reads':0,'residuals':0,'query_directions':0}
 for b in [2,3,4,5]:
  for axis_type in [0,1]:
   axes=[F(1)+F((j+axis_type)%3,2) for j in range(b)]
   V=[]
   for j in range(b):
    for s in [-1,1]:V.append(tuple(F(s) if k==j else F(0) for k in range(b)))
   V+=[stereo(tuple(F(rng.randrange(-4,5),rng.randrange(1,5)) for k in range(b-1))) for j in range(20)]
   V=list(dict.fromkeys(V));assert all(n2(v)==1 for v in V)
   X=[tuple(a*z for a,z in zip(axes,v)) for v in V]
   G=[tuple(x/(a*a) for a,x in zip(axes,z)) for z in X]
   assert all(F(1,4)<=n2(g)<=1 for g in G)
   for B in [F(1,2048),F(1,8192)]:
    R=F(16);A=geo(R);P=[]
    for i in range(60):
     k=rng.randrange(len(X));mu=B*R*F(rng.randrange(0,128),128) if i%3 else F(rng.randrange(0,101),1000)
     x,g=X[k],G[k];e=sub(x,mul(mu,g));assert 0<=mu<=F(1,10)
     assert sum((z/a)**2 for z,a in zip(e,axes))<=1
     # Exact ray projection identity, includes genuine distinct points.
     for y in X:
      if y==x:continue
      v=sub(y,x);lhs=n2(sub(y,e))-n2(sub(x,e))
      rhs=n2(v)-mu*sum((z/a)**2 for z,a in zip(v,axes))
      assert lhs==rhs and rhs>0;S['projection_checks']+=1
     P.append((mu,x,e))
    C={};J=[]
    for mu,x,e in P:
     aa=mu/B
     if aa>=R:J.append(None);continue
     j=bisect.bisect_right(A,aa)-1;eta2=B*(A[j]+1);Vj=C.setdefault(j,[])
     k=next((k for k,u in enumerate(Vj) if n2(sub(u,x))<=eta2),None)
     if k is None:k=len(Vj);Vj.append(x)
     assert n2(sub(Vj[k],x))<=eta2;J.append((j,k))
    rad=[F(rng.randrange(64),32) for p in P];ids=list(range(len(P)));rng.shuffle(ids)
    S['banks']+=1;S['residuals']+=len(P)
    for i0 in range(min(9,len(X))):
     for lam in [F(1),F(2)]:
      x0,g0=X[i0],G[i0];query=add(x0,mul(lam,g0));m=n2(sub(query,x0))
      L=[];Z=[];S['query_directions']+=1
      for i,((mu,x,e),code) in enumerate(zip(P,J)):
       true=n2(sub(query,e))-m;dist=n2(sub(x,x0))
       assert (mu+dist)/5<=true<=5*(mu+dist)
       S['comparability']+=1
       if code is None:low=B*R/5
       else:
        j,k=code;a=A[j];u=C[j][k];eta2=B*(a+1)
        low=(B*a+max(F(0),n2(sub(u,x0))/2-eta2))/5
        assert true<=200*low+200*B;S['shell_factors']+=1
       assert low<=true;S['lower_scores']+=1
       L.append((rad[i]+low,ids[i]));Z.append((rad[i]+true,ids[i]))
      order=sorted(range(len(P)),key=lambda j:L[j]);full=sorted(Z)
      for k in [1,3,10,30]:
       seen=[]
       for j in order:
        if len(seen)>=k and L[j]>seen[k-1]:break
        bisect.insort(seen,Z[j])
       assert seen[:k]==full[:k]
       assert len(seen)==sum(l<=full[k-1] for l in L)
       S['outcomes']+=1;S['reads']+=len(seen)
 return S
print(json.dumps(run(),sort_keys=True))
