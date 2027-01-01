from fractions import Fraction as F
from itertools import combinations
import json,random
def windows(a,b):
 A=[F(0)];B=[F(0)]
 for x in a:A.append(A[-1]+x)
 for x in b:B.append(B[-1]+x)
 return [(A[i]+B[j],A[i+1]+B[j+1],i,j)for i in range(len(a))for j in range(len(b))]
def greedy(W):
 out=[];last=None
 for l,u,i,j in sorted(W,key=lambda x:(x[1],x[0],x[2],x[3])):
  if last is None or l>=last:out.append((l,u,i,j));last=u
 return out
def forbidden(S):
 for A in (S,{(j,i)for i,j in S}):
  for i,j in A:
   if (i,j+2) not in A:continue
   for d in (-1,0,1):
    if (i+2,j+d) in A and (i+2,j+d+2) in A:return True
 return False
def certify(a,b,P,physical):
 m,n=len(a),len(b);S={(i,j)for _,__,i,j in P};R=[]
 for i,j in sorted(S):
  if(i-1,j-1)in S:continue
  l=1
  while(i+l,j+l) in S:l+=1
  R.append((i,j,l))
 assert sum(l for i,j,l in R)==len(S)
 U=(m+1)*(n+1);cells={}
 for i,j,l in R:
  for x in range(i,i+l+1):
   for y in range(j,j+l+1):
    assert (x,y)not in cells;cells[x,y]=l
 assert len(cells)<=U and 4*len(S)<=len(cells)
 if physical:
  assert all(a[i]<a[i-1]+a[i+1]for i in range(1,m-1))
  assert all(b[j]<b[j-1]+b[j+1]for j in range(1,n-1))
  assert not forbidden(S)
  D=U-sum(l==1 for l in cells.values())
  assert 25*(U-4*len(S))>=(m-1)*(n-1)
  for x in range(m-1):
   for y in range(n-1):
    assert any(cells.get((i,j))!=1 for i in range(x,x+3)for j in range(y,y+3))
 return len(S),len(R)
def tilings(N):
 C={(i,j)for i in range(N)for j in range(N)};total=0;nodes=0
 def rec(covered,S):
  nonlocal total,nodes
  nodes+=1
  rem=C-covered
  if not rem:
   total+=1;assert forbidden(S);return
  i,j=min(rem)
  for x in(i-1,i):
   for y in(j-1,j):
    R={(x+u,y+v)for u in(0,1)for v in(0,1)}
    if R&covered:continue
    rec(covered|R,S|{(x,y)})
 rec(set(),set())
 return total,nodes
def check():
 r=random.Random(10897);count=0;packs=0;runs=0;physicalcount=0;abstractcount=0
 for trial in range(300):
  m=r.randint(2,27);n=r.randint(2,27)
  for physical in (False,True):
   def widths(N):
    v=[F(r.randint(1,50))*F(2)**r.randint(-10,10)for _ in range(N+int(physical))]
    return [a+b for a,b in zip(v,v[1:])] if physical else v
   a=widths(m);b=widths(n);P=greedy(windows(a,b));x,y=certify(a,b,P,physical)
   count+=1;packs+=x;runs+=y
   if physical:physicalcount+=1
   else:abstractcount+=1
 sharp=[]
 for r,s in [(2,2),(3,4),(5,7),(10,8)]:
  # Odd-numbered partitions; narrow selected intervals separated by large gaps;
  # row centers 10*i, column centers 10*r*j, all small window sums distinct.
  a=[];b=[]
  for j in range(r):
   if j:a.append(F(10)-1)
   a.append(F(1))
  for j in range(s):
   if j:b.append(F(10*r)-1)
   b.append(F(1))
  P=greedy(windows(a,b));x,y=certify(a,b,P,False)
  assert x==r*s;sharp.append([len(a),len(b),x])
 t,nodes=tilings(3);t5,n5=tilings(5)
 return {'partitions':count,'physical_partitions':physicalcount,'arbitrary_partitions':abstractcount,'packed_requests':packs,'diagonal_runs':runs,'sharp_abstract_stock_cases':sharp,'complete_local_square_tilings':t,'tiling_search_nodes':nodes,'five_square_tilings':t5,'five_square_nodes':n5}
if __name__=='__main__':print(json.dumps(check(),sort_keys=True))
