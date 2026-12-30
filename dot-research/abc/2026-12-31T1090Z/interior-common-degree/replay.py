from random import Random
from itertools import combinations
def sub(a,b):return(a[0]-b[0],a[1]-b[1])
def cross(u,v):return u[0]*v[1]-u[1]*v[0]
def ori(a,b,c):return cross(sub(b,a),sub(c,a))
def hull(P):
 def chain(L):
  S=[]
  for p in L:
   while len(S)>=2 and ori(S[-2],S[-1],p)<=0:S.pop()
   S.append(p)
  return S
 S=sorted(P);return chain(S)[:-1]+chain(S[::-1])[:-1]
def crosses(P,e,f):
 if len(set(e+f))!=4:return False
 a,b,c,d=[P[i] for i in e+f]
 return ori(a,b,c)*ori(a,b,d)<0 and ori(c,d,a)*ori(c,d,b)<0
R=Random(992712);banks=0;inside=0;edges=0;maxdeg=0
for n in range(4,13):
 for _ in range(100):
    P=[]
    while len(P)<n:
        p=(R.randrange(-20,21),R.randrange(-20,21))
        if p not in P and all(ori(a,b,p) for a,b in combinations(P,2)):P.append(p)
    E=list(combinations(range(n),2))
    U={e for e in E if not any(crosses(P,e,f) for f in E)}
    H=set(hull(P));banks+=1
    for i,p in enumerate(P):
        if p in H:continue
        d=sum(i in e for e in U);assert d<=3
        inside+=1;edges+=d;maxdeg=max(maxdeg,d)
print("GP banks",banks,"interior masters",inside,"uncrossed incident edges",edges,"maximum degree",maxdeg)
