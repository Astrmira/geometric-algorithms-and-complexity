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

def complete_pair(L,R):
    def add(L,R):
        while set(L)-set(R):
            b=min(set(L)-set(R));sp,anc,_,_=forest(L)
            P=[a for a,c in anc if c==b and a in R]
            k=max([0]+[len(R)-R[::-1].index(a) for a in P])
            R=R[:k]+(b,)+R[k:]
            assert ds(R,2) and ds(L+R,3),(L,R,b)
        return R
    R2=add(L,R);L2=add(R2[::-1],L[::-1])[::-1]
    assert ds(L2,2) and ds(R2,2) and ds(L2+R2,3) and set(L2)==set(R2)
    return L2,R2
def make_quad(w,pos,alpha,K):
    # w contains repeated group labels, pos are original integer sample indices.
    sp,anc,par,root=forest(w);roots=sorted(set(root.values()),key=lambda a:sp[a][0]);Q={}
    M=math.ceil(4*(len(alpha)+1)*K*(1+max(map(abs,alpha.values()))))
    h=F(0)
    for i,a in enumerate(roots):
        if i:
            b=roots[i-1];h+=(pos[sp[b][1]]+pos[sp[a][0]])/2
        Q[a]=(M*h,F(-M*i),alpha[a])
    todo=[a for a in alpha if a not in Q]
    while todo:
        old=len(todo)
        for a in todo[:]:
            b=par[a]
            if b not in Q:continue
            l,r=sp[a];lo=pos[l]-F(1,2*K);hi=pos[r]+F(1,2*K)
            c=(lo+hi)/2;rad=(hi-lo)/2;d=alpha[a]-alpha[b];assert d>0
            z=Q[b];Q[a]=(z[0]+d*(c*c-rad*rad),z[1]-2*d*c,alpha[a]);todo.remove(a)
        assert len(todo)<old
    checks=0
    for a,t in zip(w,pos):
        p=sum(Q[a][h]*t**h for h in range(3))
        for b in alpha:
            if b!=a:assert sum(Q[b][h]*t**h for h in range(3))>p;checks+=1
    return Q,checks
