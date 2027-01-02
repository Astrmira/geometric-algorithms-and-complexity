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

def nested_slots(D,start):
 R=list(start);path=[tuple(R)]
 for j in reversed(range(len(D))):
  if R[j]==D[j]:continue
  R[j]=D[j];path.append(tuple(R))
 return path
def interval(A,D):
 return min(d+1 for a,d in zip(A,D) if a>d),max(a for a,d in zip(A,D) if a>d)
def verify_struct():
 n=0;turn=0
 for a in range(2,151):
  for b in range(2,151):
   S=(a,)+(1,)*(b-2)+(0,);T=(a-1,)+(1,)*(b-1)
   # S and T differ in exactly one row width one unit in each direction.
   dif=[(r+1,S[r]-T[r]) for r in range(b) if S[r]!=T[r]]
   assert dif==[(1,1),(b,-1)]
   assert S[0]==a and S[-1]==0 and T[0]==a-1 and T[-1]==1
   C=nested_slots((0,)*b,S);B=nested_slots((0,)*a,trans(T,a))
   assert len(C)-1==b-1 and len(B)-1==a-1
   for path in [C,B]:
    E=[interval(A,D) for A,D in zip(path,path[1:])]
    assert all(E[i][1]<=E[i+1][0] for i in range(len(E)-1))
    turn+=max(0,len(E)-1)
   n+=1
 return {"dimension_pairs":n,"interval_turn_checks":turn}
def actual(P,a,b,st,relaxed=False):
 U,Cs=ranks(P);_,_,_,v,M=scan(P)
 assert max(map(max,U))<=a and max(v[i]+M[i] for i in range(len(P)))<=b and max(M)<=1
 if not relaxed:
  assert max(map(max,Cs))<=b+1 and max(U[i][j]+Cs[i][j] for i,j in combinations(range(len(P)),2))<=a+b
 O,E,F=outgoing_B(P,a);R=[rows(d,b) for d in O];G=defaultdict(list)
 for i,d in enumerate(R):G[d].append(i)
 S=(a,)+(1,)*(b-2)+(0,);T=(a-1,)+(1,)*(b-1)
 cp=nested_slots((0,)*b,S);cu=[rows(x,b) for x in nested_slots((0,)*a,trans(T,a))]
 rec=G.get((0,)*b,[])
 if len(rec)<1:return
 r1=rec[0];r3=rec[-1]
 cs=all(d in G for d in cp);ct=all(d in G for d in cu)
 if cs:
  A=[G[d][0] for d in cp[:-1]]+[r1]
  assert all(i<j and P[i][1]<P[j][1] for i,j in zip(A,A[1:]))
  assert all(o(P[i],P[j],P[k])<0 for i,j,k in zip(A,A[1:],A[2:]))
  st["actual_cap_paths"]+=1
 if ct:
  B=[G[d][0] for d in cu[:-1]]+[r3]
  assert all(i<j and P[i][1]<P[j][1] for i,j in zip(B,B[1:]))
  assert all(o(P[i],P[j],P[k])>0 for i,j,k in zip(B,B[1:],B[2:]))
  st["actual_cup_paths"]+=1
 if cs and ct:
  st["both_paths"]+=1
  s=A[0];t=B[0]
  if s<t:
   if P[s][1]<P[t][1]:assert E[s][t]==a and F[s][t]==1
   B=[s]+B
   assert all(o(P[i],P[j],P[k])>0 for i,j,k in zip(B,B[1:],B[2:]))
   st["prepended_cup"]+=1
   if len(rec)>=3:
    A=A+rec[1:]
    assert all(o(P[i],P[j],P[k])<0 for i,j,k in zip(A,A[1:],A[2:]))
    assert not set(A[1:-1])&set(B[1:-1])
    assert len(A)+len(B)-2>=a+b+1
    assert U[s][r3]+Cs[s][r3]>=a+b+1
    st["forced_convex"]+=1
    assert relaxed
  else:
   assert t<s and P[t][1]<P[s][1] and E[t][s]==1 and F[t][s]==b
   A=[t]+A;assert all(o(P[i],P[j],P[k])<0 for i,j,k in zip(A,A[1:],A[2:]))
   st["prepended_cap"]+=1
   if len(rec)>=3:
    A=A+rec[1:]
    assert all(o(P[i],P[j],P[k])<0 for i,j,k in zip(A,A[1:],A[2:]))
    assert len(A)-1>=b+2
    assert max(map(max,Cs))>=b+2
    st["forced_cap"]+=1
    assert relaxed
def main():
 st=defaultdict(int);r=Random(129875)
 for _ in range(6000):
  n=r.randrange(4,15);P=list(enumerate(r.sample(range(100000),n)))
  if any(o(*w)==0 for w in combinations(P,3)):continue
  _,_,_,v,M=scan(P)
  if max(M)>1:continue
  U,Cs=ranks(P);a=max(map(max,U));b=max(max(v[i]+M[i] for i in range(n)),max(map(max,Cs))-1,max(U[i][j]+Cs[i][j] for i,j in combinations(range(n),2))-a)
  if min(a,b)<2:continue
  actual(P,a,b,st);st["actual_stocks"]+=1
 P=[(0,19),(2,-10),(4,20),(8,60),(10,50),(12,30)]
 assert all(o(*w)!=0 for w in combinations(P,3))
 ex=defaultdict(int);actual(P,2,2,ex,True);assert ex["forced_convex"]==1
 print(json.dumps({"structural":verify_struct(),"actual":dict(st),"relaxed_control":dict(ex)},sort_keys=True))
if __name__=="__main__":main()
