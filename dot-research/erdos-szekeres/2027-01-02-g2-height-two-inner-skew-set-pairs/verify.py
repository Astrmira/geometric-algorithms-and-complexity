#!/usr/bin/env python3
"""Exact replay of single-discordant insertion saturation via four projective slice chains."""
from fractions import Fraction as F
from itertools import combinations
from random import Random
from collections import Counter
import json
rng=Random(230127)
def ori(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def gp(P):return len(set(x for x,y in P))==len(P)and all(ori(*q)for q in combinations(P,3))
def slope(a,b):return(b[1]-a[1])/(b[0]-a[0])
def rank(P):
 E=sorted((slope(P[i],P[j]),i,j)for i,j in combinations(range(len(P)),2));n=len(P)
 def run(E):
  R=[[-1]*n for _ in P]
  for i in range(n):R[i][i]=0
  for w,i,j in E:
   for h in range(i+1):
    if R[h][i]>=0:R[h][j]=max(R[h][j],R[h][i]+1)
  return R
 U=run(E);C=run(reversed(E));return [[a+b for a,b in zip(x,y)]for x,y in zip(U,C)]
def phys(rs):return sorted([(F(r,r+s),F(1,r+s))for r,s in rs])
def fullrank(P):
 H=rank([(F(0),F(0))]+P+[(F(1),F(0))])
 n=len(P);alpha=[H[0][i+1]-2 for i in range(n)];beta=[H[i+1][-1]-2 for i in range(n)]
 return H,alpha,beta
def scans(P):
 A=[(y/x,(1-x)/x)for x,y in P];B=[(y/(1-x),x/(1-x))for x,y in P];n=len(P)
 def comp(i,j):return(A[i][0]-A[j][0])*(B[i][0]-B[j][0])>0
 def scan(phase):
  X=[0]*n;Y=[0]*n;W=['']*n;S=B if phase==1 else A
  E=[]
  for i,j in combinations(range(n),2):
   if S[i][0]>S[j][0]:i,j=j,i
   m=slope(S[i],S[j])
   if m>0:E.append((m,i,j))
  for m,i,j in sorted(E,reverse=True):
   if phase==1:
    d=max(0,Y[j]+1-Y[i]);Y[i]+=d;W[i]+='0'*d
    if comp(i,j):
     d=max(0,X[i]+1-X[j]);X[j]+=d;W[j]+='1'*d
   else:
    d=max(0,X[j]+1-X[i]);X[i]+=d;W[i]+='1'*d
    if comp(i,j):
     d=max(0,Y[i]+1-Y[j]);Y[j]+=d;W[j]+='0'*d
  return X,Y,W
 X1,Y1,W1=scan(1);X2,Y2,W2=scan(2)
 return A,B,comp,X1,Y1,W1,X2,Y2,W2
def chain(A,B,cup):
 if cup:
  return [A]+[B[:p]+'0'+B[p+1:]for p in range(1,len(B))if B[p]=='1']+[B]
 return [A]+[A[:p]+'1'+A[p+1:]for p in range(len(A)-1,0,-1)if A[p]=='0']+[B]
def project(V,map_,first=None):
 J=[]
 for h,z in enumerate(V):
  i=first if h==0 and first is not None else map_(z)
  if not J or J[-1]!=i:J.append(i)
 return J
def strict(P,J,cup,sign=None):
 assert all(P[i][0]<P[j][0]for i,j in zip(J,J[1:]))
 S=[slope(P[i],P[j])for i,j in zip(J,J[1:])]
 assert all((x<y if cup else x>y)for x,y in zip(S,S[1:]))
 if sign is not None:assert all(sign*x>0 for x in S)
def G(H,t):
 n=len(t);E=[0]*(n+1)
 for j in range(1,n+1):E[j]=max([H[0][j]-1]+[E[i]-t[i-1]+H[i][j]-1 for i in range(1,j)])
 return max(H[0][-1]-2,max(E[i]-t[i-1]+H[i][-1]-2 for i in range(1,n+1)))

from math import comb
def rs(x):return(x[0]/x[1],(1-x[0])/x[1])
def m(a,b):
 r,s=rs(a);rr,ss=rs(b);return r<rr and s>ss
def C(a,b):return 0 if a<0 or b<0 else comb(a+b,a)
stats=Counter()
def sets(P):
 H,A,B=fullrank(P);_,_,comp,X1,Y1,W1,X2,Y2,W2=scans(P)
 ME=[(i,j)for i,j in combinations(range(len(P)),2)if not comp(i,j)]
 S={i for i,j in ME};T={j for i,j in ME};I=set(range(len(P)))-S-T
 if S&T:return
 inner=all(rs(P[i])[0]>rs(P[j])[0]and rs(P[i])[1]>rs(P[j])[1]for i in I for j in S|T)
 U=[];V=[]
 for i in range(len(P)):
  x,y=W1[i],W2[i]
  if i in S:assert x.startswith('0');x=x[1:]
  if i in T:assert y.startswith('1');y=y[1:]
  a={(k,j)for k,w in enumerate([x,y])for j,c in enumerate(w)if c=='1'}
  b={(k,j)for k,w in enumerate([x,y])for j,c in enumerate(w)if c=='0'}
  if i in S:b.add((2,0))
  if i in T:a.add((2,0))
  assert not a&b and len(a)==A[i]and len(b)==B[i]
  U.append(a);V.append(b)
 missing=[(i,j)for i,j in combinations(range(len(P)),2)if not V[i]&U[j]]
 if inner:assert not missing
 assert all((i in S and j in I)or(i in I and j in T)for i,j in missing)
 return H,A,B,U,V,S,T,I,inner,missing
def literal_code(A,B):
 W=[]
 for i in sorted(range(len(A)),key=lambda i:A[i]+B[i]):
  a,b=A[i],B[i];made=False
  for H in combinations(range(a+b),a):
   Q=set(H);w=''.join('1'if j in Q else '0'for j in range(a+b))
   if any(w.startswith(v)for v in W):continue
   W.append(w);made=True;break
  assert made
 assert all(not x.startswith(y)and not y.startswith(x)for x,y in combinations(W,2))
 return W
def check(P,literal=False):
 P=sorted(P);n=len(P)
 if not gp([(F(0),F(0))]+P+[(F(1),F(0))]):return
 result=sets(P)
 if not result:return
 H,A,B,U,V,S,T,I,inner,missing=result
 assert H[0][-1]<=4
 if not S:return
 stats['height2_stocks']+=1;stats['inner_stocks']+=int(inner);stats['isolated_occurrences']+=len(I);stats['max_isolates']=max(stats['max_isolates'],len(I));stats['rank_set_cardinalities']+=n
 if missing:stats['missing_pair_stocks']+=1;stats['missing_pairs']+=len(missing)
 else:stats['unmodified_directed_pairs']+=n*(n-1)//2;stats['outer_unmodified_stocks']+=int(not inner)
 for z in range(3):
  aa=[a+rng.randrange(3)for a in A];bb=[max([B[i],2-aa[i]]+[H[i+1][j+1]-aa[j]for j in range(i+1,n)])for i in range(n)]
  UU=[set(s)for s in U];VV=[set(s)for s in V]
  okay=True
  for p in I:
   ht=any(j==p for i,j in missing);vt=any(i==p for i,j in missing)
   if ht and vt or ht and len(UU[p])>=aa[p]or vt and len(VV[p])>=bb[p]:okay=False;break
   if ht:UU[p].add((2,0))
   if vt:VV[p].add((2,0))
  if not okay:
   assert not inner
   stats['skipped_tag_budget']+=1;continue
  assert all(not u&v and len(u)<=a and len(v)<=b for u,v,a,b in zip(UU,VV,aa,bb))
  assert all(VV[i]&UU[j]for i,j in combinations(range(n),2))
  stats['certified_tables']+=1;stats['outer_tagged_tables']+=int(bool(missing));stats['tagged_isolates']+=sum((2,0)in UU[p]or(2,0)in VV[p]for p in I)
  for a in range(max(aa)+4):
   for b in range(max(bb)+4):
    assert sum(C(a-x,b-y)for x,y in zip(aa,bb))<=C(a,b)
    stats['composition_controls']+=1
  if max(aa[i]+bb[i]for i in range(n))<=12:
   W=literal_code(aa,bb);stats['literal_prefix_codes']+=1;stats['literal_codewords']+=n
  # Actual dummy-bank set-pair lift, targeting small composition so literal copies affordable.
  for a,b in [(2,3),(3,3),(3,4)]:
   U2=[];V2=[]
   for i,(x,y,u,v)in enumerate(zip(aa,bb,UU,VV)):
    if x>a or y>b:continue
    u=set(u)|{(3,i,j)for j in range(x-len(u))};v=set(v)|{(4,i,j)for j in range(y-len(v))}
    D={(5,i,j)for j in range(a+b-x-y)}
    for E in combinations(sorted(D),a-x):
     E=set(E);U2.append(u|E);V2.append(v|(D-E))
   assert all(len(u)==a and len(v)==b and not u&v for u,v in zip(U2,V2))
   assert all(V2[i]&U2[j]for i,j in combinations(range(len(U2)),2))
   stats['dummy_bank_copies']+=len(U2);stats['dummy_bank_pairs']+=len(U2)*(len(U2)-1)//2

for n in range(4,10):
 for z in range(450):
  check(phys(zip(rng.sample(range(1,100),n),rng.sample(range(1,100),n))))
for z in range(350):
 n=rng.randrange(3,9);k=rng.randrange(1,5)
 core=phys(zip(rng.sample(range(1,80),n),rng.sample(range(1,80),n)))
 inner=phys(zip(sorted(rng.sample(range(100,300),k)),sorted(rng.sample(range(100,300),k))))
 check(core+inner)
# Explicit uniform no-spare certificate and all 20 composition slots.
P=phys([(41,82),(149,164),(119,129),(124,130),(126,131),(165,167),(187,181),(114,106),(73,33)])
H,A,B,U,V,S,T,I,inner,missing=sets(P)
assert inner and not missing and max(A)==max(B)==3 and max(H[i+1][j+1]for i,j in combinations(range(len(P)),2))<=6
p=4
assert A[p]==B[p]==3
SS=sorted(S|I);TT=sorted(T|I);_,aS,bS=fullrank([P[i]for i in SS]);_,aT,bT=fullrank([P[i]for i in TT])
assert bS[SS.index(p)]==aT[TT.index(p)]==3
assert len(literal_code([3]*len(P),[3]*len(P)))==len(P)
stats['explicit_uniform_no_spare']=1
print(json.dumps(dict(sorted(stats.items())),sort_keys=True,separators=(',',':')))
