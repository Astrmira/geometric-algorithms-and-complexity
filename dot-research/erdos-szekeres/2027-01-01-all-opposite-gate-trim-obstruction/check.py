from itertools import combinations,combinations_with_replacement
from functools import cmp_to_key
from collections import Counter
from random import Random
rng=Random(20270101)
K=6;D=3;a=b=4
H=[(10**8,0),(5*10**7,86602540),(-5*10**7,86602540),(-10**8,0),(-5*10**7,-86602540),(5*10**7,-86602540)]
Q0=[(-8273,3156),(-742,-1104),(-6800,7695),(3630,5468),(-3033,2772),(-8982,1191),(-918,-6586),(-3730,3238),(4486,-4282),(-4080,-3478)]
Q1=Q0+[(5000,17321)]
Q2=[(-1363,9634),(-2215,-7922),(3904,229),(-1424,-7763),(-5107,-734),(3062,8559),(-7083,3887),(1388,3963),(-9180,5062),(-8079,3679),(-3046,-1243),(6352,7773),(-2733,-8778),(4901,-9320)]
def area(a,b,c):return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
W=[z for z in combinations_with_replacement(range(5),4) if all(1<=D+z[i]-i-1 and D+z[i]-i<=5 for i in range(4))]
def pverts(z):
 X=[0];Y=[D]
 for i,v in enumerate(z,1):
    while Y[-1]<D+v:X.append(X[-1]);Y.append(Y[-1]+1)
    X.append(X[-1]+1);Y.append(Y[-1])
 while Y[-1]<D+b:X.append(X[-1]);Y.append(Y[-1]+1)
 return list(zip(X,Y))
def code(V,k):
    x,y=V[k]
    if V[k+6]!=(y,x+6):return None
    w=tuple(V[j+1][0]-V[j][0] for j in range(k,k+6));t=(-x-y)%(2*K)
    B=w+tuple(1-v for v in w);c=(B+B)[t:t+K];assert sum(c)%2==0
    return c
VV=[pverts(z) for z in W]
VC=[[(k,code(V,k)) for k in range(3) if code(V,k) is not None] for V in VV]
def scan(Q):
    n=len(Q);E=[]
    for i,j in combinations(range(n),2):
        if area(Q[i],Q[j],H[0])<0:i,j=j,i
        D=[h for h in range(6) if area(Q[i],Q[j],H[h])<0]
        assert D==list(range(D[0],D[-1]+1)) and 0 not in D and 3 in D
        a,b=D[0]-1,D[-1]
        assert 0<=a<=2 and 3<=b<=5 and 2<=b-a<=4
        E.append((i,j,a,b))
    def cmp(e,f):
        i,j,*_=e;p,q,*_=f
        x,y=Q[j][0]-Q[i][0],Q[j][1]-Q[i][1]
        u,v=Q[q][0]-Q[p][0],Q[q][1]-Q[p][1]
        return -((x*v-y*u>0)-(x*v-y*u<0))
    E.sort(key=cmp_to_key(cmp));X=[0]*n;Y=[3]*n;events=[[] for _ in Q];tables=[]
    for i,j,a,b in E:
        for t in (i,j):X[t]=max(X[t],a);Y[t]=max(Y[t],b)
        X[j]=max(X[j],X[i]+1);Y[i]=max(Y[i],Y[j]+1)
        assert a<=X[i]<X[j]<b<=Y[j]<Y[i]<6+a
        events[i].append((X[i],Y[i]));events[j].append((X[j],Y[j]))
        tables.append((i,j,events[i][-1],events[j][-1],a,b))
    return events,tables
def cand(Q,verbose=False):
    ev,T=scan(Q);C=[]
    for e in ev:
        F=[(V,v) for V,v in zip(VV,VC) if set(e)<=set(V)]
        C.append({c for V,v in F for k,c in v})
        if verbose:
            print("events",e,"paths",len(F),"trim codes",len(C[-1]),"all events preserved",sum(set(e)<=set(V[k:k+7]) for V,v in F for k,c in v))
    M={}
    def dfs(i,S):
        for w in sorted(C[i]):
            if w in S:continue
            S.add(w)
            if w not in M or dfs(M[w],S):
                M[w]=i;return True
        return False
    for i in range(len(C)):
        if not dfs(i,set()):return False,len(M),[i for i,v in enumerate(C) if not v]
    return True,len(M),[]

