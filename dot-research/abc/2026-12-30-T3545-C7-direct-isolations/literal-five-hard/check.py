#!/usr/bin/env python3
"""Exact independent check of the five targeted nonuniform cubic banks."""
import json,sys,itertools,hashlib
import sympy as sp
X=sp.symbols('t')
def ds(w,n):
    for a,b in itertools.combinations(range(n),2):
        last=-1;r=0
        for j in w:
            if j in (a,b) and j!=last:last=j;r+=1
        if r>4:return False
    return True
def check(DAT):
    hash=hashlib.sha256();total=[0,0,0,0]
    for d in DAT:
        w=[ord(x)-65 for x in d['word']];C=d['coeff'];D=d['D'];tt=d['times'];n=len(C)
        assert len(w)==len(tt) and sorted(set(tt))==tt and len(set(w))==n and ds(w,n)
        slots=0
        for i in range(len(w)+1):
            for a in range(n):
                if (i and w[i-1]==a) or (i<len(w) and w[i]==a):continue
                assert not ds(w[:i]+[a]+w[i:],n);slots+=1
        def power(p,t):return sum(c*t**h*D**(3-h) for h,c in enumerate(p))
        g=min(power(C[j],t)-power(C[a],t) for a,t in zip(w,tt) for j in range(n) if j!=a)
        assert g>0 and g==int(d['minGap'])
        # Exact full-axis root inventory; polynomials evaluated at physical x=t/D.
        P=[sp.Poly(sum(c*X**h for h,c in enumerate(p)),X,domain=sp.QQ) for p in C]
        roots=[]
        for a,b in itertools.combinations(range(n),2):
            q=P[a]-P[b];assert q.degree()>=0 and not q.is_zero
            assert sp.gcd(q,q.diff()).degree()==0,(d['word'],a,b,q)
            for it,m in q.intervals(eps=sp.Rational(1,10**20)):
                assert m==1
                roots.append((it[0],it[1],a,b))
        roots.sort()
        assert all(x[1]<y[0] for x,y in zip(roots,roots[1:])),(d['word'],roots)
        tests=[roots[0][0]-1]+[(x[1]+y[0])/2 for x,y in zip(roots,roots[1:])]+[roots[-1][1]+1]
        winners=[]
        for x in tests:
            p=sorted((q.eval(x),a) for a,q in enumerate(P))
            assert p[0][0]<p[1][0]
            if not winners or p[0][1]!=winners[-1]:winners.append(p[0][1])
        assert winners==w,(d['word'],winners)
        o=dict(word=d['word'],N=n,samples=len(w),strict_signs=len(w)*(n-1),maximal_insertion_slots=slots,all_real_root_intervals=len(roots),whole_axis_word=''.join(chr(65+a) for a in winners),minGap=str(g));print(json.dumps(o),flush=True)
        total=[total[0]+len(w),total[1]+o['strict_signs'],total[2]+slots,total[3]+len(roots)]
        hash.update(json.dumps(d,sort_keys=True,separators=(',',':')).encode()+b'\n')
    print(json.dumps(dict(banks=len(DAT),samples=total[0],strict_signs=total[1],maximal_slots=total[2],real_roots=total[3],sha256=hash.hexdigest())),flush=True)
if __name__=='__main__':check(json.load(open(sys.argv[1])))