def construct(L,R):
    assert ds(L,2) and ds(R,2) and ds(L+R,3)
    L2,R2=complete_pair(L,R);labs=sorted(set(L2));n=len(labs)
    A={x:{0:F(0)} for x in labs};B={x:{} for x in labs};C={x:{0:F(0)} for x in labs};D={x:{} for x in labs}
    Pl={};Pr={};qchecks=0
    def get(FJ,x,k):return FJ[x].get(k,F(0))
    def U(x,k):return -3*get(A,x,k)-2*get(B,x,k)+3*get(C,x,k)-get(D,x,k)
    def V(x,k):return 2*get(A,x,k)+get(B,x,k)-2*get(C,x,k)+get(D,x,k)
    def Z(x,k):return 3*get(A,x,k)+get(B,x,k)-3*get(C,x,k)+2*get(D,x,k)
    def init(w,FV,FD):
        sp,anc,par,root=forest(w);roots=sorted(set(root.values()),key=lambda x:sp[x][0]);K=len(w)+1;inter={};h=F(0)
        for i,a in enumerate(roots):
            if i:h+=F(sp[roots[i-1]][1]+sp[a][0]+2,2*K)
            inter[a]=(h,F(-i))
        for x in labs:FV[x][1],FD[x][0]=inter[root[x]]
        for i,x in enumerate(w):
            t=F(i+1,K)
            for y in labs:
                if root[x]!=root[y]:assert FV[x][1]+FD[x][0]*t<FV[y][1]+FD[y][0]*t
        return root
    Pl=init(L2,A,B);Pr=init(R2,C,D);parts=[(len(set(Pl.values())),len(set(Pr.values())))]
    def refine(w,P,k,left):
        nonlocal qchecks
        classes={}
        for x in labs:classes.setdefault(P[x],[]).append(x)
        AA,BB=(A,B) if left else (C,D);cu=U if left else Z;new={}
        K=len(w)+1
        for S in classes.values():
            st=set(S);w0=tuple(x for x in w if x in st);sp,anc,par,root=forest(w0)
            al={x:cu(x,k-2) for x in S}
            assert len({V(x,k-3) for x in S})==1,(L,R,k,left,S)
            assert all(al[a]<=al[b] for a,b in anc),(L,R,k,left,S,al)
            def grp(a):
                while par[a] is not None and al[par[a]]==al[a]:a=par[a]
                return a
            group={a:grp(a) for a in S}
            wg=tuple(group[x] for x in w0);pos=[F(i+1,K) for i,x in enumerate(w) if x in st]
            assert ds(wg,2)
            Q,ch=make_quad(wg,pos,{g:al[g] for g in set(group.values())},K);qchecks+=ch
            for x in S:
                gam,bet,_=Q[group[x]]
                AA[x][k]=gam;BB[x][k-1]=bet;new[x]=group[x]
        return new
    k=1
    while len(set(Pl.values()))<n or len(set(Pr.values()))<n:
        k+=1;oldL,oldR=Pl,Pr
        Pl=refine(L2,oldL,k,True);Pr=refine(R2,oldR,k,False)
        for X,Y in ((Pl,oldR),(Pr,oldL)):
            for a,b in combinations(labs,2):
                if X[a]==X[b]:assert Y[a]==Y[b],(L,R,k,a,b,X,Y)
        parts.append((len(set(Pl.values())),len(set(Pr.values()))))
        assert parts[-1]!=parts[-2] or parts[-1]==(n,n),(L,R,parts)
        assert k<=2*n+1
    # Actual local coefficient polynomials in delta via exact Hermite endpoint formula.
    bound=F(1,4);serieschecks=0;maxJetBits=0
    for x in labs:
        for v in list(A[x].values())+list(B[x].values())+list(C[x].values())+list(D[x].values()):maxJetBits=max(maxJetBits,abs(v.numerator).bit_length(),v.denominator.bit_length())
    for w,left in ((L2,True),(R2,False)):
        K=len(w)+1
        for h,a in enumerate(w):
            s=F(h+1,K)
            def seq(x):
                AA,BB=(A,B) if left else (C,D);cu=U if left else Z
                return [get(AA,x,j)+get(BB,x,j-1)*s+cu(x,j-2)*s*s+V(x,j-3)*s**3 for j in range(k+4)]
            aa=seq(a)
            for b in labs:
                if b==a:continue
                bb=seq(b);q=[v-u for u,v in zip(aa,bb)]
                j=next(i for i,x in enumerate(q) if x)
                assert q[j]>0,(L,R,k,h,a,b,q,parts)
                tail=sum(abs(x) for x in q[j+1:])
                if tail:bound=min(bound,q[j]/(2*tail))
                serieschecks+=1
    scale=math.ceil(1/bound)+1;delta=F(1,scale)
    def ev(FJ,a):return sum(v*delta**j for j,v in FJ[a].items())
    Q={}
    for x in labs:
        av,bv,cv,dv=(ev(FJ,x) for FJ in (A,B,C,D))
        Q[x]=(av,bv,-3*av-2*bv+3*cv-dv,2*av+bv-2*cv+dv)
    sc=math.lcm(*(v.denominator for p in Q.values() for v in p))
    IP={a:tuple(int(v*sc) for v in p) for a,p in Q.items()}
    sam=[(delta*F(i+1,len(L2)+1),x) for i,x in enumerate(L2)]+[(1+delta*F(i+1,len(R2)+1),x) for i,x in enumerate(R2)]
    signs=0
    for t,a in sam:
        u,v=t.numerator,t.denominator
        def val(p):return sum(p[h]*u**h*v**(3-h) for h in range(4))
        va=val(IP[a])
        for b,p in IP.items():
            if b!=a:assert val(p)>va,(L,R,k,a,b);signs+=1
    bits=max([sc.bit_length(),scale.bit_length()]+[abs(v).bit_length() for p in IP.values() for v in p])
    assert signs==serieschecks
    return len(sam),signs,qchecks,k,bits,maxJetBits,IP,[(t.numerator,t.denominator,a) for t,a in sam],parts
