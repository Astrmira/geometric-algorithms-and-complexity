#!/usr/bin/env python3
"""Exact independent real-stock replay for expanded reverse heads and forward counterexample."""
from fractions import Fraction
from itertools import combinations,product
from random import Random
from collections import Counter
import json,itertools
rng=Random(27182818)
def area(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def ranks(P):
 n=len(P)
 assert all(area(*q)for q in combinations(P,3))
 E=sorted((Fraction(P[j][1]-P[i][1],P[j][0]-P[i][0]),i,j)for i,j in combinations(range(n),2))
 # Independent rank enumeration by all actual subsequences, not the scan.
 U=[[0]*n for _ in range(n)];C=[[0]*n for _ in range(n)]
 S={(i,j):s for s,i,j in E}
 for k in range(2,n+1):
  for A in combinations(range(n),k):
   ss=[S[i,j]for i,j in zip(A,A[1:])]
   if all(x<y for x,y in zip(ss,ss[1:])):U[A[0]][A[-1]]=k-1
   if all(x>y for x,y in zip(ss,ss[1:])):C[A[0]][A[-1]]=k-1
 u=[max(U[i][j]for i in range(j+1))for j in range(n)]
 v=[max(row)for row in C]
 return E,S,U,C,u,v
def forward(R):
 E,S,U,C,u,v=R;n=len(u);X=[0]*n;Y=[0]*n;W=['']*n
 for _,i,j in E:
  a=max(X[i]+1-X[j],0);b=max(Y[j]+1-Y[i],0)
  X[j]+=a;Y[i]+=b;W[j]+='1'*a;W[i]+='0'*b
 assert (X,Y)==(u,v)
 return W
def reverse(R,e,f,head):
 E,S,U,C,u,v=R;n=len(u);X=e[:];Y=f[:];suffix=['']*n
 for _,i,j in reversed(E):
  a=max(0,X[i]-X[j]+1);b=max(0,Y[j]-Y[i]+1)
  X[i]-=a;Y[j]-=b;suffix[i]+='1'*a;suffix[j]+='0'*b
 assert X==[min(e[j]-U[i][j]for j in range(i,n))for i in range(n)]
 assert Y==[min(f[h]-C[h][i]for h in range(i+1))for i in range(n)]
 assert min(X+Y)>=0
 W=[];expanded={}
 chosen={}
 K=max(a+b for a,b in zip(e,f))
 if K>12:return None
 for i in range(n):
  s=suffix[i][::-1];h=X[i]+Y[i]
  allheads=[''.join('1'if k in A else'0'for k in range(h))for A in combinations(range(h),X[i])]
  a=allheads[0] if head==0 else rng.choice(allheads)
  W.append(a+s)
  for A in allheads:
   assert len(A+s)==e[i]+f[i]
   for T in product('01',repeat=K-len(A+s)):
    z=A+s+''.join(T);assert z not in expanded;expanded[z]=i
    if A==a:chosen[z]=i
 return W,X,Y,chosen,expanded,K
def words(K):return [format(i,'0%db'%K)for i in range(1<<K)]
def chain(A,B,cup):
 if cup:
  out=[A]
  for p in range(1,len(B)):
   if B[p]=='1':out.append(B[:p]+'0'+B[p+1:])
  out.append(B)
 else:
  out=[A]
  for p in range(len(A)-1,0,-1):
   if A[p]=='0':out.append(A[:p]+'1'+A[p+1:])
  out.append(B)
 return out
def simple_check(P):
 R=ranks(P);_,S,U,C,u,v=R;W=forward(R);K=max(map(len,W))
 assert W==['000','0100','0011','100','011','101','110','111']
 M={z:i for z in words(K)for i,w in enumerate(W)if z.startswith(w)}
 assert len(M)==14 and set(words(K))-set(M)=={'0010','0101'}
 out=[]
 for w in words(K-1):
  A='0'+w;B='1'+w;i=M.get(A);j=M.get(B)
  out.append([w,i,j,None if i is None or j is None else u[j]-U[i][j],None if i is None or j is None else v[i]-C[i][j]])
 assert sum(z[3]or 0 for z in out)==0 and sum(z[4]or 0 for z in out)==3
 assert '0101'in chain('0001','1001',False) and '0101'in chain('0100','1100',False)
 rr=reverse(R,u,v,0);W2,r,s,Ch,Ex,K=rr
 assert W2==['000','0010','0011','100','011','101','110','111']
 assert r==[0,0,0,1,0,1,2,3]and s==[3,2,2,1,1,0,0,0]
 cap=sum(v[Ch['0'+w]]-C[Ch['0'+w]][Ch['1'+w]]for w in words(K-1)if '0'+w in Ch and '1'+w in Ch)
 assert cap==2
 return {'stock':P,'forward_words':W,'u':u,'v':v,'pairs':out,'missing':['0010','0101'],'reverse_words':W2,'reverse_r':r,'reverse_s':s,'reverse_cap_sum':cap}
def control(R,rt,e,f,stats):
 W,r,s,Ch,Ex,K=rt
 if min(map(len,W))<1:return
 _,S,U,C,u,v=R
 D=min([e[i]+f[i]for i in range(len(e))]+[f[i]+e[j]-U[i][j]-C[i][j]+1 for i,j in combinations(range(len(e)),2)])
 assert set(Ch)<=set(Ex)
 missing=set(words(K))-set(Ex)
 Bstar=set()
 prefixes={z[:t]for z in Ex for t in range(1,K+1)}
 for z in missing:
  for t in range(1,K+1):
   b=z[:t]
   if b not in prefixes:
    Bstar.add(b);break
 assert sum(1<<(K-len(b))for b in Bstar)==len(missing)
 lim={h:sum((len(b)-b.count(h))*(1<<(K-len(b)))for b in Bstar if b[0]==h)+sum(z[0]==h for z in Ex.keys()-Ch.keys())for h in '01'}
 charges={'0':set(),'1':set()};visits=Counter();total={'0':0,'1':0};pairs=0
 for w in words(K-1):
  A='0'+w;B='1'+w
  if A not in Ch or B not in Ch:continue
  i=Ch[A];j=Ch[B];assert i<j;pairs+=1
  for cup in (True,False):
   h='1'if cup else'0';V=chain(A,B,cup);a=r[i]if cup else s[j]
   lost=sum(z not in Ex for z in V)
   stats['alternate_head_visits']+=sum(z in Ex and z not in Ch for z in V[1:-1])
   for z in V[1:-1]:
    if z not in Ex:visits[z]+=1
   J=[]
   for k in (Ex[z]for z in V if z in Ex):
    if not J or J[-1]!=k:J.append(k)
   assert J[0]==i and J[-1]==j and all(x<y for x,y in zip(J,J[1:]))
   L=[S[x,y]for x,y in zip(J,J[1:])]
   assert all((x<y if cup else x>y)for x,y in zip(L,L[1:]))
   deficit=e[j]-U[i][j]if cup else f[i]-C[i][j]
   rank=e[j]if cup else f[i]
   assert rank-(len(J)-1)<=a+lost
   assert deficit<=a+lost
   total[h]+=deficit
   T=A if cup else B;k=i if cup else j;count=0
   for p in range(1,r[k]+s[k]):
    if T[p]==h:
     z=h+T[1:p]+T[0]+T[p+1:]
     assert z in Ex and z not in Ch and z not in charges[h]and Ex[z]==k
     charges[h].add(z);count+=1
   assert count==a
   stats['actual_chain_checks']+=1;stats['true_missing_visits']+=lost
 for z,m in visits.items():
  b=next(b for b in Bstar if z.startswith(b))
  assert m<=len(b)-b.count(b[0])
 assert total['1']<=lim['1']and total['0']<=lim['0']
 if D>=2:
  assert (D-1)*max(0,len(Ch)-(1<<(K-1)))<=lim['0']+lim['1']
  if all(len(b)-b.count(b[0])<=1 for b in Bstar):
   assert (D-1)*max(0,len(Ch)-(1<<(K-1)))<=len(missing)+len(Ex)-len(Ch)
   if D==2:assert 4*len(Ch)<=3*(1<<K);stats['certified_D2']+=1
 stats['banks']+=1;stats['pairs']+=pairs;stats['allowed_extra']+=len(Ex)-len(Ch);stats['true_holes']+=len(missing);stats['synthetic_charges']+=sum(map(len,charges.values()))
 stats['uncharged_extra_head_words']+=sum(1 for z in Ex.keys()-Ch.keys() if z not in charges['0']and z not in charges['1'])
 stats['D_'+str(D)]+=1
P=[[i,y]for i,y in enumerate([0,1,10,1,9,8,9,11])]
ex=simple_check(P);stats=Counter()
for n in range(3,12):
 for k in range(70):
  while True:
   P=[[i,rng.randrange(-10**5,10**5)]for i in range(n)]
   if all(area(*q)for q in combinations(P,3)):break
  R=ranks(P);_,_,U,C,u,v=R
  for h in range(3):
   if h==0:e=u[:];f=v[:]
   elif h==1:
    t=[rng.randrange(4)for _ in range(n)];e=[]
    for j in range(n):e.append(max([u[j]]+[e[i]-t[i]+U[i][j]+C[i][j]-1 for i in range(j)]))
    D=max([0]+[e[i]-t[i]+v[i]for i in range(n)])
    f=[D+t[i]-e[i]for i in range(n)]
   else:e=[x+rng.randrange(3)for x in u];f=[x+rng.randrange(3)for x in v]
   if min(a+b for a,b in zip(e,f))==0:continue
   rt=reverse(R,e,f,h==0 and 0 or 1)
   if rt is not None:control(R,rt,e,f,stats)
print(json.dumps({'counterexample':ex,'controls':dict(sorted(stats.items()))},sort_keys=True,separators=(',',':')))
