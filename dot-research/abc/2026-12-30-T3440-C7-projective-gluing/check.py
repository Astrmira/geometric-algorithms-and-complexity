#!/usr/bin/env python3
"""Exact projective two-bank gluing through one common boundary label."""
from fractions import Fraction as F
from random import Random
import math,json,hashlib
def add(a,b):
    c=[F(0)]*max(len(a),len(b))
    for i,x in enumerate(a):c[i]+=x
    for i,x in enumerate(b):c[i]+=x
    return tuple(c)
def scale(a,v):return tuple(v*x for x in a)
def mul(a,b):
    c=[F(0)]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):c[i+j]+=x*y
    return tuple(c)
def powp(a,k):
    z=(F(1),)
    for _ in range(k):z=mul(z,a)
    return z
def val(p,t):return sum(x*t**h for h,x in enumerate(p))
def transform(p,N,D):
    c=(F(0),)*4
    for k in range(4):c=add(c,scale(mul(powp(N,k),powp(D,3-k)),p[k]))
    return c
def check(P,S):
    n=len(P);sc=math.lcm(*(v.denominator for p in P.values() for v in p))
    IP={a:tuple(int(v*sc) for v in p) for a,p in P.items()};counts=0;prev=None
    for tt,a in S:
        assert prev is None or prev<tt;prev=tt
        u,v=tt.numerator,tt.denominator
        def key(p):return sum(p[h]*u**h*v**(3-h) for h in range(4))
        x=key(IP[a])
        for b,p in IP.items():
            if b!=a:assert key(p)>x;counts+=1
    bits=max([sc.bit_length()]+[abs(v).bit_length() for p in IP.values() for v in p]+[max(abs(t.numerator).bit_length(),t.denominator.bit_length()) for t,a in S])
    return counts,bits
def glue(P,S,Q,T):
    x=S[-1][1];assert x==T[0][1] and set(P)&set(Q)=={x}
    P={a:tuple(p[k]-P[x][k] for k in range(4)) for a,p in P.items()}
    Q={a:tuple(p[k]-Q[x][k] for k in range(4)) for a,p in Q.items()}
    s,t=S[-1][0],T[0][0]
    def eps(P,s):
        g=min([F(1)]+[val(p,s) for a,p in P.items() if a!=x]);assert g>0
        M=max([F(1)]+[sum(k*abs(p[k])*(abs(s)+1)**(k-1) for k in range(1,4)) for a,p in P.items() if a!=x])
        return min(F(1),g/(2*M))
    e,f=eps(P,s),eps(Q,t)
    L={a:transform(p,(s,s+e),(1,1)) for a,p in P.items()}
    R={a:transform(p,(t,f-t),(1,-1)) for a,p in Q.items()}
    U=[((u-s)/(e-(u-s)),a) for u,a in S[:-1]]+[(F(0),x)]+[((u-t)/(f+u-t),a) for u,a in T[1:]]
    assert all(-1<u<1 for u,a in U)
    return L|R,U
def randombank(rng,n,side):
    while True:
        P={a:tuple(F(rng.randrange(-100,101)) for _ in range(4)) for a in range(n)}
        S=[]
        for j in range(-50,51):
            t=F(j,13);v=sorted((val(p,t),a) for a,p in P.items())
            if v[0][0]==v[1][0]:continue
            a=v[0][1]
            if not S or S[-1][1]!=a:S.append((t,a))
        if len(S)>=3:
            x=S[-1][1] if side==0 else S[0][1]
            mp={a:(-1 if a==x else 100*side+a) for a in P}
            return {mp[a]:p for a,p in P.items()},[(t,mp[a]) for t,a in S]
def chain(a,b): # labels a,...,b; consecutive two-letter ABAB banks
    if b==a:return {a:(F(0),)*4},[(F(0),a)]
    if b==a+1:
        return {a:(F(0),)*4,b:(F(0),F(1),F(0),F(-1))},[(F(-2),a),(F(-1,2),b),(F(1,2),a),(F(2),b)]
    k=(a+b)//2;P,S=chain(a,k);Q,T=chain(k,b)
    return glue(P,S,Q,T)
def main():
    rng=Random(889812);sha=hashlib.sha256();out=[]
    def hashbank(P,S):
        rep=lambda f:(format(f.numerator,'x'),format(f.denominator,'x'))
        sha.update(json.dumps([[a,[rep(c) for c in p]] for a,p in sorted(P.items())]+[[rep(t),a] for t,a in S],separators=(',',':')).encode()+b'\n')
    for n in (4,8,16,32):
        counts=bits=rows=0
        for _ in range(30):
            P,S=randombank(rng,n,0);Q,T=randombank(rng,n,1)
            a,b=check(P,S);a,b=check(Q,T)
            Z,U=glue(P,S,Q,T);a,b=check(Z,U);counts+=a;bits=max(bits,b);rows+=len(U);hashbank(Z,U)
        rec=dict(kind='random',labels_per_bank=n,banks=30,rows=rows,strict_signs=counts,max_bits=bits);print(json.dumps(rec),flush=True);out.append(rec)
    for n in (4,8,16,32):
        P,S=chain(0,n-1);a,b=check(P,S);assert len(S)==3*n-2
        rec=dict(kind='balanced_chain',n=n,rows=len(S),strict_signs=a,max_bits=b);out.append(rec);print(json.dumps(rec),flush=True);hashbank(P,S)
    print(json.dumps(dict(rows=sum(x['rows'] for x in out),strict_signs=sum(x['strict_signs'] for x in out),sha256=sha.hexdigest())),flush=True)
if __name__=='__main__':main()
