from fractions import Fraction as F
from itertools import combinations
from math import gcd,lcm
import random,json

def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sc(a,s):return tuple(x*s for x in a)
def norm2(a):return dot(a,a)
def sphere(u,v):
    u,v=F(u),F(v);d=1+u*u+v*v
    return (2*u/d,2*v/d,(u*u+v*v-1)/d)
def inverse(p):
    a=norm2(p);d=1+a
    return tuple(2*x/d for x in p)+((a-1)/d,)
def introw(x):
    z=(F(1),)+tuple(map(F,x));d=lcm(*(a.denominator for a in z))
    return tuple(int(a*d) for a in z)
def det(M):
    M=[list(x) for x in M];n=len(M);prev=1;sgn=1
    if not n:return 1
    for k in range(n-1):
        i=next((i for i in range(k,n) if M[i][k]),None)
        if i is None:return 0
        if i!=k:M[i],M[k]=M[k],M[i];sgn=-sgn
        p=M[k][k]
        for i in range(k+1,n):
            for j in range(k+1,n):
                a=M[i][j]*p-M[i][k]*M[k][j];assert a%prev==0
                M[i][j]=a//prev
            M[i][k]=0
        prev=p
    return sgn*M[-1][-1]
def cof(rows):
    d=len(rows)
    return tuple(((-1)**j)*det([[r[k] for k in range(d+1) if k!=j] for r in rows]) for j in range(d+1))
