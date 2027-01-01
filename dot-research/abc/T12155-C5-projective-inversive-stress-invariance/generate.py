import itertools as it,sys,json
from fractions import Fraction as F
from sympy import Matrix
from sympy.polys.matrices import DomainMatrix
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def ev(p):return (dot(p,p),*p,F(1))
def vals(P,q):return [dot(ev(p),q) for p in P]
def normq(q):
 q=tuple(map(F,q));v=next(x for x in q if x);return tuple(x/v for x in q)
def circs(P):
 d=len(P[0]);C={}
 for I in it.combinations(range(len(P)),d+1):
  N=Matrix([ev(P[i]) for i in I]).nullspace()
  if len(N)!=1:continue
  q=normq(N[0]);Z=tuple(i for i,x in enumerate(vals(P,q)) if x==0)
  if len(Z)>=d+2:C[q]=Z
 return C
def invert(P,a):
 return [tuple(a[j]+w[j]/dot(w,w) for j in range(len(a))) for p in P for w in [sub(p,a)]]
def trans(q,a):
 d=len(a);s=q[0];b=q[1:-1];r=dot(ev(a),q);c=tuple(2*s*x+y for x,y in zip(a,b))
 return (r,*[x-2*r*y for x,y in zip(c,a)],r*dot(a,a)-dot(c,a)+s)
def rows(P,C):
 R=[];G=[];d=len(P[0]);n=len(P)
 for q,Z in C.items():
  E=Matrix([ev(P[i]) for i in Z]);N=E.T.nullspace()
  for l in N:
   l=tuple(map(F,l));r=[F(0)]*(n*d)
   for i,v in zip(Z,l):
    for j in range(d):r[d*i+j]=v*(2*q[0]*P[i][j]+q[1+j])
   R.append(r);G.append((q,Z,l))
 return R,G
def rank(A):return DomainMatrix.from_Matrix(Matrix(A)).rank() if A else 0
def cfields(P):
 d=len(P[0]);n=len(P);C=[]
 for j in range(d):C.append([F(int(k==j)) for p in P for k in range(d)])
 for a,b in it.combinations(range(d),2):C.append([p[b] if j==a else -p[a] if j==b else F(0) for p in P for j in range(d)])
 C.append([a for p in P for a in p])
 for a in range(d):C.append([2*p[a]*p[j]-dot(p,p)*int(a==j) for p in P for j in range(d)])
 return C
def analyze(P,a,C):
 d=len(P[0]);n=len(P);Y=invert(P,a);D={trans(q,a):Z for q,Z in C.items()}
 assert len(D)==len(C) and invert(Y,a)==P
 R,B=rows(P,C);S,_=rows(Y,D);m=rank(R);assert rank(S)==m
 w=[1/dot(sub(p,a),sub(p,a)) for p in P]
 for q,Z in C.items():
  qt=trans(q,a);assert all(x==w[i]*y for i,(x,y) in enumerate(zip(vals(Y,qt),vals(P,q))))
  assert tuple(i for i,x in enumerate(vals(Y,qt)) if x==0)==Z
 for q,Z,l in B:
  qt=trans(q,a)
  l1=[v/w[i] for i,v in zip(Z,l)]
  assert all(sum(v*ev(Y[i])[j] for i,v in zip(Z,l1))==0 for j in range(d+2))
  for i,v,vt in zip(Z,l,l1):
   p=P[i];y=Y[i];z=sub(p,a);ss=dot(z,z);g=[2*qt[0]*y[j]+qt[j+1] for j in range(d)]
   for j in range(d):
    vv=sum(g[k]*(F(int(k==j),1)/ss-2*z[k]*z[j]/(ss*ss)) for k in range(d))
    assert vt*vv==v*(2*q[0]*p[j]+q[j+1])
 F0=cfields(P);F1=cfields(Y);g=(d+1)*(d+2)//2
 assert rank(F0)==g and rank(F1)==g
 assert all(dot(r,u)==0 for r in R for u in F0) and all(dot(r,u)==0 for r in S for u in F1)
 assert len(R)-m>=max(0,len(R)-d*n+g)
 return {"d":d,"P":[list(map(str,p)) for p in P],"a":list(map(str,a)),"incidences":[{"q":list(map(str,q)),"Z":Z} for q,Z in C.items()],"counts":{"n":n,"incidences":len(C),"quotient":len(R),"rank":m,"stress":len(R)-m,"sphere_to_plane":sum(bool(q[0]) and not trans(q,a)[0] for q in C),"plane_to_sphere":sum(not q[0] and bool(trans(q,a)[0]) for q in C),"conformal_rank":g,"gauge_checks":sum(len(Z)*(d+2) for q,Z in C.items()),"derivative_covariance":sum(len(Z)*d for q,Z,l in B)}}
def stock(k):
 if k==0:
  C=[(F(1),F(0))]
  for i in range(1,6):
   x,y=C[-1];C.append((x*F(3,5)-y*F(4,5),x*F(4,5)+y*F(3,5)))
  P=[(r*x,r*y) for r in (1,2) for x,y in C];a=(F(-1),F(0));return P,a,circs(P)
 d=k+2;P=[tuple(F(s*r if j==i else 0) for j in range(d)) for r in (1,2) for i in range(d) for s in (-1,1)]
 a=(F(3,5),F(4,5))+tuple(F(0) for _ in range(d-2))
 if d==3:return P,a,circs(P)
 Q=[(F(1),*(F(0) for _ in range(d)),F(-r*r)) for r in (1,2)]
 Q.extend((F(0),*(F(int(j==i)) for j in range(d)),F(0)) for i in range(d))
 Q.extend((F(0),*(F(int(j==i)-int(j==k)) for j in range(d)),F(0)) for i,k in it.combinations(range(d),2))
 C={q:tuple(i for i,x in enumerate(vals(P,q)) if x==0) for q in Q}
 return P,a,C
if __name__=="__main__":print(json.dumps(analyze(*stock(int(sys.argv[1]))),sort_keys=True,separators=(",",":")))
