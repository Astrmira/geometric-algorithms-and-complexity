
from fractions import Fraction as F
from itertools import combinations,product
from math import gcd,lcm,comb
import random,json,sys,gzip,base64,hashlib
sys.set_int_max_str_digits(0)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def norm(a):return dot(a,a)
def sg(x):return (x>0)-(x<0)
def det(A):
    M=[list(map(F,row)) for row in A];n=len(M);s=F(1)
    for j in range(n):
        i=next((i for i in range(j,n) if M[i][j]),None)
        if i is None:return F(0)
        if i!=j:M[i],M[j]=M[j],M[i];s=-s
        p=M[j][j];s*=p
        for k in range(j+1,n):
            if M[k][j]:
                c=M[k][j]/p
                for l in range(j+1,n):M[k][l]-=c*M[j][l]
    return s
def solve(A,b):
    n=len(A);M=[list(map(F,row))+[F(v)] for row,v in zip(A,b)]
    for i in range(n):
        j=next(j for j in range(i,n) if M[j][i]);M[i],M[j]=M[j],M[i]
        p=M[i][i];M[i]=[x/p for x in M[i]]
        for j in range(n):
            if j!=i:
                c=M[j][i]
                if c:M[j]=[x-c*y for x,y in zip(M[j],M[i])]
    t=[row[-1] for row in M];assert all(dot(row,t)==v for row,v in zip(A,b));return t
def circle(P,J):
    return solve([[F(1)]+P[i] for i in J],[norm(P[i]) for i in J])
def cospheres(P):
    d=len(P[0]);n=len(P);O={I:det([[F(1)]+P[i] for i in I]) for I in combinations(range(n),d+1)}
    if not all(O.values()):return None,None
    Z={}
    for J in O:
        h=circle(P,J);S=tuple(i for i,p in enumerate(P) if norm(p)-dot([F(1)]+p,h)==0)
        if len(S)>=d+2:
            assert norm(h[1:])/4+h[0]>0
            if S in Z:assert Z[S]==h
            Z[S]=h
    return sorted(Z.items()),O
def Cvec(I,O):
    d=len(I)-2
    return [(-1)**(j+d+1)*O[I[:j]+I[j+1:]] for j in range(len(I))]
