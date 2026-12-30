#!/usr/bin/env python3
"""Independent exact controls for inserting a common anchor into four DS3 permutation blocks."""
import itertools,random,json,hashlib
T=range(4)
def ds3_pair(w,a,b):
    r=0;p=None
    for z in w:
        if z in (a,b) and z!=p:p=z;r+=1
    return r<=4
def ds3(blocks):
    w=sum(blocks,())
    return all(ds3_pair(w,a,b) for a,b in itertools.combinations(set(w),2))
def sig_opts(mask):
    J=[j for j in T if mask>>j&1];out=[]
    for signs in itertools.product((False,True),repeat=len(J)):
        d=dict(zip(J,signs));w=sum(((("B","A") if d[j] else ("A","B")) if j in d else ("A",) for j in T),())
        if ds3_pair(w,"A","B"):out.append(d)
    return out
opts={mask:sig_opts(mask) for mask in range(1,15)}
force={(mask,j):({d[j] for d in oo}.pop() if len({d[j] for d in oo})==1 else None) for mask,oo in opts.items() for j in T if mask>>j&1}
def anchor(blocks):
    labels=sorted(set(sum(blocks,())));masks={a:sum(1<<j for j in T if a in blocks[j]) for a in labels}
    full=[a for a in labels if masks[a]==15]
    assert len(full)<=1
    if full:return blocks,False
    n=len(labels)
    new=[]
    for j,b in enumerate(blocks):
        f=[force[masks[a],j] for a in b]
        assert not any(f[i] is False and f[k] is True for i in range(len(f)) for k in range(i+1,len(f)))
        if j<2:cut=next((i for i,s in enumerate(f) if s is False),len(b))
        else:cut=max([0]+[i+1 for i,s in enumerate(f) if s is True])
        new.append(b[:cut]+(n,)+b[cut:])
    new=tuple(new)
    for a in labels:
        S={j:new[j].index(a)<new[j].index(n) for j in T if a in new[j]}
        assert S in opts[masks[a]],(blocks,a,S,opts[masks[a]])
    assert ds3(new)
    return new,True

from fractions import Fraction as F
import heapq,math
def mul(a,b):
    c=[F(0)]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):c[i+j]+=x*y
    return tuple(c)
def topo(nodes,edges):
    A={u:set() for u in nodes};I={u:0 for u in nodes}
    for a,b in edges:
        assert a!=b
        if b not in A[a]:A[a].add(b);I[b]+=1
    q=[a for a in A if I[a]==0];heapq.heapify(q);out=[]
    while q:
        a=heapq.heappop(q);out.append(a)
        for b in sorted(A[a]):
            I[b]-=1
            if not I[b]:heapq.heappush(q,b)
    assert len(out)==len(nodes),("DAG",nodes,edges)
    return out
def fill(order,fixed,lowers=None):
    lowers=lowers or {};out={};prev=F(0);k=0
    while k<len(order):
        a=order[k]
        if a in fixed:
            assert fixed[a]>prev and fixed[a]>lowers.get(a,0)
            out[a]=fixed[a];prev=out[a];k+=1;continue
        j=k+1
        while j<len(order) and order[j] not in fixed:j+=1
        lo=max([prev]+[lowers.get(b,0) for b in order[k:j]])
        hi=fixed[order[j]] if j<len(order) else lo+1
        assert lo<hi,("gap",order,fixed,lowers,lo,hi)
        for h in range(k,j):out[order[h]]=lo+(hi-lo)*F(h-k+1,j-k+1)
        prev=out[order[j-1]];k=j
    return out
