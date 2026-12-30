"""Exact witness verifier for C7 maximal sampled cubic words.
Usage: python check.py bank-00.json ... bank-18.json
Each row [word, D, integer_time_numerators, coeffs_in_ascending_degree, min_raw_gap].
Rational sample times t_i / D. A generic perturbation preserves all strict
inequalities; the compressed whole-axis winner sequence is DS3 by the cubic
root limit. Maximality under single insertion forces that exact sequence.
"""
import json,sys,hashlib,collections
def ds(w):
    if any(a==b for a,b in zip(w,w[1:])):return False
    A=sorted(set(w))
    for i,a in enumerate(A):
        for b in A[:i]:
            last=None;r=0
            for c in w:
                if c in (a,b) and c!=last:last=c;r+=1
            if r>4:return False
    return True
def check(rows):
    seen=set();signs=samples=slots=0;gmin=None;bits=0;byN=collections.Counter()
    for w,D,T,C,raw in rows:
        A=sorted(set(w));n=len(A)
        assert w not in seen and A==list('ABCDEFGHIJ'[:n]) and D>0
        seen.add(w);assert ds(w) and len(T)==len(w) and len(C)==n
        assert all(len(v)==4 and all(type(q)==int for q in v) for v in C)
        assert all(type(t)==int for t in T) and all(a<b for a,b in zip(T,T[1:]))
        G=None
        for t,a in zip(T,w):
            V=[sum(c*t**k*D**(3-k) for k,c in enumerate(p)) for p in C]
            v=V[ord(a)-65]
            for b,y in zip(A,V):
                if a!=b:
                    g=y-v;assert g>0
                    G=g if G is None else min(G,g);signs+=1
        assert G==int(raw)
        gmin=G if gmin is None else min(gmin,G)
        for i in range(len(w)+1):
            for a in A:
                if (i and w[i-1]==a) or (i<len(w) and w[i]==a):continue
                assert not ds(w[:i]+a+w[i:]);slots+=1
        samples+=len(w);byN[n]+=1;bits=max(bits,max(abs(v).bit_length() for p in C for v in p))
    return dict(banks=len(rows),samples=samples,strict_signs=signs,prohibited_insertion_slots=slots,byN=dict(byN),min_raw_gap=str(gmin),max_coeff_bits=bits),seen
if __name__=='__main__':
    allrows=[]
    for f in sys.argv[1:]:
        blob=open(f,'rb').read();rows=json.loads(blob)
        stats,_=check(rows);stats['file']=f;stats['sha256']=hashlib.sha256(blob).hexdigest();print(json.dumps(stats))
        allrows+=rows
    if len(sys.argv)>2:
        stats,_=check(allrows);print(json.dumps(stats))
