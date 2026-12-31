#!/usr/bin/env python3
"""Independent exact integer replay, full affine/lift GP catalogues and strict stars."""
import itertools as it, json, sys, hashlib,collections
from pathlib import Path
def check(bank):
    m=bank["m"];P=bank["points"];na=m*m+2*m;n=2*na;assert len(P)==n
    def p(i,j):return (i%m)*m+j%m
    def u(i):return m*m+i%m
    def v(j):return m*m+m+j%m
    # Reconstruct incidence from B labels as sets of A labels, independent
    # of discovery's A-oriented adjacency arrays.
    inc=[]
    for i in range(m):inc.append({p(i,j) for j in range(m)}|{u(i-1),u(i)})
    for j in range(m):inc.append({p(i,j) for i in range(m)}|{v(j-1),v(j)})
    for i,j in it.product(range(m),repeat=2):inc.append({p(a,b) for a in (i,i+1) for b in (j,j+1)}|{u(i),v(j)})
    rev=[{j+na for j,T in enumerate(inc) if i in T} for i in range(na)]
    stars=[];facets=[]
    for i,j in it.combinations(range(na),2):
        S=tuple(sorted(rev[i]&rev[j]))
        if len(S)==3:
            stars.append(((i,j),S));facets.extend((i,j)+T for T in it.combinations(S,2))
        S=tuple(sorted(inc[i]&inc[j]))
        if len(S)==3:stars.append(((i+na,j+na),S))
    assert len(stars)==12*m*m and len(facets)==len(set(facets))==18*m*m
    L=[tuple(p)+(sum(x*x for x in p),) for p in P]
    def vec(j,i):return tuple(x-y for x,y in zip(L[j],L[i]))
    def normal(i,j,k,l):
        a,b,c=vec(j,i),vec(k,i),vec(l,i)
        # 2x2 minors and Laplace (discovery used direct 3x3 determinant).
        m01=a[0]*b[1]-a[1]*b[0];m02=a[0]*b[2]-a[2]*b[0];m03=a[0]*b[3]-a[3]*b[0]
        m12=a[1]*b[2]-a[2]*b[1];m13=a[1]*b[3]-a[3]*b[1];m23=a[2]*b[3]-a[3]*b[2]
        return (-m12*c[3]+m13*c[2]-m23*c[1],m02*c[3]-m03*c[2]+m23*c[0],-m01*c[3]+m03*c[1]-m13*c[0],m01*c[2]-m02*c[1]+m12*c[0])
    def ori(I):
        i,j,k,l,e=I;N=normal(i,j,k,l);V=vec(e,i)
        return sum(a*b for a,b in zip(N,V))
    def sg(v):return (v>0)-(v<0)
    aff=ori_count=ap=am=op=om=0;zeroA=[];zeros=[];minA=minL=None
    for i,j,k,l in it.combinations(range(n),4):
        N=normal(i,j,k,l);a,b,c,d=N;x=d;aff+=1
        if not x:zeroA.append([i,j,k,l])
        else:
            ap+=x>0;am+=x<0
            v=abs(x)
            if minA is None or v<minA:minA=v
        x0,y0,z0,w0=L[i];base=a*x0+b*y0+c*z0+d*w0
        for e in range(l+1,n):
            x0,y0,z0,w0=L[e];x=a*x0+b*y0+c*z0+d*w0-base;ori_count+=1
            if not x:zeros.append([i,j,k,l,e])
            else:
                op+=x>0;om+=x<0;v=abs(x)
                if minL is None or v<minL:minL=v
    assert not zeroA and not zeros
    ridges=collections.Counter();occ=collections.Counter();fc=sc=0
    for F in facets:
        signs={sg(ori(F+(x,))) for x in range(n) if x not in F}
        assert len(signs)==1 and 0 not in signs;fc+=n-4
        ridges.update(it.combinations(F,3))
    assert set(ridges.values())=={2}
    for R,S in stars:
        W=R+S;D=ori(W);assert D
        occ.update(tuple(sorted(R+T)) for T in it.combinations(S,2))
        for e in range(n):
            if e in W:continue
            for j in range(5):
                assert sg(ori(W[:j]+(e,)+W[j+1:]))*sg(D)==(-1 if j<2 else 1);sc+=1
    assert set(occ)==set(facets) and set(occ.values())=={2}
    return {"m":m,"n":n,"aff":aff,"ori":ori_count,"ap":ap,"am":am,"op":op,"om":om,"zeroA":zeroA,"zeros":zeros,"minA":str(minA),"minL":str(minL),"facets":fc,"starChecks":sc,"ridges":len(ridges),"stars":len(stars),"facetCount":len(facets)}
def main():
    path=Path(sys.argv[1] if len(sys.argv)>1 else "manifest.json");man=json.loads(path.read_text());raw=(path.parent/man["raw_file"]).read_bytes()
    assert len(raw)==man["raw_bytes"] and hashlib.sha256(raw).hexdigest()==man["raw_sha256"]
    out=[]
    for bank in json.loads(raw)["banks"]:
        z=check(bank);out.append(z);print("MATCH",z["m"],z["ori"],z["stars"],flush=True)
    rep=(json.dumps(out,separators=(",",":"))+"\n").encode()
    assert len(rep)==man["replay_bytes"] and hashlib.sha256(rep).hexdigest()==man["replay_sha256"]
    print(rep.decode(),end="")
if __name__=="__main__":main()
