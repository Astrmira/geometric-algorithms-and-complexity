#!/usr/bin/env python3
"""Exact replay: DS2 block + permutation DS3 weak realization."""
from fractions import Fraction as F
from itertools import combinations
import heapq,random,json,math,hashlib
def ds(w,r):
    for a,b in combinations(sorted(set(w)),2):
        p=None;c=0
        for x in w:
            if x in (a,b) and x!=p:p=x;c+=1
        if c>r+1:return False
    return True
def compress(w):
    return tuple(x for i,x in enumerate(w) if i==0 or w[i-1]!=x)
def topo(nodes,edges):
    A={u:set() for u in nodes};I={u:0 for u in nodes}
    for a,b in edges:
        if b not in A[a]:A[a].add(b);I[b]+=1
    q=[a for a in A if not I[a]];heapq.heapify(q);out=[]
    while q:
        a=heapq.heappop(q);out.append(a)
        for b in sorted(A[a]):
            I[b]-=1
            if not I[b]:heapq.heappush(q,b)
    assert len(out)==len(nodes),(nodes,edges)
    return out

def forest(w):
    labels=sorted(set(w));sp={a:(w.index(a),len(w)-1-w[::-1].index(a)) for a in labels}
    anc=[(a,b) for a,(i,j) in sp.items() for b,(k,l) in sp.items() if i<k<=l<j]
    par={}
    for a in labels:
        up=[b for b,c in anc if c==a]
        par[a]=min(up,key=lambda b:sp[b][1]-sp[b][0]) if up else None
    def root(a):
        while par[a] is not None:a=par[a]
        return a
    return sp,anc,par,{a:root(a) for a in labels}
def compatible(L,R):
    _,a,_,r=forest(L);_,b,_,s=forest(R);C=set(L)&set(R)
    return all(s[i]!=s[j] for i,j in a if i in C and j in C) and all(r[i]!=r[j] for i,j in b if i in C and j in C)
def complete(w,z,rev):
    # Insert absent labels as singleton roots with the opposite forest ancestor order.
    sp,anc,par,root=forest(w);other=forest(z)[1]
    old=sorted(set(root.values()),key=lambda a:sp[a][0]);new=sorted(set(z)-set(w))
    nodes=old+new
    rr={a:root[a] if a in root else a for a in set(w+z)}
    edges=list(zip(old,old[1:]))
    for a,b in other:
        i,j=(rr[b],rr[a]) if rev else (rr[a],rr[b])
        assert i!=j;edges.append((i,j))
    order=topo(nodes,edges)
    out=sum(((a,) if a in new else w[sp[a][0]:sp[a][1]+1] for a in order),())
    assert ds(out,2) and set(out)==set(w+z)
    return out
def quad_profiles(w,curv):
    sp,anc,par,root=forest(w);n=len(sp);m=len(w);K=m+1;roots=sorted(set(root.values()),key=lambda a:sp[a][0])
    q={a:(F(0),F(0),F(curv[a])) for a in roots};rootH={};h=F(0)
    for i,a in enumerate(roots):
        if i:h+=F(sp[roots[i-1]][1]+sp[a][0]+2,2*K)
        rootH[a]=h
    pending=[a for a in sp if a not in q]
    while pending:
        old=len(pending)
        for a in pending[:]:
            p=par[a]
            if p not in q:continue
            l,r=sp[a];lo=F(2*l+1,2*K);hi=F(2*r+3,2*K);c=(lo+hi)/2;rho=(hi-lo)/2
            z=curv[a]-curv[p];assert z>0
            b=q[p];q[a]=(b[0]+z*(c*c-rho*rho),b[1]-2*z*c,F(curv[a]))
            pending.remove(a)
        assert len(pending)<old
    rootSlope={a:-i for i,a in enumerate(roots)};checks=0;macro=0;mingap=F(1)
    for i,a in enumerate(w):
        s=F(i+1,K);ra=root[a];v=rootSlope[ra]*s+rootH[ra]
        for b in roots:
            if b==ra:continue
            gap=rootSlope[b]*s+rootH[b]-v;assert gap>0;mingap=min(mingap,gap);macro+=1
        v=sum(q[a][h]*s**h for h in range(3))
        for b in sp:
            if b==a or root[b]!=ra:continue
            gap=sum(q[b][h]*s**h for h in range(3))-v;assert gap>0;mingap=min(mingap,gap);checks+=1
    return q,{a:rootH[root[a]] for a in sp},rootSlope,root,mingap,checks,macro
