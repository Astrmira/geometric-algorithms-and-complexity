from itertools import combinations_with_replacement,combinations
from collections import defaultdict
a=b=4;K=6;D=3
W=[z for z in combinations_with_replacement(range(b+1),a) if all(1<=D+z[i]-i-1 and D+z[i]-i<=K-1 for i in range(a))]
N=len(W);assert N==54
# Each path is vertices at successive integer coordinate sums.
def pverts(z):
    X=[0];Y=[D]
    for i,v in enumerate(z,1):
        while Y[-1]<D+v:X.append(X[-1]);Y.append(Y[-1]+1)
        X.append(X[-1]+1);Y.append(Y[-1])
    while Y[-1]<D+b:X.append(X[-1]);Y.append(Y[-1]+1)
    return list(zip(X,Y))
V=[pverts(z) for z in W]
def opt(x,y):
    O=[]
    for i,(u,v) in enumerate(zip(W[x],W[y]),1):
      for j in range(v+1,u+1):
        for a in range(3):
          for b in range(3,6):
            if not 2<=b-a<=4:continue
            # Actual source/target after-event vertices, gate inequalities and threshold.
            S=[t for t,(X,Y) in enumerate(V[x]) if X==i-1 and a<=X and j+D<=Y<K+a]
            T=[t for t,(X,Y) in enumerate(V[y]) if i<=X<b and Y==D+j-1 and b<=Y]
            if S and T:O.append((i,j,a,b,min(S),max(S),min(T),max(T)))
    return O
E={};O={};adj=[[] for _ in W]
for x,y in combinations(range(N),2):
    A,B=opt(x,y),opt(y,x)
    assert A or B
    if A:O[x,y]=A
    if B:O[y,x]=B
    if A and not B:E[x,y]=A;adj[x].append(y)
    if B and not A:E[y,x]=B;adj[y].append(x)