def central(B0,B1,types,K):
    # paired magnitudes after scaling: type0 t/s=1, type3=K, D12 strict in-between.
    shared=set(B0)&set(B1)
    def node(a,j):return(a,0 if types[a]==0 else j)
    nodes={node(a,j) for j in (0,1) for a in shared}
    ed=[]
    for j,bl in enumerate((B0,B1)):
        bb=[node(a,j) for a in bl if a in shared]
        ed+=list(zip(bb,bb[1:]))
    for a in shared:
        assert types[a] in (0,3,'central')
        if types[a]!=0:ed.append((node(a,0),node(a,1)))
    seq=topo(nodes,ed);pos={u:F(i+1) for i,u in enumerate(seq)}
    s={a:pos[node(a,0)] for a in shared};t={a:pos[node(a,1)] for a in shared}
    H=sorted((a for a in shared if types[a]==3),key=s.get)
    mids=sorted((a for a in shared if types[a]=='central'),key=s.get)
    S=[];V=[]
    assert [t[a] for a in H]==sorted(t[a] for a in H)
    for g in range(len(H)+1):
        lo_s=s[H[g-1]] if g else F(0)
        hi_s=s[H[g]] if g<len(H) else F(len(seq)+1)
        ar=[a for a in mids if lo_s<s[a]<hi_s]
        lo=max([t[H[g-1]] if g else F(0)]+[s[a] for a in ar]+[t[a] for a in ar])
        hi=t[H[g]] if g<len(H) else lo+1
        if ar:assert lo<hi
        for i,a in enumerate(ar,1):S.append(s[a]);V.append(lo+(hi-lo)*F(i,len(ar)+1))
        if g<len(H):S.append(s[H[g]]);V.append(t[H[g]])
    assert all(x<y for x,y in zip(S,V)) and S==sorted(set(S)) and V==sorted(set(V))
    if S:
        def f(xs,ys,x):
            if x<=xs[0]:return x+ys[0]-xs[0]
            if x>=xs[-1]:return x+ys[-1]-xs[-1]
            j=next(j for j in range(len(xs)-1) if xs[j]<=x<=xs[j+1])
            return ys[j]+(ys[j+1]-ys[j])*(x-xs[j])/(xs[j+1]-xs[j])
        d=f(S,V,F(0))
        assert d>0
        def phi(x):
            k=0
            while x>=d:
                x=f(V,S,x);k+=1
                assert 0<=x and k<=10000*(len(seq)+1)
            return K**k*(1+(K-1)*x/d)
    else:
        def phi(x):return F(x+1)
    s2={a:phi(x) for a,x in s.items()};t2={a:phi(x) for a,x in t.items()}
    for a in shared:
        r=t2[a]/s2[a]
        assert (r==1 if types[a]==0 else r==K if types[a]==3 else 1<r<K),(a,r,types[a])
    return fill(B0,s2),fill(B1,t2)
# double cone port class: active pair + actual signs
CLASS={(0,1,'++'):'free',(0,1,'+-'):3,(0,1,'-+'):2,
       (0,2,'++'):3,(0,2,'+-'):1,
       (0,3,'--'):2,(0,3,'+-'):'free',(0,3,'++'):1,
       (1,2,'-+'):'central',
       (1,3,'--'):0,(1,3,'+-'):2,
       (2,3,'--'):'free',(2,3,'+-'):0,(2,3,'-+'):1}
