from fractions import Fraction as Q
from itertools import product
from math import ceil
import random
rng=random.Random(834991)
def add(p,q):return tuple(x+y for x,y in zip(p,q))
def sub(p,q):return tuple(x-y for x,y in zip(p,q))
def scale(r,p):return tuple(r*x for x in p)
def dot(p,q):return sum(x*y for x,y in zip(p,q))
def norm(p):return dot(p,p)
def member(z,c,A,b,u):
    v=(-u[1],u[0]);q=sub(z,c)
    return (dot(q,u)/A)**2+(dot(q,v)/b)**2<=1

def fence_point(B,x,c,A,b,u,K):
    # Exact homothetic copy with semimajor equal to cell side.
    bx,by,s=B
    assert bx<=x[0]<bx+s and by<=x[1]<by+s
    assert member(x,c,A,b,u) and A>=s
    lam=s/A;C=add(x,scale(lam,sub(c,x)));D=b*lam
    assert D>=s/K
    # Find a coarse vertical or horizontal grid line crossed by central segment.
    seg0=sub(C,scale(s/2,u));seg1=add(C,scale(s/2,u))
    for k,lo in ((0,bx),(1,by)):
        for i in range(-8,13):
            g=lo+Q(i,4)*s
            a0,a1=seg0[k],seg1[k]
            if min(a0,a1)<=g<=max(a0,a1) and a0!=a1:
                t=(g-a0)/(a1-a0);z=add(seg0,scale(t,sub(seg1,seg0)))
                j=1-k;L=(bx,by)[j]-2*s;step=s/(4*K)
                iz=int((z[j]-L)/step+Q(1,2))
                assert 0<=iz<=20*K
                q=list(z);q[j]=L+iz*step;q=tuple(q)
                assert norm(sub(q,z))<=D*D/64
                assert member(q,C,s,D,u) and member(q,c,A,b,u)
                return q
    raise AssertionError("no fence crossing")

class Node:
    def __init__(self,x,y,s,ids,P,w):
        self.B=(x,y,s); self.ids=set(ids);self.W=sum(w[i] for i in ids);self.children=[]
        if len(ids)>1:
            for dx,dy in product((0,1),repeat=2):
                X=x+dx*s/2;Y=y+dy*s/2;S=s/2
                J=[i for i in ids if X<=P[i][0]<X+S and Y<=P[i][1]<Y+S]
                if J:self.children.append(Node(X,Y,S,J,P,w))

