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

from collections import Counter
def word(D,a,b):
 W=[];u=0
 for d in reversed(D):
  W+='H'*(d-u);u=d;W+='V'
 return ''.join(W)+'H'*(a-u)
def row(W):
 u=0;R=[]
 for c in W:
  if c=='H':u+=1
  else:R.append(u)
 return tuple(reversed(R))
def sub(A,B):return all(a<=b for a,b in zip(A,B))
def struct():
 st=defaultdict(int)
 for a in range(2,7):
  for b in range(2,7):
   L=ideals(a,b);dv=Counter();dh=Counter();db=Counter()
   for D in L:
    W=word(D,a,b);assert row(W)==D
    I=[i for i,c in enumerate(W) if c=='H'];J=[j for j,c in enumerate(W) if c=='V']
    for j in J:
     x=row(W[:j]+W[j+1:])+(0,)
     assert sub(x,D);dv[x]+=1;st["marked_V"]+=1
    for i in I:
     x=row(W[:i]+W[i+1:]);assert sub(x,D);dh[x]+=1;st["marked_H"]+=1
     for j in J:
      Q=''.join(c for k,c in enumerate(W) if k!=i and k!=j)
      x=row(Q)+(0,);assert sub(x,D);db[x]+=1;st["marked_double"]+=1
   assert set(dv)=={d+(0,) for d in ideals(a,b-1)} and all(v==a+b for v in dv.values())
   assert set(dh)==set(ideals(a-1,b)) and all(v==a+b for v in dh.values())
   assert set(db)=={d+(0,) for d in ideals(a-1,b-1)} and all(v==(a+b)*(a+b-1) for v in db.values())
   st["dimensions"]+=1
 for a in range(2,5):
  for b in range(2,5):
   L=ideals(a,b);idx={d:i for i,d in enumerate(L)};n=len(L);allmask=(1<<n)-1
   pred=[sum(1<<j for j,p in enumerate(L) if p!=d and sub(p,d)) for d in L]
   succ=[sum(1<<j for j,p in enumerate(L) if sub(d,p)) for d in L]
   Sm=[idx[d+(0,)] for d in ideals(a-1,b-1)]
   Out=[idx[(a,)+tuple(x+1 for x in d)] for d in ideals(a-1,b-1)]
   S=[idx[d+(0,)] for d in ideals(a,b-1)];V=[idx[d] for d in ideals(a-1,b)]
   vd=[];hd=[]
   for D in L:
    W=word(D,a,b);vd.append([idx[row(W[:i]+W[i+1:])+(0,)] for i,c in enumerate(W) if c=='V'])
    hd.append([idx[row(W[:i]+W[i+1:])] for i,c in enumerate(W) if c=='H'])
   def f(inc,ex,remain):
    if not remain:
     if not inc or inc==allmask:return
     z=inc.bit_count();s=sum(inc>>i&1 for i in S);v=sum(inc>>i&1 for i in V)
     assert s*(a+b)<b*z and v*(a+b)<a*z
     slack=z-s-v
     assert slack==sum((inc>>w&1)-(inc>>d&1) for d,w in zip(Sm,Out))
     assert slack>=sum((inc>>i)&1 and not pred[i]&inc for i in Sm)>=0
     # independent marked deletion crossing count
     cross=sum(not (inc>>j&1) for i in range(n) if inc>>i&1 for j in vd[i]+hd[i])
     assert cross==(a+b)*slack
     assert sum(inc>>i&1 for i in Sm)*n <= z*len(Sm)
     st["proper_upsets"]+=1;st["deletion_crossings"]+=cross
     return
    i=(remain&-remain).bit_length()-1;UU=succ[i];DD=pred[i]|1<<i
    if not UU&ex:f(inc|UU,ex,remain&~UU)
    if not DD&inc:f(inc,ex|DD,remain&~DD)
   f(0,0,allmask)
   st["upset_dimensions"]+=1
 return dict(st)
def inject(opts):
 match={}
 def dfs(i,seen):
  for t in opts[i]:
   if t in seen:continue
   seen.add(t)
   if t not in match or dfs(match[t],seen):match[t]=i;return True
  return False
 return all(dfs(i,set()) for i in sorted(range(len(opts)),key=lambda i:len(opts[i])))
def actual(P,a,b,st):
 n=len(P);src=[i for i in range(n) if any(P[i][1]>P[j][1] for j in range(i+1,n))]
 sink=[j for j in range(n) if any(P[i][1]>P[j][1] for i in range(j))]
 if set(src)&set(sink):return
 st["BPG_stocks"]+=1
 O,_,_=outgoing_B(P,a);R=[rows(x,b) for x in O]
 isol=[i for i in range(n) if i not in src+sink]
 outer=[i for i in isol if R[i][0]==a and R[i][-1]>0]
 A=src+[i for i in isol if i not in outer and R[i][-1]==0]
 B=sink+[i for i in isol if i not in outer and R[i][-1]>0]
 assert set(A)&set(B)==set(A)&set(outer)==set(B)&set(outer)==set()
 assert len(A)+len(B)+len(outer)==n
 assert all(R[i][-1]==0 for i in A) and all(R[i][0]<a for i in B)
 assert len({R[i] for i in A})==len(A) and len({R[i] for i in B})==len(B)
 D=[tuple(x-1 for x in R[i][1:])+(0,) for i in outer]
 if any(sub(d,e) or sub(e,d) for d,e in combinations(D,2)):return
 st["outer_antichain_stocks"]+=1
 if outer:st["nonempty_outer_antichain_stocks"]+=1
 if len(outer)>1:st["multi_outer_antichain"]+=1
 N=[];AA={R[i] for i in A};BB={R[i] for i in B}
 for w,d in zip(outer,D):
  h=R[w];e=trans(d,a)
  S=gen_spine(d,h)[1:];V=[rows(t,b) for t in gen_spine(e,trans(h,a))[1:]]
  X={(0,s) for s in S if s not in AA}|{(1,t) for t in V if t not in BB}
  assert X;N.append(X)
 assert all(not x&y for x,y in combinations(N,2))
 st["distinct_outer_charges"]+=len(N)
 L=set(ideals(a,b));assert inject([[t for t in L if sub(d,t)] for d in R])
 st["actual_upward_matchings"]+=1
def main():
 st=defaultdict(int);r=Random(129875)
 for _ in range(6000):
  n=r.randrange(4,15);P=list(enumerate(r.sample(range(100000),n)))
  if any(o(*w)==0 for w in combinations(P,3)):continue
  _,_,_,v,M=scan(P)
  if max(M)>1:continue
  U,Cs=ranks(P);a=max(map(max,U));b=max(max(v[i]+M[i] for i in range(n)),max(U[i][j]+Cs[i][j] for i,j in combinations(range(n),2))-a)
  if min(a,b)<2:continue
  actual(P,a,b,st)
 print(json.dumps({"structural":struct(),"actual":dict(st)},sort_keys=True))
if __name__=="__main__":main()
