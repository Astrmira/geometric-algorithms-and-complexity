from itertools import combinations as Cmb,product,permutations
from functools import cmp_to_key,lru_cache
import collections
import sys,json
n=int(sys.argv[1]);I=range(n);E=list(Cmb(I,2));T=sorted(Cmb(I,3),key=lambda t:(t[2],t[0]));TN={t:i for i,t in enumerate(T)}
def parity(t):return sum(a>b for a,b in Cmb(t,2))%2
def ori(w,t):return (1 if (w>>TN[tuple(sorted(t))])&1 else -1)*(-1)**parity(t)
def graph(w):
 g={}
 for q in Cmb(I,4):
    z=[ori(w,t) for t in Cmb(q,3)]
    if sum(a!=b for a,b in zip(z,z[1:]))>1:return None
    a,b,c,d=q
    if z[0]==z[3]:e,f=(a,c),(b,d)
    elif z[1]!=z[2]:e,f=(a,d),(b,c)
    else:continue
    g.setdefault(e,[]).append(f);g.setdefault(f,[]).append(e)
 colors={};parts={}
 for e in g:
    if e in colors:continue
    colors[e]=0;todo=[e]
    while todo:
       u=todo.pop();parts[u]=e
       for v in g[u]:
          if v not in colors:colors[v]=1-colors[u];todo.append(v)
          elif colors[v]==colors[u]:return None
 return colors,parts
if n==6:
 closes=[[] for _ in T]
 for q in Cmb(I,4):
  idx=[TN[t] for t in Cmb(q,3)];closes[max(idx)].append(idx)
 W=set()
 def gen(i,w):
  if i==len(T):
     if graph(w) is not None:W.add(w)
     return
  for b in (0,1):
     v=w|(b<<i)
     if all(sum(((v>>a)&1)!=((v>>b)&1) for a,b in zip(J,J[1:]))<=1 for J in closes[i]):gen(i+1,v)
 gen(0,0)
 print("valid sign words",len(W),flush=True)
 reps=[];mask=(1<<len(T))-1;P=list(permutations(I))
 while W:
  w=min(W);reps.append(w);orbit=set()
  for p in P:
     v=sum((ori(w,tuple(p[i] for i in t))>0)<<j for j,t in enumerate(T))
     orbit.add(v);orbit.add(v^mask)
  W-=orbit
 print("valid orbit reps",reps,"count",len(reps))
 
else:
 reps=[33285996559,33754710031,33821818895,25769803807,30064771103,33285996575,33582743583,33586937887,25769803839,30064771135,25769803903,33586937983,33821819007,34358689934,32212254894,32648462510,32665239726,32676774062,32680968366,32748077230,32212254910,32748077310,34358690046,33806090636,33820770700,33821819276,32715571628,32732348844,32748077564,25769804287,30063723377]
 # Verify the supplied pinned representatives cover every x-ordered sign word,
 # independently of the case-state enumeration.
 W=set();closes=[[] for _ in T]
 for q in Cmb(I,4):
    idx=[TN[t] for t in Cmb(q,3)];closes[max(idx)].append((idx,q))
 def visit(i,w,g):
    if i==len(T):W.add(w);return
    for b in (0,1):
       v=w|(b<<i);H=g.copy()
       for idx,q in closes[i]:
          z=[(v>>a)&1 for a in idx]
          if sum(a!=b for a,b in zip(z,z[1:]))>1:break
          a,b0,c,d=q
          if z[0]==z[3]:e,f=(a,c),(b0,d)
          elif z[1]!=z[2]:e,f=(a,d),(b0,c)
          else:continue
          H[e]=H.get(e,())+(f,);H[f]=H.get(f,())+(e,)
       else:
          color={};ok=True
          for e in H:
             if e in color:continue
             color[e]=0;todo=[e]
             while todo:
                u=todo.pop()
                for j in H[u]:
                   if j not in color:color[j]=1-color[u];todo.append(j)
                   elif color[j]==color[u]:ok=False
          if ok:visit(i+1,v,H)
 visit(0,0,{})
 assert len(W)==2268 and set(reps)<=W
 covered=set()
 P=list(permutations(I))
 mask=(1<<len(T))-1
 for w in reps:
    for p in P:
       v=sum((ori(w,tuple(p[i] for i in t))>0)<<j for j,t in enumerate(T))
       if v in W:covered.add(v)
       if v^mask in W:covered.add(v^mask)
 assert covered==W
 print("Independent 7-master atlas",len(W),len(reps),len(covered),flush=True)
