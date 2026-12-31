#!/usr/bin/env python3
"""Exact all-R exposed-face certificate replay on 52 physical GP stocks."""
import sys,itertools as it,collections,json,gzip,base64,hashlib,math
from pathlib import Path
from fractions import Fraction as F
C=it.combinations
def mask(X):return sum(1<<i for i in X)
def bits(M):return [i for i in range(16) if M>>i&1]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(A):
    X=[list(r) for r in A];n=len(X);sg=1;last=1
    for j in range(n-1):
        ii=next((i for i in range(j,n) if X[i][j]),-1)
        if ii<0:return 0
        if ii!=j:X[ii],X[j]=X[j],X[ii];sg=-sg
        a=X[j][j]
        for i in range(j+1,n):
            b=X[i][j]
            for k in range(j+1,n):
                v,r=divmod(a*X[i][k]-b*X[j][k],last);assert not r;X[i][k]=v
            X[i][j]=0
        last=a
    return sg*X[-1][-1]
def reduce(A,nc):
    M=[list(map(F,r)) for r in A];piv=[];r=0
    for c in range(nc):
        p=next((i for i in range(r,len(M)) if M[i][c]),None)
        if p is None:continue
        M[r],M[p]=M[p],M[r];v=M[r][c];M[r]=[x/v for x in M[r]]
        for i in range(len(M)):
            if i!=r and M[i][c]:
                v=M[i][c];M[i]=[a-v*b for a,b in zip(M[i],M[r])]
        piv.append(c);r+=1
        if r==len(M):break
    return M,piv
def kernel(A):
    M,p=reduce(A,5);assert len(p)==len(A)
    Z=[]
    for c in range(5):
        if c in p:continue
        v=[F(0)]*5;v[c]=1
        for i,b in enumerate(p):v[b]=-M[i][c]
        Z.append(v)
    return Z
