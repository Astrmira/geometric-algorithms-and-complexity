import itertools,math,json,os
from fractions import Fraction as F
assert __debug__
D=os.path.dirname(os.path.abspath(__file__))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def mask(J):return sum(1<<i for i in J)
def det(A):
 n=len(A);s=0
 for p in itertools.permutations(range(n)):
  x=(-1)**sum(p[i]>p[j]for i in range(n)for j in range(i+1,n))
  for i,j in enumerate(p):x*=A[i][j]
  s+=x
 return s
def cof(A):return [(-1)**k*det([[x[j]for j in range(5)if j!=k]for x in A])for k in range(5)]
def cpx(t):
 if t is None:return [-F(1),F(0)]
 t=F(t);return [(1-t*t)/(1+t*t),2*t/(1+t*t)]
def sphere(v):
 x,y=v
 return [F(3,5)*x,F(3,5)*y,F(4,5)*(x*x*x-3*x*y*y),F(4,5)*(3*x*x*y-y*y*y)]
def integer_row(v):
 x=v+[F(1)];d=math.lcm(*(y.denominator for y in x));return [int(y*d)for y in x]
def caps(P,with_pole):
 R=[integer_row(v)for v in P]+([[0,0,0,1,1]]if with_pole else [])
 n=len(R);N=(1<<n)-1;G={};count=0
 assert any(det([R[i]for i in K])for K in itertools.combinations(range(n),5))
 for J in itertools.combinations(range(n),4):
  a=cof([R[i]for i in J])
  if not any(a):continue
  count+=1;h=[dot(a,r)for r in R]
  I=mask(i for i,x in enumerate(h)if x>0);K=mask(i for i,x in enumerate(h)if x<0)
  for A,B in ((I,K),(K,I)):
   if A>>16 or A.bit_count()>3:continue
   Z=(N^(A|B))&65535
   for L in itertools.combinations([i for i in range(16)if Z>>i&1],3-A.bit_count()):
    t=A|mask(L);G[t]=G.get(t,0)|A|B
 return set(t for t,z in G.items()if z==N),count
def verify(z):
 C=[cpx(u)for u in z['u']];P=[sphere(v)for v in C]
 assert len(set(map(tuple,P)))==16 and all(dot(v,v)==1 for v in P)
 T,a=caps(P,False);U,b=caps(P,True);assert U<=T
 out=dict(kind=z['kind'],unsigned=len(T),ordinary=len(U),supportsUnsigned=a,supportsOrdinary=b)
 if z['kind']=='nearuniform':
  dots=[dot(v,w)for v,w in zip(C,C[1:]+C[:1])]
  assert all(v[0]*w[1]-v[1]*w[0]>0 for v,w in zip(C,C[1:]+C[:1]))
  assert all(x>=F(9237,10000)for x in dots)
  assert all(mask(J)not in T for J in itertools.combinations(z['safe'],3))
  # Check every rotating alternating five guaranteed by the theorem.
  for i in range(16):
   J=[(i+2*j)%16 for j in range(5)]
   assert all(mask(L)not in T for L in itertools.combinations(J,3))
  out['certifiedRotatingFive']=16
 elif z['kind']=='cluster':
  # First 7 angular points all x>0, adjacent gaps in that arc; all extra points outside the interval.
  assert all(v[0]>0 for v in C[:7])
  assert all(F(z['u'][i])<F(z['u'][i+1])for i in range(6))
  assert all(not F(z['u'][0])<F(u)<F(z['u'][6])for u in z['u'][7:])
  assert mask(z['absent'])not in T
  out['absentSeparated']=z['absent']
 else:
  # True three disconnected arc cap: 2 cos(3 theta)-1>0.
  n=[0,0,F(5,2),0];t=mask(z['present'])
  assert all((dot(n,p)>1)==bool(t>>i&1)and dot(n,p)!=1 for i,p in enumerate(P))
  assert t in U
  # Independent actual ordinary ball powers with common north pole.
  c=n[:3];r2=dot(n,n)-1;assert r2>0
  for i,p in enumerate(P):
   Y=[x/(1-p[3])for x in p[:3]];d=sum((x-y)**2 for x,y in zip(Y,c))-r2
   assert d<0 if t>>i&1 else d>0
  out['presentSeparated']=z['present'];out['strictOrdinaryPowers']=16
 out['safe5Unsigned']=sum(not any(mask(J)&t==t for t in T)for J in itertools.combinations(range(16),5));out['safe5Ordinary']=sum(not any(mask(J)&t==t for t in U)for J in itertools.combinations(range(16),5))
 return out
if __name__=='__main__':
 Z=json.load(open(os.path.join(D,'input.json')));R=[]
 for z in Z:
  q=verify(z);R.append(q);print(json.dumps(q),flush=True)
 print(json.dumps(dict(MATCH=True,stocks=len(R),fullSupportChecks=sum(q['supportsOrdinary']+q['supportsUnsigned']for q in R),strictOrdinaryPowerChecks=sum(q.get('strictOrdinaryPowers',0)for q in R))))