def far(w,i,j):
 z=[ori(w,(i,j,k)) for k in I if k not in (i,j)]
 return -1 if all(x>0 for x in z) else 1 if all(x<0 for x in z) else 0
def cyclic(w,i,nei):
 a=nei[0];R=[j for j in nei if j!=a]
 def half(j):return ori(w,(i,a,j))<0
 def cmp(j,k):
    if half(j)!=half(k):return 1 if half(j) else -1
    return -1 if ori(w,(i,j,k))>0 else 1
 R=[a]+sorted(R,key=cmp_to_key(cmp))
 if any(far(w,i,j) for j in R):
    starts=[r for r,j in enumerate(R) if far(w,i,j)==-1]
    if len(starts)!=1:return None
    r=starts[0];R=R[r:]+R[:r]
    if far(w,i,R[-1])!=1:return None
 return tuple(R)
def seqs(k,start,C):
 s=start;out=[]
 for t in C:
    out.append(tuple((s+j)%k for j in range(t+1)));s=(s+t)%k
 return tuple(out)

@lru_cache(None)
def signwords(w,i):
 J=[j for j in I if j!=i];out=set()
 for a in J:
    for sg in (-1,1):
       z=tuple(sg if j==a else ori(w,(i,j,a)) for j in J)
       out.add(z);out.add(tuple(-s for s in z))
 return [dict(zip(J,z)) for z in out]
def double_state_valid(w,i,P):
 for sg in signwords(w,i):
    ok=True
    for j,Ls in P.items():
       for L in Ls:
          if not L:continue
          if len(L)==2 and (1 if L==(0,1) else -1)!=sg[j]:ok=False;break
          f=far(w,i,j)
          if f:
             target=1 if f*sg[j]>0 else 0
             if L[0 if f==-1 else -1]!=target:ok=False;break
       if not ok:break
    if ok:return True
 return False
@lru_cache(None)
def states(w,i,k,A,B):
 if k==1:return [{j:((0,) if j in A else (), (0,) if j in B else ()) for j in set(A)|set(B)}]
 A=cyclic(w,i,list(A));B=cyclic(w,i,list(B))
 if A is None or B is None:return []
 hull=bool(far(w,i,A[0]))
 C0=[p for p in product(range(k),repeat=len(A)) if sum(p)==k or hull and sum(p)<k]
 C1=[p for p in product(range(k),repeat=len(B)) if sum(p)==k or hull and sum(p)<k]
 S=[]
 for a,b in product(C0,C1):
    X=seqs(k,0,a)
    for off in range(k):
       Y=seqs(k,off,b);ok=True
       for j in set(A)&set(B):
          f=far(w,i,j)
          if f and X[A.index(j)][0 if f==-1 else -1]!=Y[B.index(j)][0 if f==-1 else -1]:ok=False;break
       if ok:
          P0={j:(X[A.index(j)] if j in A else (),Y[B.index(j)] if j in B else ()) for j in set(A)|set(B)}
          if k!=2 or double_state_valid(w,i,P0):S.append(P0)
 return S
@lru_cache(None)
def consistent(k,A,B):
 D=[set() for _ in range(k)]
 for L in (A,B):
    assert len(set(L))==len(L)
    for a,b in zip(L,L[1:]):D[a].add(b)
 seen=set()
 for _ in range(k):
    Q=[i for i in range(k) if i not in seen and not any(i in D[j] for j in range(k) if j not in seen)]
    if not Q:return False
    seen.add(Q[0])
 return True
