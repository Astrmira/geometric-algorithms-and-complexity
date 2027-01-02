from random import Random
from itertools import combinations
from fractions import Fraction as Q
from math import comb
def o(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def ranks(P):
 n=len(P);U=[[0]*n for _ in P];C=[[0]*n for _ in P]
 for a in range(n):
  u=[[0]*n for _ in P];c=[[0]*n for _ in P]
  for j in range(a+1,n):
   u[a][j]=c[a][j]=1
   for i in range(a+1,j):
    for h in range(a,i):
     z=o(P[h],P[i],P[j])
     if z>0 and u[h][i]:u[i][j]=max(u[i][j],u[h][i]+1)
     if z<0 and c[h][i]:c[i][j]=max(c[i][j],c[h][i]+1)
   U[a][j]=max(row[j] for row in u);C[a][j]=max(row[j] for row in c)
 return U,C
def C(n,k):return comb(n,k) if 0<=k<=n else 0
def scan(P):
 n=len(P);a=[0]*n;b=[0]*n;v=[0]*n;M=[0]*n;w=['']*n
 for i,j in sorted(combinations(range(n),2),key=lambda ij:Q(P[ij[1]][1]-P[ij[0]][1],P[ij[1]][0]-P[ij[0]][0]),reverse=True):
  if P[i][1]<P[j][1]:
   u=max(0,a[j]+1-a[i]);c=max(0,b[i]+1-b[j])
   a[i]+=u;b[j]+=c;w[i]+='1'*u;w[j]+='0'*c
  else:M[i]=max(M[i],M[j]+1)
 for i,j in sorted(combinations(range(n),2),key=lambda ij:Q(P[ij[1]][1]-P[ij[0]][1],P[ij[1]][0]-P[ij[0]][0])):
  if P[i][1]<P[j][1]:v[i]=max(v[i],v[j]+1)
 return a,b,w,v,M

def fullscan(P):
 n=len(P);x=[0]*n;y=[0]*n;w=['']*n
 for i,j in sorted(combinations(range(n),2),key=lambda ij:Q(P[ij[1]][1]-P[ij[0]][1],P[ij[1]][0]-P[ij[0]][0]),reverse=True):
  a=max(0,x[j]+1-x[i]);b=max(0,y[i]+1-y[j]);x[i]+=a;y[j]+=b
  w[i]+='1'*a;w[j]+='0'*b
 return x,y,w
def pads(H,V):
 if min(H,V)<0:return
 for I in combinations(range(H+V),H):
  s=['0']*(H+V)
  for i in I:s[i]='1'
  yield ''.join(s)
def matching(P,A,B):
 x,y,w=fullscan(P);n=len(P)
 opt=[set() for _ in P]
 for i in range(n):
  if y[i]<=B:
   opt[i]={w[i]+p for p in pads(A-x[i],B-y[i])}
  else:
   assert y[i]==B+1 and x[i]<=A-1
   for p in pads(A-1-x[i],0):
    s=w[i]+p
    for k,b in enumerate(s):
     if b=='0':opt[i].add(s[:k]+'1'+s[k+1:])
 M={}
 def aug(i,seen):
  for s in opt[i]:
   if s in seen:continue
   seen.add(s)
   if s not in M or aug(M[s],seen):M[s]=i;return True
  return False
 ok=all(aug(i,set()) for i in sorted(range(n),key=lambda i:len(opt[i])))
 return ok,opt,x,y,w
def incoming(P,A,B):
 n=len(P);U=[[0]*n for _ in P];C0=[[0]*n for _ in P]
 sig=[(0,)*A for _ in P];full=[(0,)*A for _ in P]
 Ue=[[0]*n for _ in P];Ce=[[0]*n for _ in P]
 for i,j in sorted(combinations(range(n),2),key=lambda ij:Q(P[ij[1]][1]-P[ij[0]][1],P[ij[1]][0]-P[ij[0]][0])):
  cand=[Ue[h][i] for h in range(i) if Q(P[i][1]-P[h][1],P[i][0]-P[h][0])<Q(P[j][1]-P[i][1],P[j][0]-P[i][0])]
  Ue[i][j]=1+max(cand+[0])
 for i,j in sorted(combinations(range(n),2),key=lambda ij:Q(P[ij[1]][1]-P[ij[0]][1],P[ij[1]][0]-P[ij[0]][0]),reverse=True):
  cand=[Ce[h][i] for h in range(i) if Q(P[i][1]-P[h][1],P[i][0]-P[h][0])>Q(P[j][1]-P[i][1],P[j][0]-P[i][0])]
  Ce[i][j]=1+max(cand+[0])
 for j in range(n):
  f=[max([0]+[Ce[i][j] for i in range(j) if Ue[i][j]>=u]) for u in range(1,A+1)]
  full[j]=tuple(f);sig[j]=tuple(min(B,v) for v in f)
 return sig,full
def all_dir(P,A,B):
 cs=sorted(set(Q(P[j][0]-P[i][0],P[i][1]-P[j][1]) for i,j in combinations(range(len(P)),2) if P[i][1]>P[j][1]))
 ts=[0]+[(cs[i]+cs[i+1])/2 for i in range(len(cs)-1)]+([cs[-1]+1] if cs else [])
 seq=[]
 for t in ts:
  QP=sorted((Q(x)+t*y,y) for x,y in P);U,Cs=ranks(QP)
  a=max(map(max,U));b=max(map(max,Cs));seq.append((a,b))
  if a<=A and b<=B:return True,seq
 return False,seq

import json
def outgoing_B(P,A):
 n=len(P);Ue=[[0]*n for _ in P];Ce=[[0]*n for _ in P]
 for i,j in sorted(combinations(range(n),2),key=lambda ij:Q(P[ij[1]][1]-P[ij[0]][1],P[ij[1]][0]-P[ij[0]][0]),reverse=True):
  if P[i][1]<P[j][1]:
   Ue[i][j]=1+max([0]+[Ue[j][k] for k in range(j+1,n) if P[j][1]<P[k][1]
                                  and Q(P[k][1]-P[j][1],P[k][0]-P[j][0])>Q(P[j][1]-P[i][1],P[j][0]-P[i][0])])
 for i,j in sorted(combinations(range(n),2),key=lambda ij:Q(P[ij[1]][1]-P[ij[0]][1],P[ij[1]][0]-P[ij[0]][0])):
  if P[i][1]<P[j][1]:
   Ce[i][j]=1+max([0]+[Ce[j][k] for k in range(j+1,n) if P[j][1]<P[k][1]
                                  and Q(P[k][1]-P[j][1],P[k][0]-P[j][0])<Q(P[j][1]-P[i][1],P[j][0]-P[i][0])])
 O=[tuple(max([0]+[Ce[i][j] for j in range(i+1,n) if Ue[i][j]>=u]) for u in range(1,A+1)) for i in range(n)]
 return O,Ue,Ce

from collections import defaultdict
def rows(D,b):return tuple(sum(v>=c for v in D) for c in range(1,b+1))
def trans(R,a):return tuple(sum(v>=u for v in R) for u in range(1,a+1))
def spine(D,a,b):
 h=(a,)+tuple(d+1 for d in D[:-1]);H=list(h);ret=[h]
 for j in reversed(range(b)):
  H[j]=D[j];ret.append(tuple(H))
 assert len(set(ret))==b+1
 return ret

def inter(D,w):
 return all(w[j]<=D[j] and (j+1==len(D) or D[j+1]<=w[j]) for j in range(len(D)))
def gen_spine(D,h):
 R=list(h);path=[tuple(R)]
 for j in reversed(range(len(D))):
  R[j]=D[j];assert path[-1]!=tuple(R);path.append(tuple(R))
 return path

from itertools import combinations_with_replacement
def ideals(p,q):return [tuple(reversed(t)) for t in combinations_with_replacement(range(p+1),q)]
def cells(D):return {(u,j+1) for j,w in enumerate(D) for u in range(1,w+1)}

def iv(A,B):
 C=cells(A)-cells(B);assert C
 return min(u for u,k in C),max(u for u,k in C)
def safe(path):
 E=[iv(A,B) for A,B in zip(path,path[1:])]
 return all(a[1]<=b[0] for a,b in zip(E,E[1:]))
def Dform(h,tail):return (h,)+tail+(0,)
def Wform(D,a):return (a,)+tuple(x+1 for x in D[:-1])
def prefix(D,a,b):
 W=Wform(D,a);A=list(W);P=[W]
 for j in range(b-1,1,-1):A[j]=D[j];P.append(tuple(A))
 return P
def struct():
 st=defaultdict(int)
 for a in range(2,9):
  for b in range(2,9):
   q=b-1
   for tail in ideals(a,q-1):
    M=(a,)+tail+(0,);t=tail[0] if tail else 0
    V=[Dform(h,tail) for h in range(t,a)]
    for D in V:
     for E in V:
      Q=prefix(D,a,b);A=Q[-1];assert safe(Q+[E])
      assert M not in Q+[E]
      st["common_short_paths"]+=1
    for D,E in combinations(V,2):
     r=D[0];s=E[0];A=prefix(D,a,b)[-1];B=prefix(E,a,b)[-1]
     assert all(c==2 and r+2<=u<=s+1 for u,c in cells(B)-cells(A))
     assert safe(prefix(E,a,b)+[A])
     assert all((c==1 and u>=s+1) or (c==2 and u<=r+1) for u,c in cells(A)-cells(E))
     assert all(c==1 and r+1<=u<=s for u,c in cells(E)-cells(D))
     st["ordinary_pairs"]+=1
    if not tail or t==0:continue
    j=2
    while j<q and M[j]==t:j+=1
    D0=(t-1,)*j+M[j:]
    assert len(D0)==b and j>=2
    for D in V:
     s=D[0];w=(s-1,)+D0[1:-1];H=(a,)+tuple(x+1 for x in w)
     path=gen_spine(D0,H)
     if s==t:Q=[x for x in path if x!=M]
     else:Q=path[:-2]+path[-1:]
     assert len(Q)==b and safe(Q) and M not in Q
     # Column interlacing, independently direct heights.
     assert inter(trans(D[:-1],a-1),trans(w,a-1))
     st["exceptional_raised_outer"]+=1
   st["dimensions"]+=1
 return dict(st)
def actual(P,a,b,st):
 n=len(P);O,EU,EC=outgoing_B(P,a);R=[rows(d,b) for d in O];G=defaultdict(list)
 for i,d in enumerate(R):G[d].append(i)
 for t in ideals(a,b-2):
  for h in range(t[0] if t else 0,a):
   D=Dform(h,t);pref=prefix(D,a,b)
   if all(x in G for x in pref):
    for r in range(t[0] if t else 0,a):
     E=Dform(r,t)
     for p in G.get(E,[]):
      A=[G[x][0] for x in pref]+[p]
      assert all(i<j for i,j in zip(A,A[1:])) and all(o(P[i],P[j],P[k])<0 for i,j,k in zip(A,A[1:],A[2:]))
      st["actual_common_short_cap"]+=1
 # transposed analog: all nonendpoint types full height, true sink endpoint.
 for t in ideals(b,a-2):
  for h in range(t[0] if t else 0,b):
   D=Dform(h,t);pref=[rows(x,b) for x in prefix(D,b,a)]
   if all(x in G for x in pref):
    for r in range(t[0] if t else 0,b):
     E=rows(Dform(r,t),b)
     for p in G.get(E,[]):
      if any(P[p][1]>P[j][1] for j in range(p+1,n)):continue
      A=[G[x][0] for x in pref]+[p]
      assert all(i<j and P[i][1]<P[j][1] for i,j in zip(A,A[1:]))
      assert all(o(P[i],P[j],P[k])>0 for i,j,k in zip(A,A[1:],A[2:]))
      st["actual_common_short_cup"]+=1
def main():
 st=defaultdict(int);r=Random(129875)
 for _ in range(6000):
  n=r.randrange(4,15);P=list(enumerate(r.sample(range(100000),n)))
  if any(o(*w)==0 for w in combinations(P,3)):continue
  _,_,_,v,M=scan(P)
  if max(M)>1:continue
  U,Cs=ranks(P);a=max(map(max,U));b=max(max(v[i]+M[i] for i in range(n)),max(map(max,Cs))-1,max(U[i][j]+Cs[i][j] for i,j in combinations(range(n),2))-a)
  if min(a,b)<2:continue
  actual(P,a,b,st);st["stocks"]+=1
 print(json.dumps({"structural":struct(),"actual":dict(st)},sort_keys=True))
if __name__=="__main__":main()