def construct(blocks,cen):
    B,added=anchor(blocks)
    labels=sorted(set(sum(B,())));n=len(labels)
    A=next(a for a in labels if all(a in b for b in B))
    J={a:[j for j in T if a in B[j]] for a in labels}
    signs={(a,j):1 if B[j].index(a)<B[j].index(A) else -1 for a in labels if a!=A for j in J[a]}
    typ={a:next(j for j in T if j not in J[a]) if len(J[a])==3 else 'single' if len(J[a])==1 else CLASS[J[a][0],J[a][1],''.join('+' if signs[a,j]>0 else '-' for j in J[a])] for a in labels if a!=A}
    RP=[math.prod(cen[j]-cen[k] for k in T if k!=j) for j in T]
    def d(j,l):return RP[j]/((cen[j]-cen[l])*RP[l])
    def aabs(j,l):return abs(d(j,l))
    ports={(j,s):[a for a in B[j] if a!=A and signs[a,j]==s] for j in T for s in (-1,1)}
    for j in T:ports[j,1].reverse() # increasing magnitude
    mag={}
    r0=aabs(2,0)/aabs(1,0);r3=aabs(2,3)/aabs(1,3);K=r3/r0
    assert K>1
    x,y=central(ports[1,-1],ports[2,1],typ,K)
    mag.update({(a,1):v for a,v in x.items()});mag.update({(a,2):v*r0 for a,v in y.items()})
    # The t3 exclusive P0 and t0 exclusive N3; only lower bounds on their magnitudes.
    for j,s,l in ((0,1,3),(3,-1,0)):
        fixed={};lb={}
        for a in ports[j,s]:
            if typ[a]!=l:continue
            jj=next(k for k in J[a] if k!=j)
            assert (a,jj) in mag
            v=mag[a,jj]*aabs(j,l)/aabs(jj,l)
            if len(J[a])==3:fixed[a]=v
            else:lb[a]=v
        z=fill(ports[j,s],fixed,lb)
        mag.update({(a,j):v for a,v in z.items()})
    # Two end triples. Fill all local ports with monotone magnitude constraint.
    for l,P,shared in ((1,((0,1),(2,-1),(3,1)),0),(2,((0,-1),(1,1),(3,-1)),3)):
        def node(a,j):return(a,-1 if typ[a]==l and len(J[a])==3 else j)
        nodes={node(a,j) for j,s in P for a in ports[j,s]}
        ed=[]
        for j,s in P:
            aa=[node(a,j) for a in ports[j,s]]
            ed+=list(zip(aa,aa[1:]))
        for a in labels:
            if a!=A and typ[a]==l and len(J[a])==2:
                j,k=J[a]
                ed.append((node(a,k),node(a,j)) if l%2 else (node(a,j),node(a,k)))
        seq=topo(nodes,ed)
        fix={node(a,j):mag[a,j]/aabs(j,l) for j,s in P if j==shared for a in ports[j,s]}
        yy=fill(seq,fix)
        for j,s in P:
            for a in ports[j,s]:
                v=yy[node(a,j)]*aabs(j,l)
                if (a,j) in mag:assert v==mag[a,j]
                else:mag[a,j]=v
    assert set(mag)==set(signs)
    for (j,s),P in ports.items():assert all(mag[a,j]<mag[b,j] for a,b in zip(P,P[1:])),(B,j,s,mag)
    L=[]
    for l in T:
        p=(F(1,RP[l]),)
        for j in T:
            if j!=l:p=mul(p,(-cen[j],1))
        L.append(p)
    def interp(v):return tuple(sum(v[j]*L[j][h] for j in T) for h in T)
    vals={};Q={};sl={}
    for a in labels:
        v=[F(0)]*4;M=[l for l in T if l not in J[a]]
        if a==A:assert not M
        elif len(M)==1:
            j=J[a][0];v[M[0]]=signs[a,j]*mag[a,j]/d(j,M[0])
        elif len(M)==2:
            j,k=J[a];l,m=M
            U=signs[a,j]*mag[a,j];V=signs[a,k]*mag[a,k]
            det=d(j,l)*d(k,m)-d(j,m)*d(k,l)
            v[l]=(U*d(k,m)-V*d(j,m))/det;v[m]=(d(j,l)*V-d(k,l)*U)/det
        else:
            assert len(M)==3;j=J[a][0]
            for l in M:v[l]=1
            target=signs[a,j]*mag[a,j];diff=target-sum(d(j,l)*v[l] for l in M)
            if diff:
                l=next(l for l in M if d(j,l)*diff>0)
                v[l]+=diff/d(j,l)
        assert all(v[l]>0 for l in M),(B,a,v,typ.get(a),cen)
        vals[a]=v;Q[a]=interp(v)
        for j in J[a]:
            sl[a,j]=sum(h*Q[a][h]*cen[j]**(h-1) for h in (1,2,3))
            assert sl[a,j]==(0 if a==A else signs[a,j]*mag[a,j])
    beta={a:[F(0)]*4 for a in labels};gaps=[]
    for j,b in enumerate(B):
        for k in range(1,len(b)):
            a,c=b[k-1:k+1];dd=sl[a,j]-sl[c,j];assert dd>0
            gaps.append(dd);beta[c][j]=beta[a][j]+k*dd
    C={a:interp(beta[a]) for a in labels}
    M=max([F(1)]+[abs(v) for p in list(Q.values())+list(C.values()) for v in p])
    gamma=min([F(1)]+[v for vs in vals.values() for v in vs if v>0]+[g/2 for g in gaps])
    sep=min(cen[j+1]-cen[j] for j in range(3));H=max(abs(c) for c in cen)+1
    zz=max(F(n+1),F(2*(n+1))/sep,1000*M*(n+1)**2*(H+1)**3/gamma)
    D=(zz.numerator+zz.denominator-1)//zz.denominator
    pol={a:tuple(Q[a][h]+C[a][h]/D for h in T) for a in labels}
    scale=math.lcm(*(v.denominator for p in pol.values() for v in p))
    ip={a:tuple(int(v*scale) for v in p) for a,p in pol.items()}
    sam=[(cen[j]+F(2*h+1,2*D),a) for j,b in enumerate(B) for h,a in enumerate(b)]
    checks=0;prev=None
    for tt,a in sam:
        assert prev is None or prev<tt;prev=tt
        u,v=tt.numerator,tt.denominator
        def power(p):return sum(p[h]*u**h*v**(3-h) for h in T)
        baseline=power(ip[a])
        for b,p in ip.items():
            if b!=a:assert power(p)>baseline,(B,a,b,tt);checks+=1
    bits=max([D.bit_length(),scale.bit_length()]+[abs(v).bit_length() for p in ip.values() for v in p])
    return len(sam),checks,bits,ip,[(v.numerator,v.denominator,a) for v,a in sam],added
