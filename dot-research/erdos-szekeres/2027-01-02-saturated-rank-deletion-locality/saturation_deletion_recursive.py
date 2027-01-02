from functools import lru_cache
from collections import Counter
@lru_cache(None)
def stock(a,b):
 if not a or not b:return ((0,0),)
 L=stock(a-1,b);R=stock(a,b-1)
 xmin=min(x for x,y in R);xmax=max(x for x,y in L);dy=max(y for x,y in L)-min(y for x,y in R)+1;dx=xmax-xmin+1
 R0=tuple((x+dx,y) for x,y in R)
 maxs=max([1]+[abs(y2-y1) for P in (L,R) for (x1,y1),(x2,y2) in zip(P,P[1:])]);span=max(x for x,y in R0)-min(x for x,y in L)
 dy+=maxs*span+1
 return L+tuple((x,y+dy) for x,y in R0)
def det(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def ide(P,a,b,back=False):
 if back:P=P[::-1]
 n=len(P);U=[[0]*n for _ in P];C=[[0]*n for _ in P];O=[0]*n
 for j in reversed(range(n)):
  for i in range(j):
   u=c=1
   for k in range(j+1,n):
    s=det(P[i],P[j],P[k]);assert s
    if (s>0)!=back:u=max(u,1+U[j][k])
    else:c=max(c,1+C[j][k])
   assert u<=a and c<=b,(P,i,j,u,c,a,b)
   U[i][j]=u;C[i][j]=c;O[i]|=sum(1<<(x*b+y) for x in range(u) for y in range(c))
 return O[::-1] if back else O
for a in range(1,5):
 for b in range(1,5):
  P=stock(a,b);O=ide(P,a,b);I=ide(P,a,b,True);assert len(set(O))==len(P)
  R=[]
  for k in range(len(P)):
   Q=P[:k]+P[k+1:];X=ide(Q,a,b);Y=ide(Q,a,b,True);R.append(sum((u^v).bit_count() for u,v in zip(O[:k]+O[k+1:],X))+sum((u^v).bit_count() for u,v in zip(I[:k]+I[k+1:],Y)))
  print(a,b,len(P),max(R),dict(Counter(R)),flush=True)
