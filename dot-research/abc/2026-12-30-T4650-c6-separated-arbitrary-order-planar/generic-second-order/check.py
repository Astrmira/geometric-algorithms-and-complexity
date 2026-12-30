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

def ref_stock():
    top=[(F(t,2),F(t*t,6),F(1)) for t in (-3,-2,-1,0,1,2,4)]
    bottom=[circle(t)+(F(-1),) for t in (F(-5,2),F(-1),F(1,4),F(1),F(5,2))]
    return top+bottom
def lift_branch(A,z,branch,side=1):
    # sigma r: top nearest for +, farthest for -.
    # bottom opposite finite branch because outward normal -z.
    H=[]
    for a,b in zip(A,z):
        if branch=='infinite':h=side*b
        elif branch=='nearest':h=side*b-side*norm2(a)/4
        else:h=side*b+side*norm2(a)/4
        H.append((a[0],a[1],h))
    return H
def slope(A,H,T):
    i,j,k=T;a=sub(A[j],A[i]);b=sub(A[k],A[i])
    d=a[0]*b[1]-a[1]*b[0];assert d
    x=H[j][2]-H[i][2];y=H[k][2]-H[i][2]
    return ((x*b[1]-y*a[1])/d,(a[0]*y-b[0]*x)/d)
def upper(Fc):return [z for z,q in Fc.items() if q[-1]<0]
def branch_stock(A,z,branch,eps,w):
    P=[add(sc(a,eps),(F(0),F(0),eps*eps*h)) for a,h in zip(A,z)]
    P.append(w);return P
def main3():
    A=ref_stock();AE,AC,AF=angular_graph(A);nt=7;na=len(A)
    assert {t for t in AF if len(t)>3}=={tuple(range(nt)),tuple(range(nt,na))}
    rng=random.Random(731921);stats=collections.Counter();wits=[]
    for rep in range(8):
      for trial in range(1,200):
        z=[F(rng.randrange(-19,20),20) for _ in A]
        H={};G={};U={};Eb={}
        for branch in ('nearest','farthest','infinite'):
            T=lift_branch(A[:nt],z[:nt],branch)
            B=lift_branch(A[nt:],z[nt:],branch,-1)
            Ft=faces(T);Fb=faces(B)
            if not Ft or not Fb or any(len(q)!=3 for Fg in (Ft,Fb) for q in Fg):break
            H[branch]=T;G[branch]=edgegraph(Ft);U[branch]=upper(Ft)
            Eb[branch]={(i+nt,j+nt) for i,j in edgegraph(Fb)}
        else:
            if not all(any(e not in AE for T in U[b] for e in combinations(T,2)) for b in U):continue
            W=F(1,8)
            while any(abs(slope(A,H['infinite'],T)[0]*W)>=F(1,2) for T in U['infinite']):W/=2
            controls={}
            for branch,w in (('nearest',(F(0),F(0),F(4))),('farthest',(F(0),F(0),F(-4))),('infinite',(W,F(0),F(0)))):
              typ='empty_interior' if branch=='nearest' else 'empty_exterior'
              for k in range(5,34):
                eps=F(1,2**k);P=branch_stock(A,z,branch,eps,w);R=[introw(inverse(a)) for a in P]
                Q={T:supporting_candidate(R,T+(na,)) for T in U[branch]}
                if not all(q and typecenter(q)[0]==typ for q in Q.values()):continue
                F4=faces([inverse(a) for a in P])
                if any(len(T)!=4 for T in F4):continue
                ok=True;cp=0;cross=0;special=0
                for T,n in F4.items():
                    if na not in T:continue
                    L=[i for i in T if i<na];cross+=1
                    for e in combinations(L,2):
                        cp+=1
                        if e in AE:continue
                        if e not in AC:ok=False;break
                        if all(i<nt for i in e):
                            if e not in G[branch]:ok=False;break
                        elif all(i>=nt for i in e):
                            if e not in Eb[branch]:ok=False;break
                        else:ok=False;break
                        special+=1
                if not ok or not special:continue
                controls[branch]=(k,eps,w,Q,len(F4),cross,cp,special)
                break
              else:break
            if len(controls)!=3:continue
            for branch,(k,eps,w,Q,nf,nc,np,ns) in controls.items():
                stats['stocks']+=1;stats[branch]+=1;stats['lower_or_upper_triangles']+=len(Q);stats['facets']+=nf;stats['crossing']+=nc;stats['pairs']+=np;stats['lift_only']+=ns;stats['max_eps_power']=max(stats['max_eps_power'],k)
                if rep==0:
                    T=next(T for T in Q if any(e not in AE for e in combinations(T,2)))
                    wits.append(dict(branch=branch,eps=str(eps),heights=list(map(str,z)),exterior=list(map(str,w)),triangle=T,facet=T+(na,),normal=list(map(str,Q[T]))))
            break
      else:raise ValueError(('no stock',rep))
    print(json.dumps(dict(stats),separators=(',',':')),flush=True)
    print(json.dumps(dict(reference=[list(map(str,a)) for a in A],witnesses=wits),separators=(',',':')),flush=True)
if __name__=='__main__':main3()