def flexible(Q):
 n=len(Q);ev,T=scan(Q);E=[(i,j,a,b) for i,j,x,y,a,b in T]
 # all distinct path+periodic code choices
 B=[]
 for k,V in enumerate(VV):
    for codeword in sorted(set(c for s,c in VC[k])):B.append((k,codeword))
 names={};clauses=[]
 def v(*args):
    if args not in names:names[args]=len(names)+1
    return names[args]
 def add(*C):clauses.append(list(C))
 def choose(p,k):return v("choose",p,k)
 for p in range(n):
    C=[choose(p,k) for k in range(len(B))];add(*C)
    for x,y in combinations(C,2):add(-x,-y)
 for x,y in combinations(range(n),2):
    for i,(p,c) in enumerate(B):
        for j,(q,d) in enumerate(B):
            if c==d:add(-choose(x,i),-choose(y,j))
 # coordinate threshold for each event position for each endpoint p
 def R(p,e,s,t):return v("rank",p,e,s,t)
 inc=[[] for _ in Q]
 for e,(x,y,a,b) in enumerate(E):
    for p in (x,y):
        inc[p].append(e)
        for s,lo,hi in ((0,0,4),(1,3,7)):
            add(R(p,e,s,lo));add(-R(p,e,s,hi+1))
            for t in range(lo,hi+1):add(-R(p,e,s,t+1),R(p,e,s,t))
        for k,(l,c) in enumerate(B):
            V=set(VV[l])
            for i in range(5):
              for j in range(3,8):
                if (i,j) not in V:
                    add(-choose(p,k),-R(p,e,0,i),R(p,e,0,i+1),-R(p,e,1,j),R(p,e,1,j+1))
    add(R(x,e,0,a));add(-R(y,e,0,b));add(R(y,e,1,b));add(-R(x,e,1,6+a))
    for t in range(5):add(-R(x,e,0,t),R(y,e,0,t+1))
    for t in range(3,8):add(-R(y,e,1,t),R(x,e,1,t+1))
 for p,E0 in enumerate(inc):
    for e,f in zip(E0,E0[1:]):
        for s,lo,hi in ((0,0,4),(1,3,7)):
            for t in range(lo,hi+1):add(-R(p,e,s,t),R(p,f,s,t))
 return names,clauses,B,E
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

Qall=[(-1363,9634),(-1424,-7763),(-5107,-734),(3062,8559),(-7083,3887),(1388,3963),(-8079,3679),(6352,7773),(-2733,-8778),(4901,-9320),(3080,909)]
def hull(P):
 X=sorted(P)
 def chain(A):
    C=[]
    for p in A:
        while len(C)>=2 and area(C[-2],C[-1],p)<=0:C.pop()
        C.append(p)
    return C
 return chain(X)[:-1]+chain(X[::-1])[:-1]
def geometry():
 P=H+Qall;assert len(set(P))==len(P) and all(area(*t) for t in combinations(P,3))
 assert set(hull(P))==set(H)
 for x,y in combinations(Qall,2):
    assert all(area(x,y,H[i])*area(x,y,H[i+3])<0 for i in range(3))
    assert 2<=sum(area(x,y,h)>0 for h in H)<=4
 C=Counter(len(hull(t)) for t in combinations(P,7));assert max(C)<=6
 print("all-gate actual stock",len(P),"inner",len(Qall),"GP triples",len(list(combinations(P,3))),"gate pairs across choices",3*len(list(combinations(Qall,2))),"seven hull counts",sorted(C.items()),flush=True)
def replay(i,raw):
 global H
 H=H0[i:]+H0[:i]
 names,L,B,E=flexible(Qall);assert len(names)==2002 and len(L)==141922 and len(B)==62
 print("gate",i,"raw proof sha256",hashlib.sha256(raw).hexdigest(),flush=True)
 assert hashlib.sha256(raw).hexdigest()==["f2a1963f613c545f0aa5407598b450031c44b1c48f0b8390bffcfdb247e8b5a3","76d1e41bd327dc6ea9ffd0781b6deaaa6c1bee2c6b8518fb6e263c184a766717","017ef9eaf94e7eb66004f6245e2f2ab769869d91f17d8177fce37f202dab12b7"][i]
 chk=Checker(L)
 for n,line in enumerate(raw.decode().splitlines(),1):
    t=line.split();assert t[-1]=="0"
    if t[0]=="d":chk.delete(list(map(int,t[1:-1])))
    else:chk.step(list(map(int,t[:-1])))
    if n%40000==0:print("gate",i,"checked",n,"RUP",chk.rup_count,"RAT",chk.rat_count,flush=True)
 assert chk.empty
 print("gate",i,"UNSAT",len(names),"variables",len(L),"clauses",n,"records","RUP",chk.rup_count,"RAT",chk.rat_count,"deletion",chk.deleted,flush=True)
def verify_witness(Q,entry):
    n=len(Q);P=entry["choices"];assert len(P)==n
    V=[];codes=set()
    for p in P:
        w=tuple(p["path"]);c=tuple(p["code"])
        j=W.index(w);assert c in {u for k,u in VC[j]} and c not in codes
        codes.add(c);V.append(VV[j])
    _,T=scan(Q);E=entry["events"];assert len(E)==len(T)
    old=[(0,3)]*n
    for row,t in zip(E,T):
        x,y,a,b,xx,xy,yx,yy=row
        assert (x,y,a,b)==(t[0],t[1],t[4],t[5])
        assert (xx,xy) in V[x] and (yx,yy) in V[y]
        assert old[x][0]<=xx and old[x][1]<=xy and old[y][0]<=yx and old[y][1]<=yy
        assert a<=xx<yx<b<=yy<xy<6+a
        old[x]=(xx,xy);old[y]=(yx,yy)
    print("flexible trim assignment verified",len(Q),"inner events",len(E),"distinct codes",len(codes))

if __name__=="__main__":
 import base64,lzma,hashlib,sys,json
 from collections import defaultdict
 H0=H[:];geometry()
 witness=json.load(open(sys.argv[2]))
 for i in range(len(Qall)):
    row=witness[str(i)];r=row["gate"];assert 0<=r<=2
    H=H0[r:]+H0[:r]
    print("single deletion",i,"repair gate",r)
    verify_witness(Qall[:i]+Qall[i+1:],row)
 H=H0[:]
 raw=lzma.decompress(base64.b64decode(open(sys.argv[1]).read())).split(b'\0')
 assert len(raw)==3
 for i,row in enumerate(raw):replay(i,row)
 print("all three physical gate trims UNSAT MATCH")
