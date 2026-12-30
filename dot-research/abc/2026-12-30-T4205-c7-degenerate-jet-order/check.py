import sympy as s, itertools, functools, json
from fractions import Fraction as F
from collections import defaultdict
x=s.symbols('x')
Z=(F(0),F(0));O=(F(1),F(0))
def Q(a):return (F(a),F(0))
def add(a,b):return (a[0]+b[0],a[1]+b[1])
def neg(a):return (-a[0],-a[1])
def sub(a,b):return add(a,neg(b))
def mul(a,b):return (a[0]*b[0]+3*a[1]*b[1],a[0]*b[1]+a[1]*b[0])
def div(a,b):
 den=b[0]*b[0]-3*b[1]*b[1];assert den
 return ( (a[0]*b[0]-3*a[1]*b[1])/den, (a[1]*b[0]-a[0]*b[1])/den )
def sg(a):
 u,v=a
 if not u:return (v>0)-(v<0)
 if not v:return (u>0)-(u<0)
 if (u>0)==(v>0):return 1 if u>0 else -1
 d=u*u-3*v*v;return ((d>0)-(d<0))*(1 if u>0 else -1)
def peval(p,z):
 a=Z
 for c in p[::-1]:a=add(mul(a,z),Q(c))
 return a
def conv(a,b,L):
 c=[Z]*L
 for i,u in enumerate(a):
  for j,v in enumerate(b[:L-i]):c[i+j]=add(c[i+j],mul(u,v))
 return c
P={1:[0,1],2:[F(-1,3),0,1],3:[0,-1,0,1]}
root={1:[Z],2:[(F(0),F(-1,3)),(F(0),F(1,3))],3:[Q(-1),Z,Q(1)]}
M=18
def branch(q,m,z):
 c=[z];dp=[i*P[m][i] for i in range(1,m+1)];den=mul(Q(q[m]),peval(dp,z));assert sg(den)
 for j in range(1,M+1):
  T=c+[Z];powers=[[O]+[Z]*j]
  for d in range(1,4):powers.append(conv(powers[-1],T,j+1))
  a=Z
  for k in range(m,4):
   h=j-(k-m)
   if h<0 or q[k]==0:continue
   for l,co in enumerate(P[k]):
    if co:a=add(a,mul(Q(q[k]*co),powers[l][h]))
  c.append(neg(div(a,den)))
 return c
def cmp(a,b):
 for u,v in zip(a,b):
  z=sg(sub(u,v))
  if z:return z
 return 0
def canonword(w):
 return ''.join(c for i,c in enumerate(w) if i==0 or c!=w[i-1])
stocks=[
 [(0,0,0,0),(0,0,1,0),(0,0,1,1),(0,0,2,-1),(0,0,2,2)],
 [(0,0,0,0),(0,0,1,1),(0,0,2,2),(0,0,3,-2),(0,0,4,1),(0,0,5,2)],
 [(0,0,0,0),(0,1,0,0),(0,1,0,1),(0,2,2,0),(0,2,2,1),(0,1,1,0)]
]
for stock,C in enumerate(stocks):
 n=len(C);items=[];initial={};pairdiff={};mult={}
 for i,j in itertools.combinations(range(n),2):
  q=[C[i][k]-C[j][k] for k in range(4)];m=next(k for k,v in enumerate(q) if v)
  assert m>=1;mult[i,j]=m;pairdiff[i,j]=q;initial[i,j]=(1 if q[m]>0 else -1)*(-1)**m
  for k,z in enumerate(root[m]):items.append((branch(q,m,z),(i,j,k)))
 items.sort(key=functools.cmp_to_key(lambda a,b:cmp(a[0],b[0])))
 groups=[]
 for v,r in items:
  if groups and cmp(v,groups[-1][0][0])==0:groups[-1].append((v,r))
  else:groups.append([(v,r)])
 pred=[sorted(r for v,r in g) for g in groups]
 def winner(sign):
  a=[i for i in range(n) if all((sign[min(i,j),max(i,j)] if i<j else -sign[min(i,j),max(i,j)])>0 for j in range(n) if i!=j)]
  assert len(a)==1,(stock,sign,a)
  return chr(65+a[0])
 sign=initial.copy();w=[winner(sign)]
 for g in pred:
  for i,j,k in g:sign[i,j]*=-1
  w.append(winner(sign))
 word=canonword(w)
 # Test exact rational transformed stock and actual root groups.
 for e in [s.Rational(1,2**12),s.Rational(1,2**20)]:
  R=[s.Poly(q[0]-e*e*q[2]/3+(q[1]-e*e*q[3])*x+q[2]*x*x+q[3]*x**3,x,domain=s.QQ) for q in C]
  lo,hi=-2*e,2*e;rr=[];D={}
  for i,j in itertools.combinations(range(n),2):
   q=R[i]-R[j];D[i,j]=q
   z=[(a,b,m) for (a,b),m in q.intervals(eps=s.Rational(1,10**150)) if lo<a and b<hi]
   assert len(z)==mult[i,j] and all(m==1 for a,b,m in z)
   rr.extend((a,b,(i,j,k)) for k,(a,b,m) in enumerate(z))
  rr.sort();real=[]
  for a,b,r in rr:
   if real and a<=real[-1][1]:
    c,d,v=real[-1];A=max(a,c);B=min(b,d);assert A<=B
    p=s.gcd(D[r[:2]],D[v[0][:2]])
    assert (p.eval(A)==0 if A==B else p.count_roots(A,B)==1),('not same',stock,r,v,A,B,p)
    real[-1]=(A,B,v+[r])
   else:real.append((a,b,[r]))
  assert [sorted(g) for a,b,g in real]==pred,(stock,e,pred,[sorted(g) for a,b,g in real])
  T=[lo]+[(a[1]+b[0])/2 for a,b in zip(real,real[1:])]+[hi];actual=[]
  for t in T:
   v=[q.eval(t) for q in R];j=max(range(n),key=v.__getitem__);assert v[j]>-100 and all(v[j]>u for i,u in enumerate(v) if i!=j)
   actual.append(chr(65+j))
  assert canonword(actual)==word
  print(json.dumps(dict(stock=stock,epsilon=str(e),branches=len(items),distinct_groups=len(groups),shared_groups=sum(len(g)>1 for g in pred),local_word=word,root_cells=len(T))))
