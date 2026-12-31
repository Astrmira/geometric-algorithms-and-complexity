
from fractions import Fraction as F
from itertools import combinations as C
from random import Random
from math import lcm
from collections import Counter
import json,hashlib
CASES=[(8,'support','pair'),(8,'mixed','triple'),(12,'support','triple'),(12,'mixed','pair'),(16,'support','pair'),(16,'mixed','triple')]
def mask(J):return sum(1<<i for i in J)
def sgn(x):return (x>0)-(x<0)
def det(M):
 M=[list(r)for r in M];n=len(M);s=1;d=1
 for i in range(n-1):
  j=next((j for j in range(i,n)if M[j][i]),None)
  if j is None:return 0
  if i!=j:M[i],M[j]=M[j],M[i];s=-s
  a=M[i][i]
  for j in range(i+1,n):
   for k in range(i+1,n):
    z=M[j][k]*a-M[j][i]*M[i][k];assert z%d==0;M[j][k]=z//d
  d=a
 return s*M[-1][-1]
def signs(P):
 n=len(P);H=[sum(x*x for x in p)for p in P]
 d4={J:det([(1,*P[i])for i in J])for J in C(range(n),4)}
 d5={J:sum((-1)**k*d4[J[:k]+J[k+1:]]*H[i]for k,i in enumerate(J))for J in C(range(n),5)}
 return d4,d5
def generate(n,mode,side):
 R=Random(20261231+100*n+10*(mode=='mixed')+(side=='triple'));J0=tuple(range(5))
 for attempt in range(100):
  A=[]
  while len(A)<5:
   u,v=F(R.randint(-8,8),3),F(R.randint(-8,8),3);d=1+u*u+v*v
   p=(2*u/d,2*v/d,(u*u+v*v-1)/d)
   if p not in A:A.append(p)
  P=A[:]
  for i in range(5,n):
   while True:
    p=tuple(F(R.randint(-29,29),10)for _ in range(3));w=sum(x*x for x in p)
    cond=(w>F(6,5))if(mode=='support'or i%2==0)else (w<F(4,5))
    if cond and p not in P:P.append(p);break
  D=lcm(*(x.denominator for p in P for x in p));P=[tuple(int(D*x)for x in p)for p in P]
  d4,d5=signs(P)
  if all(d4.values())and {J for J,x in d5.items()if not x}=={J0}:return P,D,attempt+1,d4,d5
 raise AssertionError("wall generation")
def expand(P,j,t):
 return [tuple(x*(1+t)for x in p)if i==j else p for i,p in enumerate(P)]
