"""One predeclared n120 exact5 balanced source; no target, no seed tuning.
Actual mixed request bank, auxiliary NAE gauge, all compatible alternatives,
one anchor overcount maxclosure and physical pruning.
"""
from collections import Counter,defaultdict,deque
from fractions import Fraction as Q
from random import Random
n=120;rng=Random(20261227);neg=[set(rng.sample(range(5),2)) for _ in range(n)];R=[]
for l in range(5):
 p=list(range(n));rng.shuffle(p);R.extend(tuple((v,int(l not in neg[v])) for v in p[i:i+3]) for i in range(0,n,3))
m=len(R);assert m==200 and all(len({v for v,s in r})==3 for r in R)
assert Counter(v for r in R for v,s in r)=={v:5 for v in range(n)}
assert len({tuple(sorted(r)) for r in R})==m
w=[1]*n;truth=[[v for v,s in row if w[v]==s] for row in R];inc=defaultdict(list)
for r,t in enumerate(truth):
 for v in t:inc[v].append(r)
owner={}
def aug(v,seen):
 for r in inc[v]:
  if r in seen:continue
  seen.add(r)
  if r not in owner or aug(owner[r],seen):owner[r]=v;return True
 return False
assert all(aug(v,set()) for v in range(n))
for r,t in enumerate(truth):
 if t and r not in owner:owner[r]=min(t)
base=len(owner);assert base==sum(bool(t) for t in truth)
old=defaultdict(list)
for r,g in owner.items():old[g].append(r)
# Target-independent conditional expectation for occupied-row NAE count.
tau={}
def expected():
 z=Q(0)
 for r in owner:
  a=[int(tau[v]==s) for v,s in R[r] if v in tau];free=3-len(a)
  if len(set(a))==2:z+=1
  else:z+=1-Q(2 if not a else 1,2**free)
 return z
start=expected()
for g in range(n):
 tau[g]=0;a=expected();tau[g]=1;b=expected();tau[g]=int(b>a)
assert expected()>=start==Q(3,4)*base
sigma={g:(1 if tau[g]==w[g] else -1) for g in range(n)}
# Each occupied row activation and all compatible alternatives share chi.
chi=[];y={};opts=defaultdict(list);ownS=defaultdict(list);ownO=defaultdict(list);incoming=defaultdict(list)
def var(c):i=len(chi);chi.append(c);return i
for r,row in enumerate(R):
 if r in owner:
  o=owner[r];trutho=int(tau[o]==w[o]);choices=[(v,s) for v,s in row if v!=o and int(tau[v]==s)!=trutho]
  if not choices:continue
  y[r]=var(sigma[o]);incoming[o].append(y[r])
 else:choices=list(row)
 for g,s in choices:
  same=s==w[g];sign=-1 if same else 1
  j=var(sign*sigma[g]);opts[r].append((j,g,s));assert r not in y or chi[j]==chi[y[r]]
  (ownS[g] if same else ownO[g]).append(j)
# transformed variables: original x=sign*z + 1(sign=-1).
co=[0]*len(chi);constant=base;arcs=[]
def orig_lin(j,c):
 global constant
 constant+=c*(chi[j]==-1);co[j]+=c*chi[j]
def reward_node(wt):
 j=len(co);co.append(wt);return j
for r,ls in opts.items():
 if r in y:
  for j,g,s in ls:arcs.append((j,y[r]) if chi[j]==1 else (y[r],j))
 # subtract all nonanchor requests = duplicate upper bound
 for j,g,s in ls[1:]:orig_lin(j,-1)
for g in range(n):
 I=incoming[g];P=ownS[g];O=ownO[g];k=len(old[g])
 for j in I:orig_lin(j,-1)
 for j in P:orig_lin(j,1)
 if not O:continue # hinge is nonpositive invariant due I<=k
 c=-k;terms=[]
 for j,a in [(j,1) for j in I+O]+[(j,-1) for j in P]:
  c+=a*(chi[j]==-1);terms.append((j,a*chi[j]))
 assert all(a==sigma[g] for j,a in terms)
 if sigma[g]==-1:
  constant+=c
  for j,a in terms:co[j]+=a
  c=-c;terms=[(j,-a) for j,a in terms]
 b=reward_node(c)
 for j,a in terms:
  assert a==1;z=reward_node(a);arcs.extend([(z,b),(z,j)])
S=len(co);T=S+1;G=[[] for _ in range(T+1)];inf=1+sum(abs(x) for x in co)
def add(a,b,c):
 G[a].append([b,c,len(G[b])]);G[b].append([a,0,len(G[a])-1])
for j,c in enumerate(co):
 if c>0:add(S,j,c)
 elif c<0:add(j,T,-c)
for a,b in arcs:add(a,b,inf)
flow=0
while True:
 level=[-1]*len(G);level[S]=0;q=deque([S])
 while q:
  a=q.popleft()
  for b,c,_ in G[a]:
   if c>0 and level[b]<0:level[b]=level[a]+1;q.append(b)
 if level[T]<0:break
 it=[0]*len(G)
 def dfs(a,f):
  if a==T:return f
  while it[a]<len(G[a]):
   e=G[a][it[a]];b,c,j=e
   if c and level[b]==level[a]+1:
    x=dfs(b,min(f,c))
    if x:e[1]-=x;G[b][j][1]+=x;return x
   it[a]+=1
  return 0
 while (x:=dfs(S,inf)):flow+=x
cut={S};q=deque([S])
while q:
 a=q.popleft()
 for b,c,_ in G[a]:
  if c and b not in cut:cut.add(b);q.append(b)
assert all(a not in cut or b in cut for a,b in arcs)
z=[int(i in cut) if c==1 else int(i not in cut) for i,c in enumerate(chi)]
active={r:[(g,s) for j,g,s in ls if z[j]] for r,ls in opts.items()}
cnt=defaultdict(Counter)
for r,g in owner.items():
 if r not in y or z[y[r]]==0:cnt[g][w[g]]+=1
for picks in active.values():
 for g,s in picks:cnt[g][s]+=1
raw_score=sum(max(c.values()) for c in cnt.values())
charge=sum(sum(z[j] for j,g,s in ls[1:]) for ls in opts.values())
cert=constant+sum(max(0,c) for c in co)-flow
assert raw_score-charge==cert
# Reset unnecessary activations and prune actual rows once.
providers={}
for r,g in owner.items():
 if not active.get(r):providers[r]=(g,w[g])
for r,picks in active.items():
 if picks:providers[r]=picks[0]
cnt=defaultdict(Counter)
for r,(g,s) in providers.items():
 assert (g,s) in R[r];cnt[g][s]+=1
actual_score=sum(max(c.values()) for c in cnt.values())
out=[int(cnt[v][1]>=cnt[v][0]) for v in range(n)]
bad=sum(not any(out[v]==s for v,s in row) for row in R)
assert actual_score>=cert>=base and bad<=m-actual_score
print('fixed source',n,m,'baseline bad',m-base,'NAE covered',int(expected()),'offered alternatives',sum(map(len,opts.values())),'cut certificate gain',cert-base,'actual score gain',actual_score-base,'decoded bad',bad,'duplicate charge',charge)
