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


from functools import lru_cache
@lru_cache(None)
def bank(a,b):return list(parameters(a,b))
def parameters(a,b):
 for tail in ideals(a,b-2):
  M=(a,)+tail+(0,)
  if not tail or tail[0]==0:continue
  t=tail[0];j=2
  while j<b-1 and M[j]==t:j+=1
  D0=(t-1,)*j+M[j:]
  W0=Wform(D0,a);S0=gen_spine(D0,W0)
  A0=S0[b-(j+1)];B0=S0[b-(j-1)]
  for s in range(t,a):
   D=Dform(s,tail);W=Wform(D,a)
   pref=S0[:b-j];suff=S0[b-j+1:]
   H=list(W);det=[W]
   for k in reversed(range(1,b)):
    H[k]=A0[k];det.append(tuple(H))
   assert all(len(set(path))==len(path) for path in [pref,suff,det])
   assert pref[-1]==A0 and suff[0]==B0 and suff[-1]==D0
   assert len(pref)-1==b-j-1 and len(suff)-1==j-1 and len(det)-1==b-1
   assert all(safe(path) for path in [pref,suff,det])
   assert all(all(v[k]>=v[k+1] for k in range(b-1)) for path in [pref,suff,det] for v in path)
   assert all(v[0]==a and v!=M for path in [pref,suff[:-1],det] for v in path)
   assert all(v[j]>=t>M[j] for v in det)
   assert all(cells(D0)<=cells(v) for path in [pref,suff,det] for v in path)
   E=list(D);E[j-1]-=1
   if s>t:E[0]-=1
   E=tuple(E)
   Cpre=gen_spine(E,Wform(E,a))[:-1]
   assert Cpre[-1]==B0 and M not in Cpre and safe(Cpre)
   assert all(cells(D0)<cells(v) and v[0]==a for v in Cpre)
   assert cells(D0)<=cells(E)
   assert cells(D)<cells(A0)
   assert cells(A0)-cells(D)=={(u,1) for u in range(s+1,a+1)}|{(u,j+1) for u in range(M[j]+1,t+1)}
   assert cells(D)-cells(B0)=={(t,j)}
   assert iv(suff[0],suff[1])[0]>=t
   if len(pref)>1:assert iv(pref[-2],pref[-1])[1]<=M[j]+1<=t
   assert iv(det[-2],det[-1])[1]<=s+1
   for path in [pref,suff,det]:
    assert all(cells(path[k+1])<cells(path[k]) for k in range(len(path)-1))
   yield M,t,j,s,D0,D,pref,suff,det

def actual():
 rng=Random(129875);st=defaultdict(int)
 for attempt in range(6000):
  n=rng.randrange(4,15);P=list(enumerate(rng.sample(range(100000),n)))
  if any(o(*w)==0 for w in combinations(P,3)):continue
  _,_,_,v,M=scan(P)
  if max(M)>1:continue
  U,Cs=ranks(P);a=max(map(max,U))
  b=max(max(v[i]+M[i] for i in range(n)),max(map(max,Cs))-1,max(U[i][j]+Cs[i][j] for i,j in combinations(range(n),2))-a)
  if min(a,b)<2:continue
  O,Ue,Ce=outgoing_B(P,a)
  R=[rows(D,b) for D in O]
  assert all(max(D)<=b for D in O)
  st["actual_stocks"]+=1
  for dual in [0,1]:
   aa,bb=(b,a) if dual else (a,b)
   if bb<3:continue
   RR=[trans(r,a) for r in R] if dual else R
   types=defaultdict(list)
   for i,r in enumerate(RR):types[r].append(i)
   for M,t,j,s,D0,D,pre,suf,det in bank(aa,bb):
    for path in [pre,suf[:-1],det]:
     if len(path)<2 or not all(r in types for r in path):continue
     labels=[types[r][0] for r in path]
     assert all(i<k and P[i][1]<P[k][1] for i,k in zip(labels,labels[1:]))
     for i,k in zip(labels,labels[1:]):
      u,c=Ue[i][k],Ce[i][k]
      assert ((c,u) if dual else (u,c)) in cells(RR[i])-cells(RR[k])
     assert all((o(P[i],P[k],P[l])>0) if dual else (o(P[i],P[k],P[l])<0) for i,k,l in zip(labels,labels[1:],labels[2:]))
     st["actual_dual_paths" if dual else "actual_source_paths"]+=1
 return st

def ordinary_local(a,b):
 n=0
 for tail in ideals(a,b-2):
  t=tail[0] if tail else 0
  for r in range(t,a):
   Dr=Dform(r,tail)
   for s in range(r+1,a):
    for h in [r,s,s-1]:
     pre=prefix(Dform(h,tail),a,b)
     assert all(cells(Dr)<cells(v) and v[0]==a for v in pre)
    n+=1
 return n

def main():
 st=defaultdict(int)
 for a in range(2,9):
  for b in range(2,9):st["ordinary_local_pairs"]+=ordinary_local(a,b)
 for a in range(2,9):
  for b in range(3,9):
   for M,t,j,s,D0,D,pre,suf,det in parameters(a,b):
    st["exceptional_parameters"]+=1
    st["plateau_to_top"]+=(j==b-1)
    st["no_horizontal_gap"]+=(s==t)
    st["strict_horizontal_gap"]+=(s>t)
    st["detour_steps"]+=len(det)-1
    st["prefix_steps"]+=len(pre)-1
    st["suffix_steps"]+=len(suf)-1
    for path in [pre,suf,det]:st["interval_turns"]+=max(0,len(path)-2)
    st["zero_exceptional_ideal"]+=not any(D0)
   st["dimensions"]+=1
 st.update(actual())
 print(json.dumps(dict(st),sort_keys=True))
if __name__=="__main__":main()
