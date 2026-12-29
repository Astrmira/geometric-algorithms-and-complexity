#!/usr/bin/env python3
"""Independent direct-scan RUP verifier for the finite spatial cyclic 13-site geometry theorem."""
import itertools as it,json,sys,pathlib
PARTS=[((0,2,4),(1,3,5)),((0,2,5),(1,3,4)),((0,3,5),(1,2,4))]

def model(n):
    sep=lambda t:all((i+1)%n not in t for i in t)
    V=[t for t in it.combinations(range(n),3) if sep(t)]
    I={t:i+1 for i,t in enumerate(V)}
    A=[tuple(I[t] for t in it.combinations(f,3))
       for f in it.combinations(range(n),5) if sep(f)]
    B=[]
    for f in it.combinations(range(n),6):
        for a,b in PARTS:
            T=tuple(f[i] for i in a);U=tuple(f[i] for i in b)
            if T in I and U in I:B.append((-I[T],-I[U]))
    return V,A,B

def verify(P):
    V,A,B=model(13)
    assert (len(V),len(A),len(B))==(156,91,3144)
    assert (len(P),sum(map(len,P)),P[-1])==(93,855,[])
    base=A+B
    def rup(C):
        z=set(-x for x in C)
        if any(-x in z for x in z):return True
        while True:
            changed=False
            for row in base:
                if any(x in z for x in row):continue
                unknown=[x for x in row if -x not in z]
                if not unknown:return True
                if len(unknown)==1 and unknown[0] not in z:
                    z.add(unknown[0]);changed=True
            if not changed:return False
    for j,C in enumerate(P):
        assert all(isinstance(x,int) and 1<=abs(x)<=len(V) for x in C)
        assert len(C)==len(set(C)) and rup(C),("RUP",j,C)
        base.append(tuple(C))
    print("13-site UNSAT independently certified: 156 variables, 91 covers, 3144 conflicts, 93 RUP additions, 855 literals",flush=True)

def sat12():
    W=[386,3076,2054,38,1064,1538,3073,518,67,200,70,2088,3328,552,131,321,37,324,322,1540,28,2816,2072,224,2096,1048,3074,21,536,56,13,1030,1537,385,560,704,259,2688,1072,388,1216,2240,1792,2624,515]
    V,A,B=model(12);mask=lambda t:sum(1<<i for i in t)
    chosen={i+1 for i,t in enumerate(V) if mask(t) in set(W)}
    ok=lambda row:any((x>0 and x in chosen) or (x<0 and -x not in chosen) for x in row)
    assert all(map(ok,A+B))
    print("12-site abstract SAT control:",len(chosen),"separated triples,",len(A),"covers,",len(B),"conflicts",flush=True)
if __name__=="__main__":
    if len(sys.argv)>1 and sys.argv[1]=="--stdin":P=json.load(sys.stdin)
    else:P=json.loads(pathlib.Path(sys.argv[1] if len(sys.argv)>1 else "certificate.json").read_text())
    verify(P);sat12()
