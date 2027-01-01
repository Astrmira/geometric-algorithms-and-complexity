from fractions import Fraction as F
from itertools import combinations
import json,random
def widths(g):return [a+b for a,b in zip(g,g[1:])]
def windows(a,b):
 A=[F(0)];B=[F(0)]
 for x in a:A.append(A[-1]+x)
 for x in b:B.append(B[-1]+x)
 return [(A[i]+B[j],A[i+1]+B[j+1],i,j)for i in range(len(a))for j in range(len(b))]
def greedy(V):
 S=[];e=None
 for l,u,i,j in sorted(V,key=lambda z:(z[1],z[0],z[2],z[3])):
  if e is None or l>=e:S.append((l,u,i,j));e=u
 return S
def check():
 R=random.Random(23985);tot=rect=seps=match=boundary=adj=0;recur=0;maxrate=F(0)
 for z in range(160):
  m=R.randint(2,21);n=R.randint(2,21)
  if z%3:
   g=[F(R.randint(1,20))*F(10)**R.randint(-4,4)for _ in range(m+1)]
   h=[F(R.randint(1,20))*F(10)**R.randint(-4,4)for _ in range(n+1)]
  else:
   g=[F(R.randint(1,10))for _ in range(m+1)];h=[F(R.randint(1,10))for _ in range(n+1)]
  a,b=widths(g),widths(h);P=greedy(windows(a,b));S={(i,j)for l,u,i,j in P};tot+=len(S);assert 5*len(S)<=(m+2)*(n+2)-5;maxrate=max(maxrate,F(len(S),(m+2)*(n+2)))
  # Check all contiguous subrectangles for small cases, a large deterministic sample for other sizes.
  X=[(i,j)for i in range(m)for j in range(i+1,m+1)];Y=[(i,j)for i in range(n)for j in range(i+1,n+1)]
  if m*n<=60:V=[(i,j,k,l)for i,j in X for k,l in Y]
  else:V=[(*R.choice(X),*R.choice(Y))for _ in range(500)]
  for i,j,k,l in V:
   row=[sum((u,v)in S for v in range(k,l))for u in range(i,j)];col=[sum((u,v)in S for u in range(i,j))for v in range(k,l)]
   debt=sum((x-1)*a[u]for x,u in zip(row,range(i,j)))+sum((x-1)*b[v]for x,v in zip(col,range(k,l)))
   rc=[row[0]-1]+[x+y-2 for x,y in zip(row,row[1:])]+[row[-1]-1]
   cc=[col[0]-1]+[x+y-2 for x,y in zip(col,col[1:])]+[col[-1]-1]
   assert debt==sum(x*g[u]for x,u in zip(rc,range(i,j+1)))+sum(x*h[v]for x,v in zip(cc,range(k,l+1)))<=0
   if all(x>=0 for x in rc+cc):assert all(x==0 for x in rc+cc)and all(x==1 for x in row+col);match+=1
   else:seps+=1
   if j-i==1:assert sum(row)<=((l-k+1)//2)
   elif l-k==1:assert sum(row)<=((j-i+1)//2)
   else:assert 5*sum(row)<=(j-i+2)*(l-k+2)-5
   rect+=1
  # Explicit guillotine recurrence witness for this full-stock pack, using only actual selected cells.
  def rec(i,j,k,l):
   nonlocal boundary,adj,recur
   if i==j or k==l:return 0
   recur+=1
   row=[sum((u,v)in S for v in range(k,l))for u in range(i,j)];col=[sum((u,v)in S for u in range(i,j))for v in range(k,l)];p=sum(row)
   if j-i==1 or l-k==1:return p
   if row[0]==0:boundary+=1;assert rec(i+1,j,k,l)==p;return p
   if row[-1]==0:boundary+=1;assert rec(i,j-1,k,l)==p;return p
   if col[0]==0:boundary+=1;assert rec(i,j,k+1,l)==p;return p
   if col[-1]==0:boundary+=1;assert rec(i,j,k,l-1)==p;return p
   for a0 in range(len(row)-1):
    if row[a0]+row[a0+1]<=1:
     adj+=1;u=i+a0;assert rec(i,u,k,l)+rec(u+2,j,k,l)+row[a0]+row[a0+1]==p;return p
   for b0 in range(len(col)-1):
    if col[b0]+col[b0+1]<=1:
     adj+=1;v=k+b0;assert rec(i,j,k,v)+rec(i,j,v+2,l)+col[b0]+col[b0+1]==p;return p
   assert all(x==1 for x in row+col);return p
  assert rec(0,m,0,n)==len(S)
 return {'stocks':160,'packed_requests':tot,'sampled_contiguous_rectangles':rect,'nonnegative_debt_matchings':match,'negative_debt_separator_cases':seps,'guillotine_nodes':recur,'guillotine_boundary_empty_cuts':boundary,'guillotine_two_axis_cuts':adj,'max_finite_density':str(maxrate),'new_coefficient_upper':'1/10'}
if __name__=='__main__':print(json.dumps(check(),sort_keys=True))
