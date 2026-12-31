
from fractions import Fraction as F
from itertools import combinations
from math import gcd,lcm
from collections import Counter
import json,sys
def det(M):
    a=[list(row) for row in M]; n=len(a); s=1; q=1
    for i in range(n-1):
        j=next((j for j in range(i,n) if a[j][i]),None)
        if j is None:return 0
        if j!=i:a[i],a[j]=a[j],a[i];s=-s
        p=a[i][i]
        for j in range(i+1,n):
            for k in range(i+1,n):
                t=a[j][k]*p-a[j][i]*a[i][k]
                assert t%q==0
                a[j][k]=t//q
            a[j][i]=0
        q=p
    return s*a[-1][-1]
def sign(x):return (x>0)-(x<0)
def solve(P):
    n=len(P);P=[[F(x) for x in p] for p in P]; C=[tuple([F(1)]+p+[sum(x*x for x in p)]) for p in P]
    Y=[]
    for c in C:
        den=lcm(*[x.denominator for x in c]);Y.append([int(x*den) for x in c])
    assert all(det([Y[i][:4] for i in J]) for J in combinations(range(n),4))
    D={J:sign(det([Y[i] for i in J])) for J in combinations(range(n),5)}
    assert set(D.values())=={-1,1}
    U=set(combinations(range(n),3)); R2=[]
    for J in combinations(range(n),6):
        A=tuple(j for i,j in enumerate(J) if (-1)**i*D[J[:i]+J[i+1:]]>0);B=tuple(j for j in J if j not in A)
        assert min(len(A),len(B))>=2
        if len(A)==3: U.discard(A);U.discard(B)
        else:R2.append((A,B) if len(A)==2 else (B,A))
    pair_depth=Counter(p for p,q in R2)
    dist=Counter(sum(bool(pair_depth[E]) for E in combinations(A,2)) for A in U)
    graphs=[]; deg=Counter()
    for A in U:deg.update(combinations(A,2))
    for u,v in combinations(range(n),2):
        V=[i for i in range(n) if i!=u and i!=v]
        E=[(a,b) for a,b in combinations(V,2) if tuple(sorted((a,b,u))) in U and tuple(sorted((a,b,v))) in U]
        graphs.append([u,v,E])
    assert sum(len(E) for u,v,E in graphs)==sum(d*(d-1)//2 for d in deg.values())
    return dict(allThreeMissing=[sorted(A) for A in sorted(U) if all(pair_depth[E] for E in combinations(A,2))],U=len(U),degreeDist=sorted(Counter(deg.values()).items()),missingPairDist=sorted(dist.items()),graphs=graphs,graphEdges=sorted(Counter(len(E) for _,_,E in graphs).items()),dual=sum(len(E) for _,_,E in graphs))

from itertools import combinations
from collections import Counter,defaultdict,deque
import json,sys
def key(a,b):return (a,b) if a<b else (b,a)
def blocks(V,E):
    adj={v:set() for v in V}
    for x,y in E:adj[x].add(y);adj[y].add(x)
    idx={};low={};S=[];B=[];tick=0
    def dfs(u,p):
        nonlocal tick
        idx[u]=low[u]=tick;tick+=1
        for v in sorted(adj[u]):
            if v==p:continue
            if v not in idx:
                S.append(key(u,v));dfs(v,u);low[u]=min(low[u],low[v])
                if low[v]>=idx[u]:
                    x=None;C=[]
                    while x!=key(u,v):
                        x=S.pop();C.append(x)
                    B.append(C)
            elif idx[v]<idx[u]:
                low[u]=min(low[u],idx[v]);S.append(key(u,v))
    for v in V:
        if v not in idx:dfs(v,None);assert not S
    return B
def get_path(adj,u,v,allow):
    Q=deque([u]);prev={u:None}
    while Q:
        x=Q.popleft()
        if x==v:
            P=[v]
            while prev[P[-1]] is not None:P.append(prev[P[-1]])
            return P[::-1]
        for y in sorted(adj[x]):
            if y in allow and y not in prev:prev[y]=x;Q.append(y)
    return None
def planar_block(E):
    E=set(E);V=set(x for e in E for x in e)
    if len(E)<=1:return True,0
    if len(E)>3*len(V)-6:return False,0
    adj={v:set() for v in V}
    for x,y in E:adj[x].add(y);adj[y].add(x)
    e=min(E);a,b=e
    adj[a].remove(b);adj[b].remove(a)
    C=get_path(adj,a,b,V);assert C and len(C)>=3
    adj[a].add(b);adj[b].add(a)
    he=set(key(x,y) for x,y in zip(C,C[1:]+C[:1]))
    visits=0
    def search(H,HE,faces):
        nonlocal visits
        visits+=1
        if HE==E:
            assert H==V
            directed=Counter((x,y) for F in faces for x,y in zip(F,F[1:]+F[:1]))
            assert directed==Counter((x,y) for a,b in E for x,y in [(a,b),(b,a)])
            assert len(V)-len(E)+len(faces)==2
            # Vertex rotations also must be a single cyclic order at every vertex.
            nxt={v:{} for v in V}
            for F in faces:
                for i,v in enumerate(F):
                    nxt[v][F[i-1]]=F[(i+1)%len(F)]
            for v,M in nxt.items():
                assert set(M)==set(M.values())==adj[v]
                z=min(M);cur=M[z];seen={z}
                while cur not in seen:seen.add(cur);cur=M[cur]
                assert cur==z and seen==adj[v]
            return True
        Fs=[set(F) for F in faces]
        bridges=[]
        for x,y in E-HE:
            if x in H and y in H:
                att={x,y};options=[i for i,F in enumerate(Fs) if att<=F]
                bridges.append((len(options),sorted(att),set(),[x,y],options))
        todo=V-H
        while todo:
            x=min(todo);W={x};todo.remove(x);q=[x];att=set()
            while q:
                z=q.pop()
                for y in adj[z]:
                    if y in H:att.add(y)
                    elif y in todo:todo.remove(y);W.add(y);q.append(y)
            assert len(att)>=2
            u,v=sorted(att)[:2]
            P=get_path(adj,u,v,W|{u,v})
            # A direct chord may occur even though chosen bridge has interior.
            # Force first edge into W.
            if len(P)==2:
                z=min(adj[u]&W);P=[u]+get_path(adj,z,v,W|{v})
            assert len(P)>=3 and set(P[1:-1])<=W
            options=[i for i,F in enumerate(Fs) if att<=F]
            bridges.append((len(options),sorted(att),W,P,options))
        assert bridges
        k,att,W,P,options=min(bridges,key=lambda z:(z[0],len(z[2]),z[1]))
        if not k:return False
        PE={key(x,y) for x,y in zip(P,P[1:])};assert PE<=E-HE
        u,v=P[0],P[-1]
        for i in options:
            F=faces[i];j=F.index(u);F=F[j:]+F[:j];l=F.index(v)
            G=F[:l+1]+P[-2:0:-1]
            J=F[l:]+[u]+P[1:-1]
            assert len(G)==len(set(G)) and len(J)==len(set(J))
            assert len(G)>=3 and len(J)>=3
            if search(H|set(P),HE|PE,faces[:i]+faces[i+1:]+[G,J]):return True
        return False
    return search(set(C),he,[C,C[::-1]]),visits
def planar(V,E):
    B=blocks(V,E);visits=0
    for C in B:
        ok,t=planar_block(C);visits+=t
        if not ok:return False,visits
    return True,visits

R={}
with open(sys.argv[1] if len(sys.argv)>1 else 'input.json') as f:I=json.load(f)
for stock in I['stocks']:R[stock['id']]=solve(stock['P'])
D={}
for id,B in R.items():
 n=1+max(max(u,v) for u,v,_ in B['graphs'])
 m=n-2; Emax=m*(3*m-9)//(m-2)
 out=Counter();whole=[];dh=Counter()
 for u,v,edges in B['graphs']:
  V=[i for i in range(n) if i not in {u,v}]
  assert len(edges)<=Emax
  deg=Counter(x for e in edges for x in e);dh[min(deg[x] for x in V)]+=1
  ok,t=planar(V,edges);out['whole']+=1;out['embedding_states_whole']+=t
  if not ok:whole.append([u,v,edges,t])
  for w in V:
   F=[(x,y) for x,y in edges if w!=x and w!=y]
   assert len(F)<=3*(m-1)-6
   ok,t=planar([i for i in V if i!=w],F)
   out['deletions']+=1
   assert ok,(id,u,v,w,edges)
   out['embedding_states_deleted']+=t
 # Jensen integer form: (6 U - C(n,2))^2 <= C(n,2)^2 (1+8 Emax)
 v2=n*(n-1)//2
 if 6*B['U']>=v2:assert (6*B['U']-v2)**2 <= v2*v2*(1+8*Emax)
 if id in {'seven_common_link_K5','eight_common_link_sharp13','nine_common_link_sharp16'}:
  uv={'seven_common_link_K5':(0,4),'eight_common_link_sharp13':(1,6),'nine_common_link_sharp16':(4,8)}[id]
  E=next(E for u,v,E in B['graphs'] if (u,v)==uv)
  assert len(E)==Emax
  V=set(range(n))-set(uv); dg=Counter(x for e in E for x in e)
  if n==7:assert len(E)==10
  else:
   hubs={x for x in V if dg[x]==m-1};ring=V-hubs
   assert len(hubs)==2 and all(sum(x in e and set(e)<=ring for e in E)==2 for x in ring)
   todo={min(ring)};seen=set()
   while todo:
    x=todo.pop();seen.add(x)
    todo.update(y for y in ring-seen if key(x,y) in E)
   assert seen==ring
  if n==8:assert [2,4,6] in B['allThreeMissing']
 D[id]=dict({k:v for k,v in B.items() if k!='graphs'},n=n,Emax=Emax,minDegreeHist=sorted(dh.items()),**out,whole_nonplanar=whole)
print(json.dumps(D,sort_keys=True,separators=(',',':')))