@lru_cache(None)
def paths(A,B):
 if not A or not B:return {frozenset()}
 out=set()
 def go(i,j,S):
  S=S|{(A[i],B[j])}
  if i+1==len(A) and j+1==len(B):out.add(frozenset(S));return
  if i+1<len(A):go(i+1,j,S)
  if j+1<len(B):go(i,j+1,S)
 go(0,0,set());return out
@lru_cache(None)
def compat(k,l,A,B):
 A0,A1=A;B0,B1=(tuple(reversed(L)) for L in B)
 if not consistent(k,A0,A1) or not consistent(l,B0,B1):return False
 return any(len(X|Y)==k*l for X in paths(A0,B0) for Y in paths(A1,B1))

def validwords(w,i,P):
 out=[]
 for sg in signwords(w,i):
    if all(not L or ((len(L)!=2 or (1 if L==(0,1) else -1)==sg[j]) and (not far(w,i,j) or L[0 if far(w,i,j)==-1 else -1]==int(far(w,i,j)*sg[j]>0))) for j,Ls in P.items() for L in Ls):
       out.append(sg)
 return out
def orderedpaths(A,B):
 if not A or not B:return [(frozenset(),0)]
 out=[]
 def go(i,j,S,word):
  S=S|{(A[i],B[j])}
  if i+1==len(A) and j+1==len(B):
     # +1: p switches first, -1: q first, 0: no simultaneous switches.
     out.append((frozenset(S),1 if word==(0,1) else -1 if word==(1,0) else 0));return
  if i+1<len(A):go(i+1,j,S,word+(0,))
  if j+1<len(B):go(i,j+1,S,word+(1,))
 go(0,0,set(),())
 return out
records=[];layers=0;cases=0;survive=0
for w in reps:
 H=[(i,j) for i,j in E if far(w,i,j)]
 if len(H) not in (3,4):continue
 col,parts=graph(w);roots=sorted(set(parts.values()));C=set(E)-set(col)
 for mix in product((0,1),repeat=len(roots)):
    if roots and mix[0]:continue
    X=C|{e for e in col if col[e]^mix[roots.index(parts[e])]==0}
    Y=C|{e for e in col if col[e]^mix[roots.index(parts[e])]==1}
    if len(X)!=3*n-3-len(H) or len(Y)!=3*n-3-len(H):continue
    layers+=1
    for multi in Cmb(I,8-n):
      single=[i for i in I if i not in multi];cases+=1
      if any(tuple(sorted((i,j))) not in C for i,j in Cmb(multi,2)):continue
      SS={}
      for i in multi:
         A=tuple(j for j in I if j!=i and tuple(sorted((i,j))) in X)
         B=tuple(j for j in I if j!=i and tuple(sorted((i,j))) in Y)
         S=[]
         for p in states(w,i,2,A,B):
            if all(compat(2,1,p[j],((0,) if tuple(sorted((i,j))) in X else (), (0,) if tuple(sorted((i,j))) in Y else ())) for j in single):
               for sg in validwords(w,i,p):S.append((p,sg))
         SS[i]=S
      if any(not v for v in SS.values()):continue
      num=0
      for S in product(*[SS[i] for i in multi]):
         if len(multi)==1:order=[(0,0)]
         else:
            a,b=multi;(P0,_),(P1,_)=S
            A0,A1=P0[b];B0,B1=map(lambda L:tuple(reversed(L)),P1[a])
            if not consistent(2,A0,A1) or not consistent(2,B0,B1):continue
            order=sorted(set((u,v) for U,u in orderedpaths(A0,B0) for V,v in orderedpaths(A1,B1) if len(U|V)==4))
         for o in order:
            records.append(dict(w=w,X=sorted(X),Y=sorted(Y),multi=multi,S=S,order=o));num+=1
      if num:
         survive+=1;print("case",reps.index(w),multi,"records",num)
print("layers cases survive records",layers,cases,survive,len(records))
with open(sys.argv[2],"w") as f:json.dump(records,f,sort_keys=True,indent=2)

