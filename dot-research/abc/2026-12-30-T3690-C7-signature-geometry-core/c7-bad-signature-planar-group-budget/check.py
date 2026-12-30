#!/usr/bin/env python3
import sympy as S,itertools,random,json,hashlib
from fractions import Fraction as F
t=S.symbols('t')
def signatures(A,B,C):
 n=len(A);D={}
 for i,j in itertools.combinations(range(n),2):
  b=F(B[i]-B[j],A[i]-A[j]);c=F(C[i]-C[j],A[i]-A[j])
  D[i,j]=(-b/3,2*b*b/3-2*c)
 bad=set()
 for e,(m,v) in D.items():
  if not v:bad.add(e)
  for f,(a,b) in D.items():
   if f!=e and set(f)&set(e) and (m==a or v==b or v==3*b or 3*v==b):bad.add(e)
 return bad
def stock(n,k):
 A=list(range(1,n+1));B=[0]*k
 for j in range(k,n):
  forbidden=set()
  for a,b in itertools.combinations(range(j),2):
   forbidden.add(B[a]+F(B[b]-B[a],A[b]-A[a])*(A[j]-A[a]))
  v=1
  while v in forbidden:v+=1
  B.append(v)
 expected=set(itertools.combinations(range(k),2))
 # Try random modest rational C values, checking every exact signature.
 rng=random.Random(8900+n*100+k)
 for _ in range(100):
  C=[rng.randint(-10000,10000) for _ in range(n)]
  if signatures(A,B,C)==expected:break
 else:raise AssertionError('signature avoidance')
 assert S.Matrix([[A[i]-A[0],B[i]-B[0],C[i]-C[0]] for i in range(1,n)]).rank()==3
 return A,B,C
def eventlist(P):
 roots=[]
 for i,j in itertools.combinations(range(len(P)),2):
  q=P[i]-P[j]
  if q.is_zero or S.gcd(q,q.diff()).degree()!=0:return None
  for I,m in q.intervals(eps=S.Rational(1,10**15)):
   assert m==1;roots.append((I[0],I[1],i,j))
 roots.sort()
 if not roots or any(a[1]>=b[0] for a,b in zip(roots,roots[1:])):return None
 X=[roots[0][0]-1]+[(a[1]+b[0])/2 for a,b in zip(roots,roots[1:])]+[roots[-1][1]+1]
 W=[]
 for x in X:
  V=sorted((p.eval(x),i) for i,p in enumerate(P))
  assert V[0][0]<V[1][0]
  W.append(V[0][1])
 E=[]
 for j,(a,b) in enumerate(zip(W,W[1:])):
  if a!=b:
   r=roots[j];assert {a,b}=={r[2],r[3]};E.append((a,b,r[0],r[1]))
 return E,len(roots)
def check(n,k):
 A,B,C=stock(n,k);rng=random.Random(4111+n+k)
 for _ in range(10):
  D=[rng.randint(-10000,10000) for _ in range(n)]
  off=list(range(n));rng.shuffle(off)
  stats=[]
  for off0 in [[0]*n,off]:
   P=[S.Poly(A[i]*t**3+B[i]*t*t+C[i]*t+D[i]+off0[i],t,domain=S.QQ) for i in range(n)]
   X=eventlist(P);Y=eventlist(P[:k])
   if X is None or Y is None:break
   eg,gr=X;el,lr=Y
   internal=[(a,b) for a,b,x,y in eg if a<k and b<k]
   # Same root isolation function, but individual intervals can be distinct
   # for local/global sorting. Check ordered pair transitions subsequence.
   L=[(a,b) for a,b,x,y in el];j=0
   for e in L:
    if j<len(internal) and internal[j]==e:j+=1
   assert j==len(internal)
   assert len(el)<=9*k-18
   stats.append([len(eg),len(el),len(internal),gr,lr])
  if len(stats)==2:break
 else:raise AssertionError('generic root controls')
 return dict(N=n,plane_group=k,bad_colors=k*(k-1)//2,old=stats[0],new=stats[1])
if __name__=='__main__':
 H=hashlib.sha256();total=0
 for n,k in [(6,3),(8,4),(10,5),(12,6),(14,7),(16,8),(20,10),(24,12)]:
  d=check(n,k);s=json.dumps(d);print(s);H.update(s.encode());total+=d['old'][2]+d['new'][2]
 print(json.dumps(dict(banks=8,grouped_actual_switches=total,sha256=H.hexdigest())))