def faces(P):
    d=len(P[0]);R=[introw(x) for x in P];out={}
    for ids in combinations(range(len(P)),d):
        n=cof([R[i] for i in ids])
        if not any(n):continue
        V=[dot(n,r) for r in R]
        if min(V)<0<max(V) or min(V)==max(V)==0:continue
        if min(V)<0:n=tuple(-x for x in n);V=[-x for x in V]
        z=tuple(i for i,v in enumerate(V) if v==0)
        g=gcd(*n);n=tuple(x//g for x in n)
        out[z]=n
    return out
def edgegraph(fs):
    E=set()
    for z in fs:
        assert len(z)==3
        E.update(combinations(z,2))
    return E
def planar_edges_general(P):
    # For the controls all angular hulls are full-dimensional and simplicial.
    return edgegraph(faces(P))
def sample_dirs(n,rng):
    A=[]
    while len(A)<n:
        u=F(rng.randrange(-20,21),rng.randrange(2,17));v=F(rng.randrange(-20,21),rng.randrange(2,17))
        p=sphere(u,v)
        if p not in A:A.append(p)
    return A
def margin2(A,E,Fc):
    R=[]
    non=0
    for i,j in combinations(range(len(A)),2):
        if (i,j) in E:continue
        non+=1;m=sc(add(A[i],A[j]),F(1,2))
        for z,q in Fc.items():
            a=q[0]+dot(q[1:],m);assert a>0
            R.append(a*a/F(norm2(q[1:])))
    return min(R) if R else F(1),non
def typecenter(q):
    c=q[0];a=q[1:4];b=q[4];k=c+b
    if not k:return 'plane',None
    return ('empty_interior' if k>0 else 'empty_exterior'),tuple(F(-x,k) for x in a)
def four_color(n,E):
    N=[set() for _ in range(n)]
    for a,b in E:N[a].add(b);N[b].add(a)
    C=[-1]*n
    def rec():
        left=[i for i in range(n) if C[i]<0]
        if not left:return True
        i=max(left,key=lambda j:(len({C[x] for x in N[j] if C[x]>=0}),len(N[j])))
        for c in range(4):
            if any(C[x]==c for x in N[i]):continue
            C[i]=c
            if rec():return True
        C[i]=-1;return False
    assert rec()
    return C
import collections
def circle(t):
    t=F(t);d=1+t*t
    return (F(4,5)*(1-t*t)/d,F(4,5)*2*t/d)
def angular_stock():
    top=[F(-3),F(-7,5),F(-2,3),F(0),F(3,5),F(8,5),F(4)]
    bottom=[F(-5,2),F(-1),F(1,4),F(1),F(5,2)]
    return [circle(t)+(F(3,5),) for t in top]+[circle(t)+(F(-3,5),) for t in bottom]
def angular_graph(A):
    F3=faces(A);count=collections.Counter()
    for z in F3:
        for e in combinations(z,2):count[e]+=1
    E={e for e,m in count.items() if m>=2};co=set(count)
    return E,co,F3
def lift(A,z,theta=F(0),second=False):
    return [(p[0],p[1],v*v-2*theta*v if second else v) for p,v in zip(A,z)]
def supporting_candidate(R,ids):
    n=cof([R[i] for i in ids])
    if not any(n):return None
    s=[dot(n,r) for r in R]
    if min(s)<0<max(s) or min(s)==max(s)==0:return None
    if min(s)<0:n=tuple(-q for q in n);s=[-q for q in s]
    z=tuple(i for i,v in enumerate(s) if v==0)
    if z!=tuple(ids):return None
    g=gcd(*n);return tuple(q//g for q in n)
def make_stock(A,z,theta,eps):
    P=[sc(a,1+eps*v) for a,v in zip(A,z)]
    P.append((F(0),F(0),F(3)+3*theta*eps))
    return P

def sign(x):return (x>0)-(x<0)
def witness_dir(u,beta):
    c0=(F(0),F(0),F(5,3));w0=add(c0,sc(u,F(4,3)));s=w0[2]-F(3,5)
    assert s and norm2(w0)!=1
    v=sc(sub(c0,w0), -beta*s/F(16,9))
    assert -dot(sub(c0,w0),v)/s==beta
    return w0,v,sign(s)
def create_witnesses(theta_lo,theta_hi):
    blo,bhi=F(5,3)*theta_lo,F(5,3)*theta_hi
    out=[witness_dir((F(0),F(0),F(-1)),blo),
         witness_dir((F(0),F(0),F(1)),bhi)]
    # Nonextremal directions chosen on same tangent sphere.
    U=[sphere(F(1,5),F(0)),sphere(F(-1,4),F(1,10)),
       sphere(F(2),F(1,3)),sphere(F(-1),F(-2))]
    for j,u in enumerate(U):
        w0=add((F(0),F(0),F(5,3)),sc(u,F(4,3)));s=w0[2]-F(3,5)
        if not s:continue
        beta=(bhi+F(j+1,5)) if s>0 else (blo-F(j+1,7))
        out.append(witness_dir(u,beta))
    return out
def main2():
    A=angular_stock();AE,AC,AF=angular_graph(A)
    nt=7;na=len(A);assert {x for x in AF if len(x)>3}=={tuple(range(nt)),tuple(range(nt,na))}
    rng=random.Random(862739);stats=collections.Counter();wits=[]
    for tl,th in [(F(-1,3),F(2,5)),(F(-3,4),F(1,7)),(F(0),F(3,5)),(F(-2,5),F(0))]:
      W=create_witnesses(tl,th)
      for rep in range(2):
        for tr in range(1,200):
            z=[F(rng.randrange(-19,20),20) for a in A]
            F1=faces(lift(A[:nt],z[:nt]))
            Fl=faces(lift(A[:nt],z[:nt],tl,True))
            Fh=faces(lift(A[:nt],z[:nt],th,True))
            Fb=faces(lift(A[nt:],z[nt:]))
            if not F1 or not Fl or not Fh or not Fb or any(len(q)!=3 for Fs in (F1,Fl,Fh,Fb) for q in Fs):continue
            E1=edgegraph(F1);El=edgegraph(Fl);Eh=edgegraph(Fh)
            Eb={(i+nt,j+nt) for i,j in edgegraph(Fb)}
            low=[q for q,n in Fl.items() if n[-1]>0]
            high=[q for q,n in Fh.items() if n[-1]>0]
            specl=[(T,e) for T in low for e in combinations(T,2) if e not in AE and e not in E1]
            spech=[(T,e) for T in high for e in combinations(T,2) if e not in AE and e not in E1]
            if not specl or not spech:continue
            for k in range(5,24):
                eps=F(1,2**k)
                P=[sc(a,1+eps*v) for a,v in zip(A,z)]+[add(p,sc(v,eps)) for p,v,s in W]
                R=[introw(inverse(x)) for x in P]
                L={T:supporting_candidate(R,T+(na,)) for T in low}
                H={T:supporting_candidate(R,T+(na+1,)) for T in high}
                if not all(q and typecenter(q)[0]=='empty_interior' for q in list(L.values())+list(H.values())):continue
                F4=faces([inverse(x) for x in P])
                if any(len(q)!=4 for q in F4):continue
                ok=True;cp=0;cross=0;so=0
                for T,n in F4.items():
                    s=[i for i in T if i<na];w=[i for i in T if i>=na]
                    if not w or len(s)<2:continue
                    cross+=1
                    for e in combinations(s,2):
                        cp+=1
                        if e in AE:continue
                        if e not in AC:ok=False;break
                        if all(i<nt for i in e):
                            if e not in E1|El|Eh:ok=False;break
                            if e not in E1:so+=1
                        elif all(i>=nt for i in e):
                            if e not in Eb:ok=False;break
                        else:ok=False;break
                if not ok:continue
                stats['stocks']+=1;stats['facets']+=len(F4);stats['low_transfers']+=len(L);stats['high_transfers']+=len(H);stats['crossing']+=cross;stats['pairs']+=cp;stats['second_only']+=so;stats['max_eps_power']=max(stats['max_eps_power'],k)
                if rep==0:
                    wits.append(dict(theta_lo=str(tl),theta_hi=str(th),eps=str(eps),heights=list(map(str,z)),witness_jets=[[[str(x) for x in p],[str(x) for x in v],s] for p,v,s in W],low_triangle=specl[0][0],low_edge=specl[0][1],high_triangle=spech[0][0],high_edge=spech[0][1]))
                break
            else:continue
            break
        else:raise ValueError((tl,th))
    print(json.dumps(dict(stats),separators=(',',':')),flush=True)
    print(json.dumps(dict(witnesses=wits),separators=(',',':')),flush=True)
if __name__=='__main__':main2()
