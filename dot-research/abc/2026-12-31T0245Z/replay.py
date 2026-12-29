#!/usr/bin/env python3
from fractions import Fraction as F
import itertools,json
v=F(2293,1000);e=v/(v-2)-(v+F(1,2))**2
assert e>0
K=F(1,4)+e;b1=2*K+(K-2)/3
assert b1<0
gram=[]
for k in (300,200):
 M=[[k*K-1,F(-k,2)],[F(-k,2),F(k)]];det=M[0][0]*M[1][1]-M[0][1]**2
 assert M[0][0]>0 and det>0
 gram.append(dict(M=[list(map(str,r)) for r in M],det=str(det)))
def tr(p):
 p=p[:]
 while p and not p[-1]:p.pop()
 return p
def sub(a,b):return tr([x-y for x,y in itertools.zip_longest(a,b,fillvalue=F(0))])
def mul(a,b):
 c=[F(0)]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):c[i+j]+=x*y
 return tr(c)
def ev(p,x):return sum(a*x**i for i,a in enumerate(p))
def diff(p):return tr([i*a for i,a in enumerate(p)if i])
def divmodp(p,q):
 p=tr(p);d=[F(0)]*max(0,len(p)-len(q)+1)
 while len(p)>=len(q):
  k=len(p)-len(q);z=p[-1]/q[-1];d[k]=z
  for j,a in enumerate(q):p[k+j]-=z*a
  p=tr(p)
 return tr(d),p
def compose(p,a):
 q=[]
 for x in p[::-1]:q=sub(mul(q,a)if q else [],[-x])
 return q
def sgn(x):return (x>0)-(x<0)
def count(p,a,b):
 if len(p)<=1:return 0
 s=[p,diff(p)]
 while s[-1]:
  r=divmodp(s[-2],s[-1])[1]
  if not r:break
  s.append([-x for x in r])
 def var(t):
  ss=[sgn(p[-1])if t is None else sgn(ev(p,t))for p in s];ss=[x for x in ss if x]
  return sum(x!=y for x,y in zip(ss,ss[1:]))
 return var(a)-var(b)
bank=[[-2*K,2-K,F(-1),F(-1)],[F(0),F(-1)],[F(0)],[F(-1),F(1)]]
times=[None,-v,F(0),F(1),None];checks=0;ties=0
for i in range(4):
 l,r=times[i:i+2]
 for j in range(4):
  if i==j:continue
  p=sub(bank[i],bank[j]);fac=[]
  for t,s,k in [(l,1,i-1),(r,-1,i+1)]:
   if t is None:continue
   assert (ev(p,t)==0)==(j==k)
   if j==k:fac.append([F(-s)*t,F(s)]);ties+=1
  for f in fac:p,rem=divmodp(p,f);assert not rem
  if l is None:
   p=compose(p,[r,F(-1)]);assert ev(p,F(0))>0 and count(p,F(0),None)==0
  elif r is None:
   p=compose(p,[l,F(1)]);assert ev(p,F(0))>0 and count(p,F(0),None)==0
  else:assert ev(p,l)>0 and ev(p,r)>0 and count(p,l,r)==0
  checks+=1
# Verify the explicit Gram coefficient identity.
def quad(M):return [M[0][0],2*M[0][1],M[1][1]]
M=[[300*K-1,F(-150)],[F(-150),F(300)]]
N=[[200*K-1,F(-100)],[F(-100),F(200)]]
lhs=sub(mul([F(0),F(1)],quad(M)),[-x for x in mul([F(1),F(-1)],quad(N))])
q=[2*K,K-2,F(1),F(1)];rhs=[100*x for x in q];rhs[0]-=1
assert lhs==rhs
# Source negative Farkas identity and independent exact ranks.
word="ABACDADBEBCED";labels="ABCDE"
def row(a,b,t):return [F(((x==a)-(x==b))*t**k)for x in labels[1:]for k in range(4)]
L=[row(word[t-1],word[t],t)for t in range(1,13)]
gaps=[("B","C",7),("B","E",10),("C","A",4),("C","D",11),("D","C",6)]
G=[row(*g)for g in gaps];w=[210,648,950,174,287];z=[88,135,-340,300,780,217,-42,-108,-432,445,432,108]
assert all(sum(a*v[k]for a,v in zip(w,G))==sum(a*v[k]for a,v in zip(z,L))for k in range(16))
for a,b,t in gaps:assert a in word[t-1:t+1]and b not in word[t-1:t+1]
def rank(A):
 A=[r[:]for r in A];z=0
 for c in range(len(A[0])):
  i=next((i for i in range(z,len(A))if A[i][c]),None)
  if i is None:continue
  A[z],A[i]=A[i],A[z];q=A[z][c];A[z]=[x/q for x in A[z]]
  for i in range(z+1,len(A)):
   q=A[i][c];A[i]=[x-q*y for x,y in zip(A[i],A[z])]
  z+=1
  if z==len(A):break
 return z
assert rank(L)==12 and rank(L+G)==16
print(json.dumps(dict(positive=dict(v=str(v),epsilon=str(e),negative_bernstein=str(b1),gram=gram,interval_comparisons=checks,endpoint_factors=ties),negative=dict(switch_rank=rank(L),augmented_rank=rank(L+G),identity_coordinates=16)),indent=2))
