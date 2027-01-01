
import numpy as np, math,itertools as it, random,json
from fractions import Fraction as F
import sympy as sy

def det(A):
 A=[list(a) for a in A];n=len(A);sg=1;D=1
 if not n:return 1
 for i in range(n-1):
  j=next((j for j in range(i,n) if A[j][i]),None)
  if j is None:return 0
  if i!=j:A[i],A[j]=A[j],A[i];sg=-1*sg
  a=A[i][i]
  for j in range(i+1,n):
   for k in range(i+1,n):
    v=A[j][k]*a-A[j][i]*A[i][k];assert v%D==0;A[j][k]=v//D
   A[j][i]=0
  D=a
 return sg*A[-1][-1]
def homrow(p):
 D=math.lcm(*(x.denominator for x in p));return [D]+[int(x*D) for x in p]
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def feat(p):return tuple(x*x for x in p)+tuple(p[i]*p[j] for i,j in it.combinations(range(len(p)),2))
def lambda_stress(P):
 a=[homrow(p) for p in P];n=len(P)
 l=[(-1)**i*det(a[:i]+a[i+1:])*a[i][0] for i in range(n)]
 g=math.gcd(*l);assert g;l=[x//g for x in l]
 if l[0]<0:l=[-x for x in l]
 assert l[0]>0 and l[1]>0 and all(x<0 for x in l[2:]);assert sum(l)==0
 assert all(sum(l[i]*P[i][j] for i in range(n))==0 for j in range(n-2))
 q=[sum(l[i]*feat(P[i])[k] for i in range(n)) for k in range(len(feat(P[0])))]
 den=math.lcm(*(x.denominator for x in q));v=[int(x*den) for x in q];gg=math.gcd(*v);v=tuple(x//gg for x in v)
 assert sum(v[:n-2])==0
 return l,v
def rational_unit(b,seed,den=100000):
 rng=random.Random(seed);d=len(b);s=1 if b[-1]<.5 else -1
 p=np.array(b,float);p[-1]*=s
 t=[F(round(x*den)+rng.randint(-3,3),den) for x in p[:-1]/(1-p[-1])]
 a=dot(t,t);q=tuple(2*x/(1+a) for x in t)+(s*(a-1)/(1+a),)
 assert dot(q,q)==1
 return q
def initial_gadgets(d,seed):
 W=[np.eye(d)[i] for i in range(d)]+[np.eye(d)[i]+np.eye(d)[j] for i,j in it.combinations(range(d),2)]
 S=sum(np.outer(v,v) for v in W);e,V=np.linalg.eigh(S);Z=(V@np.diag(e**(-.5))@V.T);U=[Z@w/np.linalg.norm(Z@w) for w in W]
 # centered regular simplex in R^(d-1) from the hyperplane perp to all-ones.
 _,_,vh=np.linalg.svd(np.ones((1,d)));R=vh[1:].T*math.sqrt(d/(d-1))
 out=[]
 for i,u in enumerate(U):
  _,_,vh=np.linalg.svd(u.reshape(1,d));J=vh[1:].T
  pts=[u,-u]+[J@x for x in R]
  out.append(tuple(rational_unit(p,seed+i*100+j) for j,p in enumerate(pts)))
 return out
def dependence(stress,d):
 D=len(stress);rows=[list(m[:d-1])+list(m[d:]) for m in stress];assert len(rows[0])==D-1
 l=[(-1)**i*det(rows[:i]+rows[i+1:]) for i in range(D)];assert all(l)
 if l[0]<0:l=[-x for x in l]
 assert all(x>0 for x in l)
 g=math.gcd(*l);l=[x//g for x in l]
 assert all(sum(l[i]*stress[i][j] for i in range(D))==0 for j in range(D))
 return l
def syfrac(x):
 return F(int(x.p),int(x.q))
def metric_samples(stress,d):
 D=len(stress);out=[]
 for omit in range(D):
  rows=[list(m) for i,m in enumerate(stress) if i!=omit]+[[1]*d+[0]*(D-d)]
  rhs=[max(map(abs,m)) for i,m in enumerate(stress) if i!=omit]+[0]
  v=sy.Matrix(rows).inv()*sy.Matrix(rhs);r=tuple(syfrac(x) for x in v)
  R=[[r[i] if i==j else r[d+list(it.combinations(range(d),2)).index(tuple(sorted((i,j))))]/2 for j in range(d)] for i in range(d)]
  mx=max(F(1),max(sum(abs(x) for x in row) for row in R));eta=1/(2*mx)
  Q=[[F(i==j)+eta*R[i][j] for j in range(d)] for i in range(d)]
  # rational actual transformation A close to the Cholesky factor, all desired signs retained
  A0=np.linalg.cholesky(np.array(Q,dtype=float)).T
  for Dn in (100000,10000000,1000000000):
   A=[[F(round(x*Dn),Dn) for x in row] for row in A0]
   QQ=[[sum(A[k][i]*A[k][j] for k in range(d)) for j in range(d)] for i in range(d)]
   q=tuple(QQ[i][i] for i in range(d))+tuple(2*QQ[i][j] for i,j in it.combinations(range(d),2))
   if all(dot(m,q)>0 for i,m in enumerate(stress) if i!=omit) and det([[int(x*Dn) for x in row] for row in A])!=0:
    assert dot(stress[omit],q)<0
    assert all(QQ[i][i]-sum(abs(QQ[i][j]) for j in range(d) if i!=j)>F(1,4) for i in range(d))
    out.append((q,QQ,A));break
  else:raise AssertionError(omit)
 return out
def witness(P,l,q,Q):
 h=[dot(feat(p),q) for p in P];K=dot(l,h);assert K>0
 delta=K/sum(map(abs,l));y=[x+(delta if la<0 else -delta) for x,la in zip(h,l)]
 n=len(P);d=n-2
 z=sy.Matrix([list(p)+[1] for p in P[:-1]]).inv()*sy.Matrix(y[:-1]);u=tuple(syfrac(x) for x in z[:-1]);v=syfrac(z[-1]);assert all(dot(u,p)+v-h[i]==(delta if l[i]<0 else -delta) for i,p in enumerate(P))
 c=tuple(syfrac(x)/2 for x in sy.Matrix(Q).inv()*sy.Matrix(u));R=v+dot(u,c)/2
 assert R>0
 return c,R,delta
def check(d):
 G=initial_gadgets(d,13605+d);D=len(G);LS=[lambda_stress(p) for p in G];l=[a for a,b in LS];M=[b for a,b in LS];dep=dependence(M,d);met=metric_samples(M,d)
 witness_local={(j,i):witness(G[i],l[i],met[j][0],met[j][1]) for j in range(D) for i in range(D) if i!=j}
 # bound ellipsoid support in Euclidean coordinates using Q>=I/4.
 K0=max(math.ceil(sum(abs(x) for x in c)+4*R+5) for c,R,_ in witness_local.values())+1
 rng=random.Random(9021+d);checks=0
 for trial in range(100):
  tr=[tuple(K0*((i+1)*3 if j==0 else rng.randint(-20,20)) + rng.randint(-5,5) for j in range(d)) for i in range(D)]
  P=[tuple(a+b for a,b in zip(p,t)) for g,t in zip(G,tr) for p in g]
  rows=[homrow(p) for p in P];total=0
  for J in it.combinations(range(len(P)),d+1):
   total+=1
   if not det([rows[i] for i in J]):break
  else:checks=total;break
 else:raise AssertionError("generic")
 balls=[];mins=None
 for (j,i),(c,R,delta) in witness_local.items():
  Q=met[j][0];A=met[j][2];c=tuple(x+y for x,y in zip(c,tr[i]));cA=tuple(dot(a,c) for a in A);T=set(range(i*(d+2)+2,(i+1)*(d+2)))
  for k,p in enumerate(P):
   z=tuple(dot(a,p) for a in A);powr=R-sum((x-y)**2 for x,y in zip(z,cA))
   assert (powr>0)==(k in T) and powr!=0
   slack=powr if k in T else -powr;mins=slack if mins is None else min(mins,slack)
  balls.append({"omitted":j,"target":i,"center_actual":list(map(str,cA)),"radius2":str(R),"local_margin":str(delta)})
 return {"d":d,"D":D,"P":[list(map(str,p)) for p in P],"local_gadget":[[list(map(str,p)) for p in g] for g in G],"translations":tr,"lambda":[list(map(str,x)) for x in l],"stress":[list(map(str,x)) for x in M],"positive_dependence":list(map(str,dep)),"metrics":[list(map(str,x[0])) for x in met],"actual_affine_A":[[list(map(str,row)) for row in x[2]] for x in met],"balls":balls,"affine_GP_checks":checks,"physical_power_checks":len(balls)*len(P),"min_power_slack":str(mins)}
if __name__=="__main__":
 print(json.dumps({"banks":[check(d) for d in (2,3)]},sort_keys=True))
