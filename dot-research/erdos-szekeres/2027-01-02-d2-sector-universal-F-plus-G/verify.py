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
def exact_params(P,A,B):
 U,Cs=ranks(P);a,b,w,v,M=scan(P)
 assert max(map(max,U))<=A and max(map(max,Cs))<=B+1
 assert max(U[i][j]+Cs[i][j] for i,j in combinations(range(len(P)),2))<=A+B
 assert max(v[i]+M[i] for i in range(len(P)))<=B and max(M)<=1
 assert all(o(*q)!=0 for q in combinations(P,3))
 return U,Cs
def check(P,A,B):
 U,Cs=exact_params(P,A,B);n=len(P)
 S,F=incoming(P,A,B);X,Y,W=fullscan(P)
 H=[i for i in range(n) if Y[i]==B+1]
 assert all(F[i][0]==Y[i] for i in range(n))
 assert all(all(c<=B for c in F[i][1:]) for i in range(n))
 assert all(all(P[j][1]>P[i][1] for j in range(i+1,n)) and X[i]<=A-1 for i in H)
 groups={}
 for i,p in enumerate(S):groups.setdefault(p,[]).append(i)
 dup=[]
 for p,I in groups.items():
  assert len(I)<=2
  if len(I)==2:
   i,j=I;assert (Y[i],Y[j])==(B,B+1) and P[i][1]>P[j][1]
   dup.append((i,j))
 assert len(set(i for pair in dup for i in pair))==2*len(dup)
 # B-only pairs cannot collide; C-edge increases cap rank.
 for i,j in combinations(range(n),2):
  if P[i][1]<P[j][1]:assert S[i]!=S[j]
  else:assert Y[j]>=Y[i]+1
 assert len(P)==len(groups)+len(dup)
 O,_,_=outgoing_B(P,A)
 L=[i for i in range(n) if Y[i]==B and any(P[i][1]>P[j][1] for j in range(i+1,n))]
 Z=[i for i in range(n) if O[i][0]<=B-1 and O[i][-1]==0 and
    all((i-j)*(P[i][1]-P[j][1])>0 for j in range(n) if j!=i)]
 assert all(O[i][0]<=B-1 and O[i][-1]==0 for i in L)
 assert all(i in L for i,j in dup) and len(set(O[i] for i in L+Z))==len(L)+len(Z)
 assert len(L)+len(Z)<=C(A+B-2,A-1)
 assert len(P)<=C(A+B,A)+len(L)<=C(A+B,A)+C(A+B-2,A-1)-len(Z)
 return H,dup,S,F
def main():
 report={}
 P=list(enumerate([64063,58231,51189,9687,82496]));H,dup,S,F=check(P,2,2)
 ok,opt,x,y,w=matching(P,2,2);assert not ok and H==[3]
 assert opt[3]=={'1100','1010','1001'} and [opt[i] for i in range(3)]==[{'1100'},{'1010'},{'1001'}]
 report["fixed_flip"]={"words":w,"outcup":x,"incap":y,"high_options":sorted(opt[3])}
 P=list(enumerate([1894,50899,10646,40476,49248,14419]));check(P,2,2)
 x,y,w=fullscan(P);J=[i for i,k in enumerate(y) if k>=2]
 assert J==[2,3,4,5] and len(J)>C(3,1)
 report["two_rows"]={"incoming_cap":y,"count":len(J),"target":C(3,1)}
 P=list(enumerate([12412,58818,96993,60158,89826,79221]));check(P,2,3)
 ok,seq=all_dir(P,2,3);assert not ok
 report["no_direction"]={"direction_ranks":seq}
 P=list(enumerate([21765,18852,15143,91356,2533,72301]));check(P,2,2)
 ok,seq=all_dir(P,2,2);assert not ok and not any(seq[i][0]<=2 and seq[i+1][1]<=2 for i in range(len(seq)-1))
 report["no_adjacent_bridge"]={"direction_ranks":seq}
 r=Random(578813);stats={"stocks":0,"vertices":0,"pair_checks":0,"high_labels":0,"duplicate_types":0,"max_dups":0,"upper_bound_checks":0}
 for z in range(8000):
  n=r.randrange(3,15);P=list(enumerate(r.sample(range(100000),n)))
  if any(o(*q)==0 for q in combinations(P,3)):continue
  aa,bb,ww,v,M=scan(P)
  if max(M)>1:continue
  U,Cs=ranks(P);A=max(map(max,U));B=max(max(v[i]+M[i] for i in range(n)),max(map(max,Cs))-1)
  K=max(U[i][j]+Cs[i][j] for i,j in combinations(range(n),2));B=max(B,K-A)
  if min(A,B)<1:continue
  H,dup,S,F=check(P,A,B)
  stats["stocks"]+=1;stats["vertices"]+=n;stats["pair_checks"]+=n*(n-1)//2
  stats["high_labels"]+=len(H);stats["duplicate_types"]+=len(dup);stats["max_dups"]=max(stats["max_dups"],len(dup))
  stats["upper_bound_checks"]+=1
 report["stats"]=stats;print(json.dumps(report,indent=2,sort_keys=True))
if __name__=="__main__":main()
