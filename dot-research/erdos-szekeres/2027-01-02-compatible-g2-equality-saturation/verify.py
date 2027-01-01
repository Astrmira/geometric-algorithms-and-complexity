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
def mirror(P,p):return sorted([(1-x,y)for x,y in P]),(1-p[0],p[1])
def witness(P,p,stats):
 oldH,aa,bb=fullrank(P);h=[x+y for x,y in zip(aa,bb)]
 R=sorted(P+[p]);q=R.index(p);old=[R.index(x)for x in P]
 newH,aa2,bb2=fullrank(R)
 if any(aa2[i]!=x or bb2[i]!=y for i,x,y in zip(old,aa,bb)):return False
 if newH[0][-1]!=4:return False
 A,B,comp,X1,Y1,W1,X2,Y2,W2=scans(R)
 bad=[i for i in old if not comp(i,q)]
 if not bad:return False
 if all(i>q for i in bad):
  P,p=mirror(P,p);oldH,aa,bb=fullrank(P);h=[x+y for x,y in zip(aa,bb)]
  R=sorted(P+[p]);q=R.index(p);old=[R.index(x)for x in P]
  newH,aa2,bb2=fullrank(R);A,B,comp,X1,Y1,W1,X2,Y2,W2=scans(R);bad=[i for i in old if not comp(i,q)]
  stats['mirror_cases']+=1
 assert bad and all(i<q for i in bad)
 assert all(X1[i]+X2[i]==aa2[i]and Y1[i]+Y2[i]==bb2[i]for i in range(len(R)))
 assert all(W1[i].startswith('0')for i in bad)
 assert W1[q].startswith('0')and W2[q].startswith('1')
 for i,j in combinations(old,2):
  assert not((W1[i].startswith(W1[j])or W1[j].startswith(W1[i]))and(W2[i].startswith(W2[j])or W2[j].startswith(W2[i])))
 assert sum(F(1,1<<(len(W1[i])+len(W2[i])))for i in old)==1
 K1=max(map(len,W1));K2=max(map(len,W2))
 def label(w1,w2):
  S=[i for i in old if w1.startswith(W1[i])and w2.startswith(W2[i])]
  assert len(S)==1
  return S[0]
 # Test all extensions in p's rectangle when small; otherwise four canonical extremes.
 M1=K1-len(W1[q]);M2=K2-len(W2[q])
 def tails(d):return ['']if d==0 else [format(k,'0%db'%d)for k in (range(1<<d)if M1+M2<=4 else [0,(1<<d)-1])]
 for t1,t2 in ((x,y)for x in tails(M1)for y in tails(M2)):
  f=W1[q]+t1;g=W2[q]+t2;v1=f[1:];v2=g[1:]
  i=label('0'+v1,'0'+v2);k=label('1'+v1,'0'+v2);l=label('0'+v1,'1'+v2);j=label('1'+v1,'1'+v2)
  assert l in bad and i<=l<q<j and i<=k<=j and comp(j,q)and comp(k,q)
  assert A[q][0]<A[l][0]
  al=project(chain('0'+v1,'1'+v1,True),lambda z:label(z,'1'+v2))
  ar=project(chain('0'+v2,'1'+v2,True),lambda z:label('1'+v1,z))[::-1]
  bl=project(chain('0'+v2,'1'+v2,False),lambda z:label('0'+v1,z))[::-1]
  br=project(chain('0'+v1,'1'+v1,False),lambda z:label(z,'0'+v2))
  assert (al[0],al[-1],len(al)-1)==(l,j,X1[j])
  assert (ar[0],ar[-1],len(ar)-1)==(j,k,X2[j])
  assert (bl[0],bl[-1],len(bl)-1)==(l,i,Y2[i])
  assert (br[0],br[-1],len(br)-1)==(i,k,Y1[i])
  strict(A,al,True,-1);strict(A,ar,True,1);strict(B,bl,True,-1);strict(B,br,True,1)
  lower=al+ar[1:];upper=bl+br[1:]
  strict(A,lower,True);strict(A,upper,False)
  assert set(lower)&set(upper)=={l,k}and l!=k
  oldpoly=set(lower)|set(upper);assert min(oldpoly)==i and max(oldpoly)==j
  ii=old.index(i);jj=old.index(j);assert oldH[ii+1][jj+1]==bb2[i]+aa2[j]==len(oldpoly)
  for z in chain(f,'1'+v1,True)[1:]:assert comp(label(z,'1'+v2),q)
  nw=project(chain(f,'1'+v1,True),lambda z:label(z,'1'+v2),first=q)
  assert nw[0]==q and nw[-1]==j and len(nw)-1==X1[j]
  strict(A,nw,True,-1)
  low2=nw+ar[1:];up2=[q]+upper
  strict(A,low2,True);strict(A,up2,False)
  assert low2[0]==up2[0]==q and low2[-1]==up2[-1]==k
  assert set(low2)&set(up2)=={q,k}and q!=k
  newpoly=set(low2)|set(up2)
  assert min(newpoly)==i and max(newpoly)==j and len(newpoly)==len(oldpoly)+1
  assert newH[i+1][j+1]==oldH[ii+1][jj+1]+1
  stats['virtual_block_witnesses']+=1;stats['collapsed_legs']+=sum(len(x)==1 for x in (al,ar,bl,br));stats['new_convex_vertices']+=len(newpoly)
 stats['hard_insertions']+=1;stats['discordant_pairs']+=len(bad)
 stats['variable_h']+=int(len(set(h))>1)
 return True
stats=Counter();first=phys([[3,36],[5,40],[29,44],[50,59]]);p=phys([[49,64]])[0]
assert gp([(F(0),F(0))]+sorted(first+[p])+[(F(1),F(0))]);assert witness(first,p,stats)
for n in range(4,11):
 count=0;it=0
 for z in range(2400):
  rs=list(zip(sorted(rng.sample(range(1,70),n)),sorted(rng.sample(range(1,70),n))))
  P=phys(rs);Q=[(F(0),F(0))]+P+[(F(1),F(0))]
  if not gp(Q):continue
  H,A,B=fullrank(P);h=[x+y for x,y in zip(A,B)]
  if min(h)<2 or sum(F(1,1<<x)for x in h)!=1:continue
  count+=1
  for k in range(70):
   a,b=rng.randrange(1,85),rng.randrange(1,85)
   if any(a==r or b==s for r,s in rs)or all((a-r)*(b-s)>0 for r,s in rs):continue
   p=phys([(a,b)])[0]
   if not gp([(F(0),F(0))]+sorted(P+[p])+[(F(1),F(0))]):continue
   it+=1;witness(P,p,stats)
  if count>=18:break
 stats['equality_stocks_n'+str(n)]+=count;stats['all_discordant_trials']+=it
print(json.dumps(dict(sorted(stats.items())),sort_keys=True,separators=(',',':')))