def events(n,mode,side):
 J0=tuple(range(5));P,D,attempt,d40,d50=generate(n,mode,side)
 lam=[(-1)**k*d40[J0[:k]+J0[k+1:]]for k in range(5)];assert all(lam)
 E=tuple(i for i,x in enumerate(lam)if x>0);T=tuple(i for i,x in enumerate(lam)if x<0)
 if len(E)==3:E,T=T,E
 assert len(E)==2 and len(T)==3
 j=(E if side=='pair'else T)[0]
 p1=expand(P,j,1);pm=expand(P,j,-1);d41,d51=signs(p1);d4m,d5m=signs(pm)
 def poly(d0,d1,dm):return {J:(F(d0[J]),F(d1[J]-dm[J],2),F(d1[J]+dm[J]-2*d0[J],2))for J in d0}
 f4=poly(d40,d41,d4m);f5=poly(d50,d51,d5m)
 assert all(not c for a,b,c in f4.values())
 assert f5[J0][0]==0 and f5[J0][1]
 eps=F(1,10)
 while any(abs(b)*eps+abs(c)*eps*eps>=abs(a)/2 for J,(a,b,c)in list(f4.items())+list(f5.items())if a)or abs(f5[J0][2])*eps>=abs(f5[J0][1])/2:eps/=10
 def actual(t):
  q=t.denominator;p=t.numerator;return [tuple(x*(q+p if i==j else q)for x in v)for i,v in enumerate(P)]
 stocks=[actual(-eps),actual(eps)];banks=[signs(V)for V in stocks]
 for s,(a,b)in zip((-eps,eps),banks):
  for J,(x,y,z)in f4.items():assert sgn(a[J])==sgn(x+y*s+z*s*s)!=0
  for J,(x,y,z)in f5.items():assert sgn(b[J])==sgn(x+y*s+z*s*s)!=0
 assert all(sgn(banks[0][0][J])==sgn(banks[1][0][J])for J in d40)
 assert {J for J in d50 if sgn(banks[0][1][J])!=sgn(banks[1][1][J])}=={J0}
 Affected={tuple(x for x in J0 if x not in e):e for e in C(J0,2)if lam[e[0]]*lam[e[1]]>0}
 assert set(Affected)=={T}|{tuple(sorted(E+(t,)))for t in T}
 def tensor(d5):
  def qsign(A,i,j):
   J=A+(i,j);k=sum(J[x]>J[y]for x in range(5)for y in range(x+1,5))
   return sgn(d5[tuple(sorted(J))])*(-1 if k%2 else 1)
  weights={};rows={};R2=set();R3=set()
  for J in C(range(n),6):
   c=[(-1)**k*d5[J[:k]+J[k+1:]]for k in range(6)];a=mask(i for i,x in zip(J,c)if x>0);b=mask(J)^a
   if a.bit_count()==3:R3.add((min(a,b),max(a,b)))
   else:
    if a.bit_count()==4:a,b=b,a
    assert a.bit_count()==2;R2.add((a,b))
  degree=[0]*n;pd=[0]*n
  for e,q in R2:
   for i in range(n):
    if e>>i&1:pd[i]+=1
  for A in C(range(n),3):
   O=[i for i in range(n)if i not in A];S={}
   for B in C(O,3):
    i,j,k=B;v=int(qsign(A,i,j)==qsign(A,j,k)==qsign(A,k,i));S[B]=v
    a,b=mask(A),mask(B)
    direct=int((min(a,b),max(a,b))in R3)+sum((a^(1<<x),b|1<<x)in R2 for x in A)
    assert direct==v
   rows[A]=S;weights[A]=sum(S.values())
   for i in A:degree[i]+=weights[A]
  from math import comb
  assert all(degree[i]==comb(n-1,5)+3*pd[i]for i in range(n))
  return rows,weights,R2,R3,degree,pd
 before=tensor(banks[0][1]);after=tensor(banks[1][1])
 rr0,w0,r20,r30,deg0,pd0=before;rr1,w1,r21,r31,deg1,pd1=after
 flips=0
 for A,S in rr0.items():
  actual={B for B,v in S.items()if v!=rr1[A][B]}
  want={tuple(sorted(Affected[A]+(x,)))for x in range(5,n)}if A in Affected else set()
  assert actual==want;flips+=len(actual)
 assert flips==4*(n-5)
 for stock0 in (before,after):
  rr,w,r2,r3,deg,pd=stock0
  for x in range(5,n):
   B0=tuple(sorted(E+(x,)));i0=rr[T][B0]
   a0=(min(mask(T),mask(B0)),max(mask(T),mask(B0)))in r3
   assert i0==int(a0)
   assert all(rr[tuple(sorted(E+(t,)))][tuple(sorted(tuple(y for y in T if y!=t)+(x,)))]==1-i0 for t in T)
 dT=w1[T]-w0[T]
 assert all(w1[A]-w0[A]==(-dT if A!=T else dT)for A in Affected)
 assert len(r21)-len(r20)==-dT
 assert all(deg1[i]-deg0[i]==(-3*dT if i in E else 0)for i in range(n))
 assert all(pd1[i]-pd0[i]==(-dT if i in E else 0)for i in range(n))
 sha=lambda rr:hashlib.sha256(json.dumps([[mask(A),[mask(B)for B,v in S.items()if v]]for A,S in rr.items()],separators=(',',':')).encode()).hexdigest()
 H=[sum(x*x for x in p)for p in P];assert all(H[i]==D*D for i in J0)
 if mode=='support':assert all(H[i]>D*D for i in range(5,n))
 else:assert any(H[i]>D*D for i in range(5,n))and any(H[i]<D*D for i in range(5,n))
 return dict(n=n,mode=mode,moving_side=side,P=P,D=D,attempts=attempt,move=j,epsilon=str(eps),wall_pair=E,wall_triple=T,poly_checks=len(f4)+len(f5),changed_rows=[dict(A=A,star=Affected[A],before=w0[A],after=w1[A])for A in Affected],flips=flips,R2_before=len(r20),R2_after=len(r21),total_T_before=sum(w0.values()),total_T_after=sum(w1.values()),vertex_weight_before=deg0,vertex_weight_after=deg1,vertex_R2_before=pd0,vertex_R2_after=pd1,row_checks=len(rr0)*len(next(iter(rr0.values()))),before_SHA=sha(rr0),after_SHA=sha(rr1))
results=[]
for n,mode,side in CASES:
 r=events(n,mode,side);results.append(r);print('WALL',n,mode,side,'eps',r['epsilon'],'pair',r['wall_pair'],'triple',r['wall_triple'],'flips',r['flips'],'R2',r['R2_before'],r['R2_after'],'SHA',r['before_SHA'][:12],r['after_SHA'][:12],flush=True)
print('RAW',json.dumps(results,separators=(',',':')))
