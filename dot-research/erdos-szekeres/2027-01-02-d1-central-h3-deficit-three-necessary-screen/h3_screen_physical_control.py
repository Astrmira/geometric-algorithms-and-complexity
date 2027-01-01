#!/usr/bin/env python3
import random,itertools,json,collections
from pathlib import Path
R=random.Random(202701012229);T=[]
for m in range(512):
 if all(not(m>>(3*u+c)&1) or all(m>>(3*i+j)&1 for i in range(u+1) for j in range(c+1)) for u in range(3) for c in range(3)):T.append(m)
Srect=sum(1<<(3*u+c) for u in range(3) for c in range(2));Vrect=sum(1<<(3*u+c) for u in range(2) for c in range(3))
def orient(P,i,j,k):
 a,b=P[i];c,d=P[j];e,f=P[k]
 return (c-a)*(f-b)-(d-b)*(e-a)
def cupmax(P):
 n=len(P);L=[[1]*n for _ in range(n)];best=1
 for j in range(n):
  for i in range(j):
   L[i][j]=max([1]+[L[h][i]+1 for h in range(i) if orient(P,h,i,j)>0]);best=max(best,L[i][j])
 return best
def convexmax(P):
 n=len(P);answer=2
 for a in range(n-1):
  allpaths=[]
  for sg in (-1,1):
   L={(a,j):1 for j in range(a+1,n)}
   for j in range(a+1,n):
    for k in range(j+1,n):
     v=[L[h,j]+1 for h in range(a,j) if (h,j) in L and sg*orient(P,h,j,k)>0]
     if v:L[j,k]=max(v)
   allpaths.append({e:max(L[h,e] for h in range(a,e) if (h,e) in L) for e in range(a+1,n)})
  answer=max(answer,max(allpaths[0][e]+allpaths[1][e] for e in range(a+1,n)))
 return answer
def get(P):
 n=len(P)
 if len({x for x,y in P})!=n or len({y for x,y in P})!=n or any(not orient(P,*q) for q in itertools.combinations(range(n),3)):return None
 if cupmax(P)>3 or cupmax(sorted((y,x) for x,y in P))>3:return None
 C={(i,j) for i in range(n) for j in range(i+1,n) if P[i][1]>P[j][1]}
 if any((i,j) in C and (j,k) in C and orient(P,i,j,k)>0 for i,j,k in itertools.combinations(range(n),3)):return None
 dep=[1]*n
 for j in range(n):dep[j]=max([1]+[dep[i]+1 for i in range(j) if (i,j) in C])
 h=max(dep)
 if h>3 or h<2 or convexmax(P)>6:return None
 U={};H={}
 for j in reversed(range(n)):
  for i in range(j):
   if (i,j) in C:continue
   U[i,j]=max([1]+[U[j,k]+1 for k in range(j+1,n) if (j,k) in U and orient(P,i,j,k)>0])
   H[i,j]=max([1]+[H[j,k]+1 for k in range(j+1,n) if (j,k) in H and orient(P,i,j,k)<0])
 labels=[];A=B=Z=M=O=0
 for i in range(n):
  m=0
  for j in range(i+1,n):
   if (i,j) in U:
    for u in range(U[i,j]):
     for c in range(H[i,j]):m|=1<<(3*u+c)
  d=T.index(m);a=not(m&~Srect);b=not(m&~Vrect)
  inc=any(j==i for k,j in C);out=any(k==i for k,j in C)
  kind='M' if inc and out else 'S' if out else 'V' if inc else 'W'
  labels.append((kind,d))
  if kind=='S':assert a;assert not(A>>d&1);A|=1<<d
  if kind=='V':assert b;assert not(B>>d&1);B|=1<<d
  if kind=='M':assert a and b;assert not(M>>d&1);M|=1<<d
  if kind=='W':
   if a:assert not(A>>d&1);A|=1<<d
   if b:assert not(B>>d&1);B|=1<<d
   if a and b:Z|=1<<d
   if not a and not b:O|=1<<d
 assert A.bit_count()+B.bit_count()-Z.bit_count()+M.bit_count()+O.bit_count()==n
 return dict(P=P,h=h,labels=labels,mask=[A,B,Z,M,O])
out=[];ct=collections.Counter();attempts=0
while min(ct[2],ct[3])<500 and attempts<300000:
 attempts+=1;n=R.randrange(5,13)
 P=sorted(zip(R.sample(range(-500,501),n),R.sample(range(-500,501),n)))
 z=get(P)
 if z and ct[z['h']]<500:out.append(z);ct[z['h']]+=1
assert ct[2]==ct[3]==500
Path('h3-screen-physical-control.json').write_text(json.dumps(out,separators=(',',':')))
with open('h3-screen-physical-control.in','w') as f:
 for z in out:print('case',*z['mask'],file=f)
print('PHYSICAL CONTROL',attempts,dict(ct),'points',sum(len(z['P']) for z in out),flush=True)
