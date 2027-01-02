import itertools as it
import json
from collections import deque
R={"grids":0,"boundary_two_cuts":0,"boundary_strong_cuts":0,"boundary_nonstrong_cuts":0,"closure_double_checks":0,"exceptional_unreachable_rows":0,"middle_parent_checks":0,"reduced_two_cuts":0,"reduced_reachability_pairs":0,"hall_cut_hole_checks":0,"negative_inputs":0,"negative_neighbors":0}
def words(n,k):
    for I in it.combinations(range(n),k):
        I=set(I);yield ''.join('H' if j in I else 'V' for j in range(n))
def deck(x):
    return {''.join(c for k,c in enumerate(x) if k!=i and k!=j) for i,j in it.combinations(range(len(x)),2)}
def bfs(G,starts,Z):
    P=set(starts)-Z;Q=deque(P)
    while Q:
        for w in G[Q.popleft()]:
            if w not in Z and w not in P:
                P.add(w);Q.append(w)
    return P
def reverse(G):
    J={u:set() for u in G}
    for u in G:
        for v in G[u]:J[v].add(u)
    return J
def strong(G,J,Z):
    U=set(G)-Z;root=min(U)
    return bfs(G,{root},Z)==U==bfs(J,{root},Z)
def bank(p,q):
    L=p+q-2;U={w for k in (p-2,p-1,p) for w in words(L,k)}
    W=list(words(L+2,p));P={u:[] for u in U};D={w:deck(w) for w in W}
    for w in W:P[w[1:-1]].append(w)
    B={u for u in U if u.count('H')!=p-1};M=U-B
    G={u:D[P[u][0]]&B for u in B}
    return U,W,P,D,B,M,G
def gaps(w):return tuple(map(len,w.split('H')))
def check_boundary(p,q):
    U,W,P,D,B,M,G=bank(p,q);J=reverse(G)
    DD={u:set().union(*(D[w]&B for w in P[u])) for u in M}
    R["grids"]+=1
    for u in M:
        assert len(DD[u]&{v for v in B if v.count('H')==p})>=2
        assert len(DD[u]&{v for v in B if v.count('H')==p-2})>=2
        assert sum(u in D[P[v][0]] for v in B)>=(5 if p==3 else 3)
        R["middle_parent_checks"]+=1
    for a,b in it.combinations(sorted(B),2):
        Z={a,b};R["boundary_two_cuts"]+=1
        if strong(G,J,Z):
            R["boundary_strong_cuts"]+=1
            continue
        R["boundary_nonstrong_cuts"]+=1
        for u,S in DD.items():
            A=bfs(G,S,Z);bad=B-Z-A
            if p>=4:
                assert not bad,(p,q,Z,u,bad)
            elif bad:
                za,zb=sorted((a,b),key=gaps)
                assert za.count('H')==zb.count('H')==3
                ga,gb=gaps(za),gaps(zb)
                assert ga[0]==ga[3]==gb[0]==gb[3]==0 and gb[1]==ga[1]+1
                expected={(1,ga[1],gb[2],0),(0,ga[1],gb[2],1)}
                assert all(v.count('H')==3 and gaps(v) in expected for v in bad)
                R["exceptional_unreachable_rows"]+=len(bad)
            assert all(sum(m in D[P[v][0]] for v in A)>=1 for m in M)
            R["closure_double_checks"]+=1
for q in range(4,9):check_boundary(3,q)
for p,q in [(4,4),(4,5),(4,6),(5,5)]:check_boundary(p,q)
# Two-forbidden reduced operation theorem, independent of larger boundary graph.
for p in range(4,7):
  for q in range(4,7):
    C=set(words(p+q-2,p-2));T={}
    for s in C:
        A={s};hh=[i for i,c in enumerate(s) if c=='H'];vv=[i for i,c in enumerate(s) if c=='V']
        for i in hh:
            t=s[:i]+s[i+1:];A.update(('H'+t,t+'H'))
        for i,j in it.combinations(vv,2):
            t=s[:i]+s[i+1:j]+s[j+1:];A.add('V'+t+'V')
        T[s]=A
    J=reverse(T)
    for a,b in it.combinations(sorted(s for s in C if s[0]==s[-1]=='V'),2):
        assert strong(T,J,{a,b}),(p,q,a,b)
        R["reduced_two_cuts"]+=1;R["reduced_reachability_pairs"]+=(len(C)-2)**2
# Independent necessary and sufficient primary closure for each specified cut Z
# and missing output h: repeatedly remove a primary class if no preimage is legal.
for p,q in [(3,3),(3,4),(3,5),(4,4)]:
    U,W,P,D,B,M,G=bank(p,q);U=sorted(U);ix={u:i for i,u in enumerate(U)}
    mask=lambda S:sum(1<<ix[u] for u in S)
    PP=[[(mask(D[w]),w) for w in P[u]] for u in U];full=(1<<len(U))-1
    for i,j in it.combinations(range(len(U)),2):
        Z=(1<<i)|(1<<j)
        for h in range(len(U)):
            if Z>>h&1:continue
            S=full^Z^(1<<h)
            while True:
                allowed=S|Z;deleted=0;doubles=0
                for k,P0 in enumerate(PP):
                    if not S>>k&1:continue
                    c=sum((ds&~allowed)==0 for ds,w in P0)
                    if not c:deleted|=1<<k
                    elif c==2:doubles+=1
                if not deleted:break
                S^=deleted
            if p>=4 or q==3 or U[h] in M or U[i] in M or U[j] in M:
                assert doubles<3,(p,q,U[i],U[j],U[h],doubles)
            R["hall_cut_hole_checks"]+=1
# Concrete p=3,q=6 abstract counter: 62 inputs, 61 neighbors, no missing middle.
p,q=3,6
U,W,P,D,B,M,G=bank(p,q)
Z={'HHVVVVH','HVHVVVH'};F={'VHHVVVH','HHVVVHV'}
dou={'VHVVHVV','VVHVHVV','VVHVVHV'}
A=[]
for u in sorted(U-Z-F):
    ps=sorted(w for w in P[u] if not D[w]&F)
    assert ps
    A.append(ps[0])
    if u in dou:
        assert len(ps)==2;A.append(ps[1])
N=set().union(*(D[w] for w in A));primary={w[1:-1] for w in A}
assert len(U)==63 and len(A)==len(set(A))==62 and len(N)==61
assert U-N==F and U-primary==Z|F and M<=primary
assert len(A)-len(primary)==3
R["negative_inputs"]=len(A);R["negative_neighbors"]=len(N)
print(json.dumps(R,sort_keys=True,separators=(',',':')))