def construct(L,R):
    assert ds(L,2) and ds(R,2) and ds(L+R,3) and compatible(L,R)
    L2=complete(L,R,True);R2=complete(R,L,False)
    assert ds(L2+R2,3) and compatible(L2,R2)
    labels=sorted(set(L2));n=len(labels)
    _,_,_,rl=forest(L2);_,_,_,rr=forest(R2)
    rootsL=sorted(set(rl.values()),key=L2.index);rootsR=sorted(set(rr.values()),key=R2.index)
    a={x:-rootsR.index(rr[x]) for x in labels};b={x:-rootsL.index(rl[x]) for x in labels}
    CL={x:-a[x]-2*b[x] for x in labels};CR={x:2*a[x]+b[x] for x in labels}
    QL,hL,_,_,gL,cl,ml=quad_profiles(L2,CL);QR,hR,_,_,gR,cr,mr=quad_profiles(R2,CR)
    B={};C={};Q={}
    for x in labels:
        gl,bl,_=QL[x];gr,br,_=QR[x];hl=hL[x];hr=hR[x]
        B[x]=(hl,bl,3*(hr-hl)-2*bl-br,2*(hl-hr)+bl+br)
        C[x]=(gl,gr-gl,0,0)
        Q[x]=(0,b[x],-a[x]-2*b[x],a[x]+b[x])
    M=max([F(1)]+[abs(F(v)) for P in (B,C,Q) for p in P.values() for v in p]);G=min(gL,gR)
    z=max(F(4),1000*M/G);D=(z.numerator+z.denominator-1)//z.denominator;de=F(1,D)
    pol={x:tuple(Q[x][h]+de*B[x][h]+de*de*C[x][h] for h in range(4)) for x in labels}
    scale=math.lcm(*(v.denominator for p in pol.values() for v in p));ip={x:tuple(int(v*scale) for v in p) for x,p in pol.items()}
    sam=[(de*F(i+1,len(L2)+1),x) for i,x in enumerate(L2)]+[(1+de*F(i+1,len(R2)+1),x) for i,x in enumerate(R2)]
    s=0
    for tt,x in sam:
        u,v=tt.numerator,tt.denominator
        def val(p):return sum(p[h]*u**h*v**(3-h) for h in range(4))
        vx=val(ip[x])
        for y,p in ip.items():
            if y!=x:assert val(p)>vx,(L,R,x,y);s+=1
    bits=max([scale.bit_length(),D.bit_length()]+[abs(v).bit_length() for p in ip.values() for v in p])
    return len(sam),s,cl+cr,ml+mr,bits,ip,[(t.numerator,t.denominator,x) for t,x in sam]
def allwords(n):
    def rec(w,m):
        if m==n:yield w
        for a in range(min(n,m+1)):
            if w and a==w[-1]:continue
            if ds(w+(a,),3):yield from rec(w+(a,),max(m,a+1))
    yield from rec((),0)
def main():
    sha=hashlib.sha256();tot=[0,0,0,0,0,0]
    def record(L,R):
        rows,s,q,m,b,p,t=construct(L,R);stats[0]+=1;stats[1]+=rows;stats[2]+=s;stats[3]+=q;stats[4]+=m;stats[5]=max(stats[5],b)
        sha.update(json.dumps([L,R,p,t],sort_keys=True,separators=(',',':')).encode()+b'\n')
    def report(k,**kw):
        print(json.dumps(dict(kind=k,**kw,valid=stats[0],rows=stats[1],strict_signs=stats[2],within_root_quadratic_signs=stats[3],root_line_signs=stats[4],max_integer_bits=stats[5])),flush=True)
        for i in range(5):tot[i]+=stats[i]
        tot[5]=max(tot[5],stats[5])
    for n in range(1,5):
        stats=[0]*6;words=cuts=reject=0
        for w in allwords(n):
            words+=1
            for k in range(len(w)+1):
                L,R=w[:k],w[k:]
                if ds(L,2) and ds(R,2):
                    cuts+=1
                    if compatible(L,R):record(L,R)
                    else:reject+=1
        report('exhaustive',n=n,words=words,two_ds2_cuts=cuts,unsupported=reject)
    rng=random.Random(612340)
    for p,q in ((1,16),(2,8),(4,8),(8,8)):
        stats=[0]*6;mx=0
        for step in range(16):
            AA=list(range(p));DD=list(range(p,p+q));XX={(i,j):p+q+i*q+j for i in range(p) for j in range(q)}
            L=[]
            for i in range(p):
                L.append(AA[i]);order=list(range(q));rng.shuffle(order)
                for j in order:L.extend([XX[i,j],AA[i]])
            L.extend(DD)
            R=AA.copy()
            for j in range(q):
                R.append(DD[j]);order=list(range(p));rng.shuffle(order)
                for i in order:R.extend([XX[i,j],DD[j]])
            if step:
                mask=[rng.randrange(1,4) for _ in range(p+q+p*q)];L=compress(tuple(a for a in L if mask[a]&1));R=compress(tuple(a for a in R if mask[a]&2))
            else:L,R=tuple(L),tuple(R)
            assert ds(L,2) and ds(R,2) and ds(L+R,3) and compatible(L,R);record(L,R)
            mx=max(mx,max((L+R).count(a) for a in set(L+R)))
        report('random_grid_forest',p=p,q=q,n=p+q+p*q,max_occurrence=mx)
    print(json.dumps(dict(valid=tot[0],rows=tot[1],strict_signs=tot[2],within_root_quadratic_signs=tot[3],root_line_signs=tot[4],max_integer_bits=tot[5],sha256=sha.hexdigest())),flush=True)
if __name__=='__main__':main()