print("forced orientations",len(E),"of",N*(N-1)//2,flush=True)
def opts(e):
    if e in E:return E[e],0
    a,b=e
    if (b,a) in E:return E[b,a],1
    raise AssertionError
# adjacency now includes reverse traversals, each has true forward orientation fixed.
ad=[sorted(set(adj[i]+[j for j in range(N) if (j,i) in E])) for i in range(N)]
def times(row,rev,at_end):
    # position at shared endpoint in forward path after event
    # forward 0 source, 1 target; reversed switches.
    q=int(at_end)^rev
    return row[4+2*q],row[5+2*q]
def ordercmp(e,f):
    A,rev=opts(e);B,r2=opts(f)
    early=True;late=True
    for p in A:
        l1,h1=times(p,rev,True)
        for q in B:
            l2,h2=times(q,r2,False)
            # Gate entry/exit both nondecreasing at shared point. If one strictly
            # smaller, event order follows; if conflicting, pair options impossible.
            le=(p[2]<=q[2] and p[3]<=q[3]);ge=(p[2]>=q[2] and p[3]>=q[3])
            if not le and not ge:continue
            canearly=le and l1<=h2
            canlate=ge and l2<=h1
            early &= not canlate
            late &= not canearly
    return early,late,rev,r2
# Any actual consistent event order yields strict left iff forward-angle order
# increases for same traversal orientation, decreases for mixed orientation.
T={};H=set()
for x in range(N):
 for y in ad[x]:
    for z in ad[y]:
        if z==x:continue
        early,late,rev,r2=ordercmp((x,y),(y,z))
        if early and late:H.add(tuple(sorted((x,y,z))))
        if (rev==r2 and early) or (rev!=r2 and late):T[x,y,z]=1
        elif (rev==r2 and late) or (rev!=r2 and early):T[x,y,z]=-1
print("forced turns",len(T),"forbidden triples",len(H),flush=True)
# Compute each edge's worst union of possible right-side outer indices.
G={}
for i in range(N):
 for j in ad[i]:
    A,rev=opts((i,j));u=0
    for row in A:
        a,b=row[2:4];s=sum(1<<h for h in range(a+1,b+1))
        if rev:s^=63
        u|=s
    G[i,j]=u
# Graph of forced-left paths, union right-side masks. Any nonfull union can be
# contained in an arc missing at least one outer vertex. Need edges <= |arc|-1.
def span(mask):
    if mask==63:return 6
    for k in range(1,6):
        for i in range(6):
            v=sum(1<<((i+j)%6) for j in range(k))
            if mask&v==mask:return k
    return 0
count=0
def rec(path,mask):
    global count
    count+=1
    # For full union the local arc rule unavailable; otherwise at most span-1 edges.
    k=span(mask)
    if 0<k<6 and len(path)-1>=k:
        H.add(tuple(sorted(path)));return
    if len(path)==7:return
    if k==6:return
    x,y=path[-2:]
    for z in ad[y]:
        if z in path or T.get((x,y,z))!=1:continue
        rec(path+(z,),mask|G[y,z])
for x in range(N):
 for y in ad[x]:rec((x,y),G[x,y])
print("forced-left paths",count,"hyperedges after arc constraint",len(H),flush=True)
# same endpoint 4+3 paths all forward. Use forced T signs.
P=[defaultdict(set),defaultdict(set)]
for d,m in [(1,0),(-1,1)]:
    def rec2(path):
        if len(path)>=4:P[m][(path[0],path[-1])].add(path)
        if len(path)==5:return
        x,y=path[-2:]
        for z in adj[y]:
            if z not in path and T.get((x,y,z))==d:rec2(path+(z,))
    for x,y in E:rec2((x,y))
for e in P[0].keys()&P[1].keys():
    for x in P[0][e]:
        for y in P[1][e]:
            if len(x)+len(y)-2>K:H.add(tuple(sorted(set(x+y))))
print("all hyperedges",len(H),"sizes",{k:sum(len(e)==k for e in H) for k in set(map(len,H))},flush=True)
H=sorted(H,key=len);F=[]
for e in H:
    s=set(e)
    if not any(t<=s for t in F):F.append(s)
print("inclusion minimal",len(F),flush=True)

# Exact CNF: one Boolean per omitted path; every forced occupied configuration
# requires an omitted path. Forward count clauses exclude >=12 omitted paths.
L=[list(i+1 for i in sorted(e)) for e in sorted(F,key=lambda s:tuple(sorted(s)))]
def S(i,k):return N+i*12+k
for i in range(N):
    L.append([-(i+1),S(i,1)])
    if i:
        for k in range(1,13):L.append([-S(i-1,k),S(i,k)])
        for k in range(2,13):L.append([-(i+1),-S(i-1,k-1),S(i,k)])
L.append([-S(N-1,12)])
# Check the explicit twelve-omission witness for the finite hypergraph only.
holes=[(0,0,2,4),(0,0,3,4),(0,1,3,4),(0,1,4,4),(0,2,4,4),(1,1,1,2),(1,1,3,3),(1,2,2,2),(1,2,2,3),(2,2,2,2),(2,2,2,3),(2,3,3,3)]
S12={W.index(w) for w in holes}
assert len(S12)==12 and all(e&S12 for e in F)
# Independent DRAT replay with watched-literal propagation. The original
# clauses and every accepted addition remain semantically justified. Deleting
# an active clause is allowed. RAT fallback uses all opposite-pivot clauses.
from collections import defaultdict
import base64,zlib,hashlib,sys
class Checker:
    def __init__(self,formula):
        self.cs=[];self.active=[];self.watch=defaultdict(list);self.units=[];self.ids=defaultdict(list);self.occ=defaultdict(list)
        self.rup_count=0;self.rat_count=0;self.deleted=0;self.empty=False
        for C in formula:self.add(C)
    def add(self,C):
        # preserve pivot order, strip duplicate literals.
        C=list(dict.fromkeys(C));k=len(self.cs);self.cs.append(C);self.active.append(True)
        self.ids[tuple(sorted(C))].append(k)
        for l in C:self.occ[l].append(k)
        if len(C)==0:self.units.append(k)
        elif len(C)==1:self.units.append(k)
        else:self.watch[C[0]].append(k);self.watch[C[1]].append(k)
    def delete(self,C):
        key=tuple(sorted(set(C)));L=self.ids[key]
        while L and not self.active[L[-1]]:L.pop()
        if L:self.active[L.pop()]=False
        self.deleted+=1
    def rup(self,C):
        val={};queue=[]
        def put(l):
            v=abs(l);s=l>0
            if v in val:return val[v]==s
            val[v]=s;queue.append(l);return True
        def test(l):
            v=val.get(abs(l))
            return 0 if v is None else (1 if v==(l>0) else -1)
        for l in C:
            if not put(-l):return True
        for i in self.units:
            if not self.active[i]:continue
            A=self.cs[i]
            if not A or not put(A[0]):return True
        q=0
        while q<len(queue):
            f=-queue[q];q+=1
            L=self.watch[f];i=0
            while i<len(L):
                cid=L[i]
                if not self.active[cid]:
                    L[i]=L[-1];L.pop();continue
                A=self.cs[cid]
                if A[0]==f:A[0],A[1]=A[1],A[0]
                assert A[1]==f,(f,A[:2])
                w=A[0]
                if test(w)==1:i+=1;continue
                j=2
                while j<len(A) and test(A[j])==-1:j+=1
                if j<len(A):
                    A[1],A[j]=A[j],A[1]
                    self.watch[A[1]].append(cid)
                    L[i]=L[-1];L.pop()
                elif test(w)==-1:return True
                else:
                    if not put(w):return True
                    i+=1
        return False
    def step(self,C):
        C=list(dict.fromkeys(C))
        if self.rup(C):self.rup_count+=1
        else:
            assert C
            pivot=C[0]
            for i in self.occ[-pivot]:
                if not self.active[i]:continue
                R=set(C[1:])|{l for l in self.cs[i] if l!=-pivot}
                if any(-l in R for l in R):continue
                assert self.rup(R),("invalid RAT resolvent",C,self.cs[i])
            self.rat_count+=1
        self.add(C)
        if not C:self.empty=True
def replay(packed):
    raw=zlib.decompress(base64.b64decode(packed))
    print("proof bytes",len(raw),"sha256",hashlib.sha256(raw).hexdigest(),flush=True)
    chk=Checker(L)
    for n,line in enumerate(raw.decode().splitlines(),1):
        t=line.split();assert t and t[-1]=="0"
        if t[0]=="d":chk.delete(list(map(int,t[1:-1])))
        else:chk.step(list(map(int,t[:-1])))
        if n%10000==0:print("proof checked",n,"RUP",chk.rup_count,"RAT",chk.rat_count,flush=True)
    assert chk.empty
    print("gate holes <=11 UNSAT",len(L),"clauses",n,"proof lines","RUP",chk.rup_count,"RAT",chk.rat_count,"deletions",chk.deleted)
    print("twelve-hole finite hypergraph witness MATCH")
if __name__=="__main__":
    replay(open(sys.argv[1]).read())