def main():
    sha=hashlib.sha256();total=[0,0,0,0,0]
    centers=tuple(map(F,range(4)))
    def record(B,stats,cen=centers):
        r,s,b,p,t,ad=construct(B,cen);stats[0]+=1;stats[1]+=r;stats[2]+=s;stats[3]=max(stats[3],b);stats[4]+=ad
        sha.update(json.dumps([B,p,t],sort_keys=True,separators=(',',':')).encode()+b'\n')
    def printstat(kind,stats,**kw):
        print(json.dumps(dict(kind=kind,**kw,valid=stats[0],rows=stats[1],strict_signs=stats[2],max_integer_bits=stats[3],new_anchors=stats[4])),flush=True)
        for i in (0,1,2,4):total[i]+=stats[i]
        total[3]=max(total[3],stats[3])
    for n in range(1,4):
        stock=[p for k in range(n+1) for p in itertools.permutations(range(n),k)]
        stats=[0]*5;canon=0
        for B in itertools.product(stock,repeat=4):
            if list(dict.fromkeys(sum(B,())))!=list(range(n)):continue
            canon+=1
            if ds3(B):record(B,stats)
        printstat('exhaustive',stats,n=n,canonical=canon)
    rng=random.Random(334432)
    for n in (4,6,8,12,16):
        stats=[0]*5;seen=set()
        for _ in range(5000):
            masks=[rng.randrange(1,16) for _ in range(n)]
            S=[[a for a in range(n) if masks[a]>>j&1] for j in T]
            B=tuple(tuple(rng.sample(x,len(x))) for x in S)
            if not ds3(B):continue
            m={a:i for i,a in enumerate(dict.fromkeys(sum(B,())))}
            B=tuple(tuple(m[a] for a in b) for b in B)
            if B in seen:continue
            seen.add(B);record(B,stats)
        printstat('random_independent',stats,n=n,attempts=5000)
    # Independent DS pair-checked incremental insertion, including high occupancy.
    def generate(n):
        B=[[] for _ in T]
        for a in range(n):
            masks=list(range(1,16));rng.shuffle(masks)
            if rng.randrange(3):masks.sort(key=int.bit_count,reverse=True)
            found=False
            for mask in masks:
                J=[j for j in T if mask>>j&1]
                for _ in range(20):
                    V=[b.copy() for b in B]
                    for j in J:V[j].insert(rng.randrange(len(V[j])+1),a)
                    if ds3(tuple(map(tuple,V))):B=V;found=True;break
                if found:break
            assert found
        return tuple(map(tuple,B))
    for n in (8,16,32,64):
        stats=[0]*5
        for i in range(40 if n<=16 else 12 if n==32 else 4):
            B=generate(n);assert ds3(B);record(B,stats)
        printstat('random_incremental',stats,n=n)
    for i,cs in enumerate(((-10,-2,1,40),(-3,F(-1,2),F(7,5),9),(0,F(1,100),F(1,99),1),(-4,-3,-2,F(200,3)))):
        stats=[0]*5;cs=tuple(map(F,cs))
        for k in range(20):
            B=generate(12);record(B,stats,cs)
        printstat('unequal_rational_centers',stats,case=i,centers=list(map(str,cs)))
    print(json.dumps(dict(valid=total[0],rows=total[1],strict_signs=total[2],max_integer_bits=total[3],new_anchors=total[4],sha256=sha.hexdigest())),flush=True)
if __name__=='__main__':main()