def ivec(Z):
    m=math.lcm(*(z.denominator for z in Z));v=tuple(int(z*m) for z in Z)
    g=math.gcd(*v);return tuple(x//g for x in v)
def raygen(V,q):
    if q==1:yield (1,);return
    if q==2:
        for a,b in V:yield (-b,a)
        return
    assert q==3
    for a,b in C(V,2):yield (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def separator(V,q):
    rays=set()
    for w in raygen(V,q):
        v=[dot(w,z) for z in V]
        if min(v)>=0 and max(v)>0:rays.add(ivec(tuple(map(F,w))))
        elif max(v)<=0 and min(v)<0:rays.add(ivec(tuple(F(-x) for x in w)))
    assert rays
    w=tuple(map(sum,zip(*rays)));assert all(dot(w,z)>0 for z in V)
    return w,len(rays)
def check(X,idx):
    Y=[]
    for z,a in zip(X['Z'],X['radial']):
        w=[a*x for x in z];s=dot(w,w);Y.append((1+s,*[2*x for x in w],s-1))
    Y.extend([(1,0,0,0,1),(1,0,0,0,-1)])
    D={I:det([Y[i] for i in I]) for I in C(range(16),5)};assert all(D.values())
    def sg(I):return (D[tuple(sorted(I))]>0)^bool(sum(a>b for a,b in C(I,2))%2)
    F4={mask(J) for J in C(range(16),4) if len({sg(J+(x,)) for x in range(16) if x not in J})==1}
    sides=collections.defaultdict(set);U=(1<<16)-1
    for I in C(range(16),6):
        a=mask(x for j,x in enumerate(I) if ((-1)**j)*D[I[:j]+I[j+1:]]>0)
        b=mask(I)^a;assert 2<=a.bit_count()<=4 and 2<=b.bit_count()<=4
        sides[a].add(b);sides[b].add(a)
    minima={s:C0 for s,C0 in sides.items() if not any(mask(t) in sides for k in range(2,s.bit_count()) for t in C(bits(s),k))}
    stat=collections.Counter()
    for s,opps in sorted(minima.items()):
        ss=bits(s);k=len(ss);q=5-k;R=U;used=0
        for t in opps:R&=t;used|=t;assert t.bit_count()==q+1
        assert used==U^s;rr=bits(R);r=len(rr);assert r<=q
        stat['k%d_r%d'%(k,r)]+=1;stat['support_count']+=len(opps)
        if not r:continue
        assert any(f&R==R for f in F4)
        K=kernel([Y[i] for i in ss]);assert len(K)==q
        Z={j:tuple(dot(Y[j],v)/Y[j][0] for v in K) for j in range(16) if not(s>>j&1)}
        ZI={j:ivec(v) for j,v in Z.items()}
        M=[];sep=[]
        for j in rr:
            w,nr=separator([ZI[i] for i in ZI if i!=j],q)
            stat['rays']+=nr;stat['separators']+=1
            val={i:dot(w,v) for i,v in Z.items()}
            assert val[j]<0 and all(v>0 for i,v in val.items() if i!=j)
            M.append([val[i] for i in rr]);sep.append(w)
            stat['separator_signs']+=len(Z)
        # Independent positive-diagonal-dominance certificate from actual
        # full-support positive projected coefficient vector. Construct it
        # by summing one exact positive cofactor vector for EVERY support.
        PZ={i:Z[i] for i in Z};lam={i:F(0) for i in Z}
        for T in opps:
            J=bits(T);A=[PZ[i] for i in J]
            # For Fraction matrices use elimination, not integer Bareiss.
            def df(A):
                B,p=reduce(A,len(A))
                if len(p)<len(A):return F(0)
                if len(A)==1:return A[0][0]
                if len(A)==2:return A[0][0]*A[1][1]-A[0][1]*A[1][0]
                assert len(A)==3
                a,b,c=A
                return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
            cof=[(-1)**i*df(A[:i]+A[i+1:]) for i in range(q+1)]
            assert all(x>0 for x in cof) or all(x<0 for x in cof)
            for i,x in zip(J,cof):lam[i]+=abs(x)
        assert all(lam.values()) and all(sum(lam[i]*Z[i][h] for i in Z)==0 for h in range(q))
        for row,j in zip(M,rr):
            assert sum(v*lam[i] for v,i in zip(row,rr))<0
        aug=[list(row)+[F(-1)] for row in zip(*M)]
        A,p=reduce(aug,r);assert p==list(range(r))
        t=[row[-1] for row in A];assert min(t)>0
        w=tuple(sum(t[j]*sep[j][h] for j in range(r)) for h in range(q))
        for i,v in Z.items():
            x=dot(w,v)
            if i in rr:assert x==-1
            else:assert x>0
        assert all(dot(Y[i],[sum(w[h]*K[h][j] for h in range(q)) for j in range(5)])==0 for i in ss)
        stat['face_cores']+=1;stat['face_signs']+=16;stat['positive_lam_entries']+=len(Z)
    stat['determinants']=len(D);stat['facets']=len(F4)
    return dict(bank=idx,**dict(stat))
def main():
    path=Path(sys.argv[1]);man=json.loads(path.read_text());root=path.parent
    raw=gzip.decompress(base64.b64decode((root/man['raw_file']).read_text()))
    assert len(raw)==man['raw_bytes'] and hashlib.sha256(raw).hexdigest()==man['raw_sha256']
    out=[]
    for i,X in enumerate(json.loads(raw)):
        z=check(X,i);out.append(z);print('PASS',i,z.get('face_cores',0),flush=True)
    data=(json.dumps(out,sort_keys=True,separators=(',',':'))+'\n').encode()
    assert len(data)==man['replay_bytes'] and hashlib.sha256(data).hexdigest()==man['replay_sha256']
    print('REPLAY',len(data),hashlib.sha256(data).hexdigest(),flush=True)
if __name__=='__main__':main()