def treebank(K,R,seed,custom=False):
    rr=random.Random(seed)
    P=list({(Q(x),Q(y)) for x,y in product(range(2,15),repeat=2)} |
           {(Q(96+x,4),Q(96+y,4)) for x,y in product(range(16),repeat=2)} |
           {(Q(320+x,8),Q(8+y,8)) for x,y in product(range(20),range(12))} |
           {(Q(200+x,4),Q(200+y,4)) for x,y in product(range(12),repeat=2)} |
           {(Q(rr.randrange(128),2),Q(rr.randrange(128),2)) for _ in range(130)})
    P.sort()
    if custom:
        P=[(Q(8)+Q(x,10000),Q(8)+Q(y,10000)) for x,y in product(range(30),range(20))]+[(Q(48)+Q(x,1000),Q(48)+Q(y,1000)) for x,y in product(range(35),range(40))]
        w=[1]*len(P)
    else:
        w=[1+rr.randrange(3) for _ in P];w[-1]+=80
    W=sum(w);mu=Q(W,36*R);T=K*mu
    heavy={i for i in range(len(P)) if w[i]>=mu}
    root=Node(Q(0),Q(0),Q(64),[i for i in range(len(P)) if i not in heavy],P,w)
    clusters=[];fences=set();info={};cts={"branch":0,"leaf":0,"unary":0,"full_block":0,"tail_block":0}
    def new_cluster(ids):
        I=set(ids)
        assert sum(w[i] for i in I)<4*T or not I
        if not I:return -1
        clusters.append(I)
        return len(clusters)-1
    def marklow(node,c):
        assert node.W<T
        info[node]=("low",c,None)
        for z in node.children:marklow(z,c)
    def visit(node):
        if node.W<T:
            c=new_cluster(node.ids);marklow(node,c);return
        high=[z for z in node.children if z.W>=T];low=[z for z in node.children if z.W<T]
        if len(high)!=1:
            ty="branch" if high else "leaf";cts[ty]+=1
            fences.add(node);info[node]=(ty,-1,node)
            c=new_cluster(set().union(*(z.ids for z in low)))
            for z in low:marklow(z,c)
            for z in high:visit(z)
            return
        cur=node;block=[];lows=[];mass=0
        while True:
            high=[z for z in cur.children if z.W>=T];low=[z for z in cur.children if z.W<T]
            if len(high)!=1:break
            cts["unary"]+=1
            block.append(cur);lows+=low;mass+=sum(z.W for z in low);cur=high[0]
            nh=sum(z.W>=T for z in cur.children)
            if mass>=T or nh!=1:
                cts["full_block" if mass>=T else "tail_block"]+=1
                c=new_cluster(set().union(*(z.ids for z in lows)))
                fences.add(cur)
                for z in block:
                    info[z]=("unary",c,cur)
                    assert cur.ids<=z.ids
                    assert z.ids-cur.ids<= (clusters[c] if c>=0 else set())
                for z in lows:marklow(z,c)
                block=[];lows=[];mass=0
        visit(cur)
    visit(root)
    assert set().union(*clusters)==root.ids if clusters else not root.ids
    assert sum(len(z) for z in clusters)==len(root.ids)
    assert len(fences)<=6*W/T+2
    for node,(ty,c,end) in info.items():
        if ty=="low":assert node.ids<=(clusters[c] if c>=0 else set())
    # Actual ellipse checks: select B of the appropriate size and apply whichever
    # alternative the proof prescribes. We test all B with mu-mass, not only globally heavy E.
    orientations=((Q(1),Q(0)),(Q(0),Q(1)),(Q(3,5),Q(4,5)),(Q(-5,13),Q(12,13)))
    results={"low_cluster":0,"unary_cluster":0,"unary_fence":0,"branch_fence":0,"leaf_fence":0}
    checks=0
    nodes=list(info)
    for trial in range(170):
        B=rr.choice(nodes)
        if not B.ids:continue
        bx,by,s=B.B; u=rr.choice(orientations);A=s*Q(rr.randrange(4,8),4)
        b=A/Q(rr.randrange(1,K+1))
        pivot=P[rr.choice(sorted(B.ids))]
        # Center close to a real point; optional displacement along major axis.
        c=sub(pivot,scale(A*Q(rr.randrange(-3,4),4),u))
        I={i for i in B.ids if member(P[i],c,A,b,u)}
        if sum(w[i] for i in I)<mu:continue
        ty,g,end=info[B];checks+=1
        if ty=="low":
            assert I<=clusters[g];results["low_cluster"]+=1
        else:
            J=end.ids & I
            # B=end for branch/leaf; unary end is a descendant.
            if J:
                fence_point(end.B,P[min(J)],c,A,b,u,K)
                results[ty+"_fence"]+=1
            else:
                assert ty=="unary" and I<=clusters[g]
                results["unary_cluster"]+=1
    if custom:
        c=(Q(-48),Q(8));A=Q(64);b=A/K;u=(Q(1),Q(0));I={i for i in root.ids if member(P[i],c,A,b,u)}
        ty,g,end=info[root]
        assert ty=="unary" and len(I)==600 and len(I)>Q(W,R)
        assert not (I & end.ids) and I<=clusters[g]
        results["unary_cluster"]+=1;checks+=1
        print("explicit globally heavy E avoids unary block endpoint; all 600 points in one residual cluster")
    print("tree",K,R,"W",W,"heavy atoms",len(heavy),"nodes",len(info),"clusters",len(clusters),"fences",len(fences),"types",cts,"actual routes",results,"checks",checks)

# Independent actual variable-scale anchored fence controls.
orientations=((Q(1),Q(0)),(Q(0),Q(1)),(Q(3,5),Q(4,5)),(Q(-5,13),Q(12,13)),(Q(7,25),Q(-24,25)))
num=0
for K in (1,2,3,7,32,100):
    for u,A in product(orientations,(Q(3,2),Q(2),Q(20),Q(2000))):
        B=(Q(-1,3),Q(7,5),Q(3,2));b=A/K
        for _ in range(9):
            x=(B[0]+B[2]*Q(rng.randrange(100),100),B[1]+B[2]*Q(rng.randrange(100),100))
            t=Q(rng.randrange(-4,5),5);v=(-u[1],u[0])
            c=sub(sub(x,scale(A*t,u)),scale(b*Q(1,5),v));assert member(x,c,A,b,u)
            fence_point(B,x,c,A,b,u,K);num+=1
print("anchored exact fence controls",num)
for K,R,k in ((2,2,83),(3,4,17),(7,6,5),(100,3,29)):treebank(K,R,k)
treebank(50,4,37,True)
print("PASS: rational actual homothetic fence points, disjoint residual clusters and full tree routing identities; VC local-net theorem separate.")