def allwords(n):
    def rec(w,m):
        if m==n:yield w
        for a in range(min(n,m+1)):
            if w and a==w[-1]:continue
            if ds(w+(a,),3):yield from rec(w+(a,),max(m,a+1))
    yield from rec((),0)
def main():
    sha=hashlib.sha256();tot=[0,0,0,0,0,0,0];deep=None
    def record(L,R):
        nonlocal deep
        rows,s,q,k,b,j,p,t,part=construct(L,R);stats[0]+=1;stats[1]+=rows;stats[2]+=s;stats[3]+=q;stats[4]=max(stats[4],k);stats[5]=max(stats[5],b);stats[6]=max(stats[6],j)
        if deep is None or k>deep[0]:deep=(k,L,R,part);print(json.dumps(dict(new_depth=deep)),flush=True)
        sha.update(json.dumps([L,R,p,t],sort_keys=True,separators=(',',':')).encode()+b'\n')
    def report(kind,**kw):
        print(json.dumps(dict(kind=kind,**kw,valid=stats[0],rows=stats[1],strict_signs=stats[2],refinement_quadratic_signs=stats[3],max_level=stats[4],max_integer_bits=stats[5],max_jet_bits=stats[6])),flush=True)
        for i in range(4):tot[i]+=stats[i]
        for i in range(4,7):tot[i]=max(tot[i],stats[i])
    for n in range(1,5):
        stats=[0]*7;words=0
        for w in allwords(n):
            words+=1
            for k in range(len(w)+1):
                L,R=w[:k],w[k:]
                if ds(L,2) and ds(R,2):record(L,R)
        report('exhaustive',n=n,words=words)
    rng=random.Random(688512)
    # Both sides initially arbitrary independent permutations. Incremental legal
    # repeated-label insertion makes arbitrary mixtures of both laminar forests.
    for n in (6,10,16,24,40):
        stats=[0]*7
        rounds=30 if n<=16 else 10
        for z in range(rounds):
            L=list(range(n));R=rng.sample(L,n)
            for _ in range(6*n):
                j=rng.randrange(2);W=(L,R)[j];i=rng.randrange(len(W)+1);a=rng.randrange(n)
                if (i and W[i-1]==a) or (i<len(W) and W[i]==a):continue
                W.insert(i,a)
                if not ds(W,2) or not ds(L+R,3):W.pop(i)
            masks=[rng.randrange(1,4) if z%2 else 3 for _ in range(n)]
            L=compress(tuple(a for a in L if masks[a]&1));R=compress(tuple(a for a in R if masks[a]&2))
            assert ds(L,2) and ds(R,2) and ds(L+R,3);record(L,R)
        report('incremental_two_forests',n=n,attempts=rounds)
    print(json.dumps(dict(valid=tot[0],rows=tot[1],strict_signs=tot[2],refinement_quadratic_signs=tot[3],max_level=tot[4],max_integer_bits=tot[5],max_jet_bits=tot[6],deepest=deep,sha256=sha.hexdigest())),flush=True)

def depth_main():
    L=R=(0,);sha=hashlib.sha256()
    for n in range(1,33):
        if n==1:origL,origR=(),R
        elif n%2==0:
            a=n-1;L=L+(a,);R=(a,)+R+(a,)
            # Delete the new label's singleton on the opposite side.
            origL,origR=L[:-1],R
        else:
            a=n-1;L=(a,)+L+(a,);R=(a,)+R
            origL,origR=L,R[1:]
        assert all(a!=b for a,b in zip(origL+origR,(origL+origR)[1:]))
        assert complete_pair(origL,origR)==(L,R)
        rows,sg,q,k,b,j,p,t,parts=construct(origL,origR)
        assert k==n,(n,parts)
        sha.update(json.dumps([origL,origR,p,t],sort_keys=True,separators=(',',':')).encode()+b'\n')
        if n<=8 or n%8==0:print(json.dumps(dict(n=n,level=k,rows=rows,strict_signs=sg,quadratic_signs=q,bits=b,jet_bits=j,partitions=parts)),flush=True)
    print(json.dumps(dict(sha256=sha.hexdigest(),n_max=32)),flush=True)
if __name__=='__main__':depth_main()