def rowbasis(P,SS,O):
    d=len(P[0]);n=len(P);rows=[];meta=[]
    for s,(Z,h) in enumerate(SS):
        J=Z[:d+1]
        for i in Z[d+1:]:
            I=tuple(sorted(J+(i,)));C=Cvec(I,O)
            assert sum(C)==0 and all(sum(c*P[j][k] for j,c in zip(I,C))==0 for k in range(d))
            rr=[F(0)]*(d*n)
            for j,c in zip(I,C):rr[j*d:(j+1)*d]=[c*(2*x-y) for x,y in zip(P[j],h[1:])]
            D=lcm(*(v.denominator for v in rr));raw=[int(v*D) for v in rr];g=gcd(*map(abs,raw));assert g
            scale=F(D,g);row=[v//g for v in raw]
            assert [scale*v for v in rr]==row
            rows.append(row);meta.append(dict(s=s,I=I,extra=i,C=list(map(str,C)),scale=str(scale)))
    return rows,meta
def echelon(rows):
    m=len(rows);B={};first=None
    for i,row in enumerate(rows):
        v=list(map(F,row));c=[F(int(j==i)) for j in range(m)]
        for j in sorted(B):
            if v[j]:
                x=v[j];w,t=B[j];v=[a-x*b for a,b in zip(v,w)];c=[a-x*b for a,b in zip(c,t)]
        if not any(v):
            assert all(sum(x*r[j] for x,r in zip(c,rows))==0 for j in range(len(row)))
            if first is None:first=c
            continue
        j=next(j for j,x in enumerate(v) if x);x=v[j];B[j]=([a/x for a in v],[a/x for a in c])
    return len(B),sorted(B),first
def rings():
    z=(F(1),F(0));P=[]
    for k in range(8):
        P.append(list(z));x,y=z;z=((3*x-4*y)/5,(4*x+3*y)/5)
    assert len(set(map(tuple,P)))==8;P+=[[2*x for x in p] for p in P[:]]
    for a in [[F(7,3),F(11,5)],[F(17,7),F(13,11)],[F(23,17),F(-19,13)]]:
        if a in P:continue
        Q=[[x/norm(v) for x in v] for p in P for v in [[x-y for x,y in zip(p,a)]]]
        SS,O=cospheres(Q)
        if SS is not None:break
    else:assert False
    inversion_center=a
    cc=[sum(i+j==s for i,j in combinations(range(8),2)) for s in range(1,14)]
    assert sum(c*c for c in cc)==72
    expected={tuple(sorted((i,j,k+8,l+8))) for i,j in combinations(range(8),2) for k,l in combinations(range(8),2) if i+j==k+l}
    expected|={tuple(range(8)),tuple(range(8,16))}
    assert set(Z for Z,c in SS)==expected
    rows,meta=rowbasis(Q,SS,O);r,piv,dep=echelon(rows);assert len(rows)==82 and r<=32 and dep is not None
    # Scale first relation to primitive integer coefficients; signs unchanged.
    D=lcm(*(v.denominator for v in dep));v=[int(x*D) for x in dep];g=gcd(*map(abs,v));v=[x//g for x in v]
    assert any(v) and all(sum(x*row[j] for x,row in zip(v,rows))==0 for j in range(32))
    stress=[{i:F(0) for i in Z} for Z,h in SS]
    for w,o in zip(v,meta):
        for i,c in zip(o['I'],map(F,o['C'])):stress[o['s']][i]+=w*F(o['scale'])*c
    assert any(any(x for x in a.values()) for a in stress)
    for st in stress:
        assert sum(st.values())==0 and all(sum(c*Q[i][k] for i,c in st.items())==0 for k in range(2))
    for i in range(16):
        assert all(sum(st.get(i,0)*(2*Q[i][k]-h[k+1]) for st,(Z,h) in zip(stress,SS))==0 for k in range(2))
    # Actual local generic height assignment for every sphere with relation signs.
    H=[];sig=[];rng=random.Random(270101)
    for s,(Z,h) in enumerate(SS):
        a0={i:F(0) for i in Z};req={}
        for j,o in enumerate(meta):
            if o['s']!=s:continue
            k=o['extra'];cv=F(o['C'][o['I'].index(k)]);sgn=sg(v[j]) if v[j] else 1
            a0[k]=F(sgn)/cv;req[tuple(o['I'])]=sgn
        Ilist=list(combinations(Z,4))
        for attempt in range(50):
            if attempt==0:a=a0.copy()
            else:
                ep=F(1,10**(attempt+4));a={i:x+(ep*rng.randint(-9,9) if i in Z[3:] else 0) for i,x in a0.items()}
            signs={I:sg(sum(c*a[i] for i,c in zip(I,Cvec(I,O)))) for I in Ilist}
            if all(signs.values()) and all(signs[I]==v0 for I,v0 in req.items()):break
        else:assert False
        H.append({str(i):str(x) for i,x in a.items()});sig.append([[list(I),v0] for I,v0 in signs.items()])
    return dict(id='rings',d=2,n=16,rotation=['3/5','4/5'],before=[[str(x) for x in p] for p in P],inversion_center=list(map(str,inversion_center)),
                points=[[str(x) for x in p] for p in Q],circles=[dict(Z=Z,h=list(map(str,h))) for Z,h in SS],basis=meta,rows=rows,rank=r,piv=piv,relation=v,stress=[{str(i):str(x) for i,x in st.items()} for st in stress],target_heights=H,target_signs=sig,counts=dict(circles=len(SS),quotient=len(rows),physical_rank=r,stress_dim=len(rows)-r,relation_support=sum(x!=0 for x in v),all_zero_circuits=sum(comb(len(Z),4) for Z,h in SS)))
def circlepoint(center,p0,t):
    v=[F(1),F(t)];z=[x-y for x,y in zip(p0,center)];s=-2*dot(z,v)/norm(v)
    return [x+s*y for x,y in zip(p0,v)]
def two(tangent):
    C=[list(map(F,c)) for c in ([(1,0),(-2,0)] if tangent else [(-2,0),(2,0)])]
    p0=[F(0),F(0)] if tangent else [F(0),F(1)];P0=[p0] if tangent else [p0,[F(0),F(-1)]]
    rng=random.Random(2901+int(tangent))
    for attempt in range(1000):
        P=list(P0);want=[]
        for c in C:
            Z=list(range(len(P0)))
            for k in range(4-len(P0)):
                for rep in range(100):
                    t=F(rng.randint(-15,15),rng.randint(1,13));p=circlepoint(c,p0,t)
                    if p in P:continue
                    # additional vertices should be exterior to other circle; share only intended points
                    o=C[1-C.index(c)]
                    if norm([x-y for x,y in zip(p,o)])<=norm([x-y for x,y in zip(p0,o)]):continue
                    break
                else:raise AssertionError
                Z.append(len(P));P.append(p)
            want.append(tuple(Z))
        SS,O=cospheres(P)
        if SS is not None and set(Z for Z,h in SS)==set(want):break
    else:raise AssertionError
    rows,meta=rowbasis(P,SS,O);r,piv,dep=echelon(rows);assert r==len(rows)==2 and dep is None
    return P,SS,O,rows,meta,r,piv
def one3():
    rng=random.Random(703);P=[]
    for attempt in range(1000):
        P=[]
        while len(P)<7:
            u=F(rng.randint(-10,10),7);v=F(rng.randint(-10,10),7);w=1+u*u+v*v
            p=[2*u/w,2*v/w,(1-u*u-v*v)/w]
            if p not in P:P.append(p)
        SS,O=cospheres(P)
        if SS is not None:break
    assert SS is not None and len(SS)==1 and len(SS[0][0])==7
    rows,meta=rowbasis(P,SS,O);r,piv,dep=echelon(rows);assert r==len(rows)==3 and dep is None
    return P,SS,O,rows,meta,r,piv
def ctrl(id):
    P,SS,O,rows,meta,r,piv=one3() if id=='single3' else two(id=='tangent2')
    d=len(P[0]);n=len(P);Iall=list(combinations(range(n),d+2))
    old={I:sg(sum(c*norm(P[j]) for j,c in zip(I,Cvec(I,O)))) for I in Iall}
    R=[]
    for bits in product([-1,1],repeat=r):
        # target values for each primitive derivative basis row, then generic
        # numerical height chamber after direct physical residual assignment.
        # if any nonbasis circuit derivative zero perturb target values rationally.
        for rep in range(20):
            rrng=random.Random(5500+rep);rhs=[F(s)*(1+F(rrng.randint(1,99),10**(rep+3))) for j,s in enumerate(bits)]
            v=solve([[row[j] for j in piv] for row in rows],rhs)
            U=[F(0)]*(d*n)
            for j,x in zip(piv,v):U[j]=x
            us=[U[d*i:d*(i+1)] for i in range(n)]
            target={}
            for Z,h in SS:
                a={i:dot([2*x-y for x,y in zip(P[i],h[1:])],us[i]) for i in Z}
                for I in combinations(Z,d+2):target[I]=sg(sum(c*a[i] for i,c in zip(I,Cvec(I,O))))
            if all(target.values()):break
        else:assert False
        assert set(target)=={I for I,s in old.items() if s==0}
        for ep in range(1,40):
            eps=F(1,10**ep);Q=[[x+eps*v for x,v in zip(p,u)] for p,u in zip(P,us)]
            QQ=[[F(1)]+p+[norm(p)] for p in Q]
            if not all(sg(det([[F(1)]+Q[i] for i in I]))==sg(v0) for I,v0 in O.items()):continue
            if all(sg(det([QQ[i] for i in I]))==(old[I] or target[I]) for I in Iall):break
        else:assert False
        R.append(dict(bits=bits,epsilon=str(eps),displacement=[list(map(str,u)) for u in us],points=[list(map(str,p)) for p in Q],target=[[I,s] for I,s in sorted(target.items())],stable=sum(v!=0 for v in old.values())))
    return dict(id=id,d=d,n=n,points=[list(map(str,p)) for p in P],circles=[dict(Z=Z,h=list(map(str,h)),empty=all(norm(p)-dot([F(1)]+p,h)>=0 for p in P)) for Z,h in SS],basis=meta,rows=rows,rank=r,piv=piv,controls=R,counts=dict(quotient=len(rows),physical_rank=r,zero_circuits=sum(v==0 for v in old.values()),actual_resolutions=len(R)))
id=sys.argv[1];z=rings() if id=='rings' else ctrl(id)
x=(json.dumps(z,sort_keys=True,separators=(',',':'))+'\n').encode()
print(json.dumps(dict(id=id,sha=hashlib.sha256(x).hexdigest(),bytes=len(x),b64=base64.b64encode(gzip.compress(x,mtime=0)).decode(),counts=z['counts']),sort_keys=True,separators=(',',':')))
