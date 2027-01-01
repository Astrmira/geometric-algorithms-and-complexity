from random import Random
from fractions import Fraction as Q
from itertools import combinations
from math import comb
def orient(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def ranks(P):
 n=len(P);U=[[0]*n for _ in P];C=[[0]*n for _ in P]
 for a in range(n):
  u=[[0]*n for _ in P];c=[[0]*n for _ in P]
  for j in range(a+1,n):
   u[a][j]=c[a][j]=1
   for i in range(a+1,j):
    for h in range(a,i):
     z=orient(P[h],P[i],P[j])
     if z>0 and u[h][i]:u[i][j]=max(u[i][j],u[h][i]+1)
     if z<0 and c[h][i]:c[i][j]=max(c[i][j],c[h][i]+1)
   U[a][j]=max(row[j] for row in u);C[a][j]=max(row[j] for row in c)
 return U,C
def scan(P):
 n=len(P);u=[0]*n;v=[0]*n;w=['']*n
 for i,j in sorted(combinations(range(n),2),key=lambda ij:Q(P[ij[1]][1]-P[ij[0]][1],P[ij[1]][0]-P[ij[0]][0])):
  a=max(u[j],u[i]+1);b=max(v[i],v[j]+1)
  w[j]+='1'*(a-u[j]);w[i]+='0'*(b-v[i]);u[j]=a;v[i]=b
 return w,u,v
def pads(n,a):
 if not 0<=a<=n:return
 for I in combinations(range(n),a):
  w=['0']*n
  for i in I:w[i]='1'
  yield ''.join(w)
def check(E,F,w,N,A):
 C=[];V={}
 for i,(e,f,s) in enumerate(zip(E[:-1],F[:-1],w[:-1])):
  t=e+f-2
  ee=e-s.count('1');ff=f-s.count('0')
  internal=list(pads(ee+ff,ee))
  for W in pads(N-t,A-e):
   key=(i,W);C.append(key)
   V[key]=set()
   for p in internal:
    S=s+p+W
    assert len(S)==N+2 and S.count('1')==A
    for k,bb in enumerate(S):
     if bb=='0':V[key].add(S[:k]+S[k+1:])
 M={}
 def augment(S,seen):
  for q in V[S]:
   if q in seen:continue
   seen.add(q)
   if q not in M or augment(M[q],seen):M[q]=S;return True
  return False
 for S in sorted(C,key=lambda p:len(V[p])):
  if not augment(S,set()):return False,(C,V,M)
 return True,None

from collections import defaultdict
import json

def legal(P,D,E,F):
 U,C=ranks(P);n=len(P)
 assert all(orient(*q)!=0 for q in combinations(P,3))
 assert all(E[i]>=max(U[h][i] for h in range(n)) and F[i]>=max(C[i]) and E[i]+F[i]>=D for i in range(n))
 assert all(F[i]+E[j]>=D+U[i][j]+C[i][j]-1 for i,j in combinations(range(n),2))
 return U,C
def Dmin(P,t):
 U,C=ranks(P);n=len(P);E=[]
 for i in range(n):
  E.append(max([max(U[h][i] for h in range(n))]+[E[h]+U[h][i]+C[h][i]-1-t[h] for h in range(i)]))
 return max([0]+[E[i]+max(C[i])-t[i] for i in range(n)])
def Rscan(P):
 n=len(P)-1;R=[Q(P[i][1]-P[-1][1],P[i][0]-P[-1][0]) for i in range(n)]
 a=[0]*n;b=[0]*n;w=['']*n
 for i,j in sorted(combinations(range(n),2),key=lambda ij:Q(P[ij[1]][1]-P[ij[0]][1],P[ij[1]][0]-P[ij[0]][0])):
  if R[i]<R[j]:continue
  x=max(0,a[i]+1-a[j]);y=max(0,b[j]+1-b[i])
  a[j]+=x;b[i]+=y;w[j]+='0'*x;w[i]+='1'*y
 return a,b,w,R
def binom(n,k):return comb(n,k) if 0<=k<=n else 0
def branch_profiles(E,F,a,b,w,D):
 n=len(w);e=[E[i]-a[i] for i in range(n)];f=[F[i]-D+1-b[i] for i in range(n)]
 L=[x+y for x,y in zip(e,f)];assert min(e+f)>=0
 mass=True;mono=True;graded=True
 for j,W in enumerate(w):
  I=[i for i,s in enumerate(w) if W.startswith(s)]
  if sum(Q(1,2**L[i]) for i in I)>1:mass=False
  if any(len(w[i])<len(W) and L[i]>L[j] for i in I):mono=False
  if any(sum(binom(T-L[i],A-e[i]) for i in I if L[i]<=T)>binom(T,A)
         for T in range(max(L[i] for i in I)+1) for A in range(T+1)):graded=False
 return mass,mono,graded,e,f,L
def auxiliary(w,e,f,L,graded=False):
 n=len(w);out=[None]*n;B=2**max(L)
 def rec(I,depth,prior):
  equals=sorted((i for i in I if len(w[i])==depth),key=lambda i:L[i])
  if graded:
   state=list(prior)
   for i in equals:
    for s in pads(L[i],f[i]): # one=V, zero=H
     if not any(s.startswith(q) for q in state):
      out[i]=s;state.append(s);break
    else:raise AssertionError("graded greedy")
  else:
   state=list(prior)
   for i in equals:
    req=B//(2**L[i])
    start,size=min((p for p in state if p[1]>=req),key=lambda x:x[1])
    state.remove((start,size))
    while size>req:
     size//=2;state.append((start+size,size))
    assert len(set(size for _,size in state))==len(state)
    assert start%req==0
    out[i]=format(start//req,'0'+str(L[i])+'b') if L[i] else ''
  for k in '01':
   J=[i for i in I if len(w[i])>depth and w[i][depth]==k]
   if J:rec(J,depth+1,state)
 rec(list(range(n)),0,[] if graded else [(0,B)])
 assert all(s is not None for s in out)
 for i,j in combinations(range(n),2):
  if w[i].startswith(w[j]) or w[j].startswith(w[i]):
   assert not out[i].startswith(out[j]) and not out[j].startswith(out[i])
 return out
def flatten(w,v):
 n=len(w);out=[None]*n
 def rec(I,x,y,s):
  if len(I)==1:
   i=I[0];out[i]=s+w[i][x:]+v[i][y:];return
  if all(len(w[i])>x for i in I):
   for k in '01':
    J=[i for i in I if w[i][x]==k]
    if J:rec(J,x+1,y,s+k)
  else:
   assert all(len(v[i])>y for i in I)
   for k in '01':
    J=[i for i in I if v[i][y]==k]
    if J:rec(J,x,y+1,s+k)
 rec(list(range(n)),0,0,'')
 assert all(not out[i].startswith(out[j]) and not out[j].startswith(out[i]) for i,j in combinations(range(n),2))
 return out

def main():
 report={}
 # Unique zero and removal not enough to drop budget.
 P=list(enumerate([7987,12628,85813,53801,45447]));E=[0,1,2,4,2];F=[3,2,2,1,0];t=[e+f-2 for e,f in zip(E,F)]
 legal(P,2,E,F);assert t==[1,1,2,3,0] and Dmin(P[:-1],t[:-1])==2
 report["no_budget_drop"]={"t":t,"old_D":2}
 # Unique zero and fractional D0 decomposition impossible.
 P=list(enumerate([21175,85613,99325,56833,54602,45371]));E=[0,1,1,3,2,2];F=[3,3,2,2,1,0]
 t=[e+f-2 for e,f in zip(E,F)];legal(P,2,E,F)
 good=[]
 for k in range(6):
  for I in combinations(range(5),k):
   if Dmin([P[i] for i in I],[t[i] for i in I])==0:good.append(I)
 assert good==[I for k in range(3) for I in combinations(range(5),k)]
 report["fractional_cover"]={"t":t,"mass":str(sum(Q(1,2**q) for q in t)),
                             "D0_subsets_by_size":[1,5,10,0,0,0],"dual":"5/2"}
 # Exact one-V deletion obstruction, all internal padding orders allowed.
 P=list(enumerate([60877,46937,11697,14501,6169]));E=[2,1,3,3,2];F=[2,2,2,1,0];t=[e+f-2 for e,f in zip(E,F)]
 legal(P,2,E,F);w,u,v=scan(P);assert w==['00','01','100','101','11']
 ok,(J,V,M)=check(E,F,w,3,3);assert not ok
 assert J==[(0,'1'),(1,'11'),(2,''),(3,'0')]
 assert [sorted(V[j]) for j in J]==[['0111'],['0111','1011'],['1011'],['1011','1110']]
 report["adaptive_deletion"]={"words":w,"t":t,"copies":[list(j) for j in J],
                              "neighbors":[sorted(V[j]) for j in J],"capacity":4}
 # Word-only failure even with one adjacent swap after deleting a zero.
 S=[]
 for w in pads(12,7):
  if not w.startswith("11") and w[:6].count("1")<=3:S.append(w)
 T=set()
 for s in S:
  for k,b in enumerate(s):
   if b!='0':continue
   q=s[:k]+s[k+1:];T.add(q)
   T.update(q[:j]+q[j+1]+q[j]+q[j+2:] for j in range(10) if q[j]!=q[j+1])
 assert len(S)==330 and len(T)<=325 and all(v[:6].count("1")<=5 for v in T)
 report["abstract_swap"]={"source":len(S),"neighbors":len(T),"bound":325,"capacity":comb(11,7)}
 # Fixed negative-phase laminar certificate not universal.
 P=list(enumerate([-67359,44508,4605,47147,19713,37283,30053,45293,79552,9992]))
 E=[2,2,1,2,3,3,2,3,5,2];F=[4,4,3,3,3,3,2,2,1,0]
 legal(P,2,E,F);a,b,w,R=Rscan(P)
 mass,mono,gr,e,f,L=branch_profiles(E,F,a,b,w,2)
 assert not mass and w[1]==w[2]=='110' and (L[1],L[2])==(2,0)
 report["negative_phase_counter"]={"words":w,"residual_lengths":L,"overfull":"5/4"}
 # Abstract branchwise graded sufficiency fails without monotone lengths.
 w=['','0','1'];e=[1,1,0];f=[1,0,1];L=[2,1,1]
 assert all(sum(binom(T-L[i],A-e[i]) for i in I if L[i]<=T)<=binom(T,A)
            for I in ([0,1],[0,2]) for T in range(3) for A in range(T+1))
 assert not any(all(not p.startswith(q) for q in ('0','1')) for p in ('01','10'))
 report["abstract_nonmonotone"]={"words":w,"counts":[[a,b] for a,b in zip(e,f)],"branches_pass":True,"global_impossible":True}
 # Reproducible random actual controls, build both certificates literally.
 rng=Random(712923);stats=defaultdict(int)
 for z in range(1600):
  n=rng.randrange(5,11);P=list(enumerate(rng.sample(range(-100000,100001),n)))
  if any(orient(*q)==0 for q in combinations(P,3)):continue
  w0,u,v=scan(P)
  if u[-1]>2:continue
  U,C=ranks(P);a,b,w,R=Rscan(P)
  for tr in range(5):
   D=rng.randrange(2,6)
   E=[u[i]+rng.randrange(0,3) for i in range(n-1)]+[2]
   F=[max([v[i],D-E[i]]+[D+U[i][j]+C[i][j]-1-E[j] for j in range(i+1,n)]) for i in range(n-1)]+[D-2]
   # For D>2 this is leading width two, not necessarily full D target.
   legal(P,D,E,F)
   t=[e+f-D for e,f in zip(E,F)]
   if min(t[:-1])<=0:continue
   mass,mono,gr,e,f,L=branch_profiles(E,F,a,b,w,D);stats["tables"]+=1
   for i,j in combinations(range(n-1),2):
    if w[i].startswith(w[j]) or w[j].startswith(w[i]):assert R[i]<R[j]
   if mass:
    V=auxiliary(w,e,f,L);stats["mass_certs"]+=1
    assert sum(Q(1,2**(len(w[i])+len(V[i]))) for i in range(n-1))<=1
   if gr and mono:
    V=auxiliary(w,e,f,L,True);Z=flatten(w,V);stats["graded_certs"]+=1
    assert all(s.count('0')==E[i] and s.count('1')==F[i]-D+1 for i,s in enumerate(Z))
    T=max(t[:-1])+1
    for A in range(T+1):
     assert sum(binom(T-len(s),A-s.count('0')) for s in Z)<=binom(T,A)
     stats["coefficient_checks"]+=1
 report["controls"]=dict(stats)
 print(json.dumps(report,indent=2,sort_keys=True))
if __name__=="__main__":main()
