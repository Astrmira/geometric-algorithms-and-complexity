#!/usr/bin/env python3
"""Pure integer checker for --emit-witnesses output. Given exact maximal word stream
as argv[1] and exceptions.json as argv[2], read uniform witness JSONL from stdin.
Works with gzip -dc witnesses.jsonl.gz. No scipy/numpy.
"""
import json,sys,hashlib
N=7;seen=set();H=hashlib.sha256();rows=comp=0;mingap=None
W=set(line.strip() for line in open(sys.argv[1]) if line.strip())
EX=set(json.load(open(sys.argv[2]))['words']);assert EX<=W
for line in sys.stdin:
    w,D,C=json.loads(line)
    assert w not in seen and w in W-EX and isinstance(D,int) and D==len(w)-1
    seen.add(w);assert len(C)==N and all(len(c)==4 and all(isinstance(x,int) for x in c) for c in C)
    for v,t in zip(w,range(-D,D+1,2)):
        y=[((c[3]*t+c[2]*D)*t+c[1]*D**2)*t+c[0]*D**3 for c in C]
        for u,z in enumerate(y):
            if u==ord(v)-65:continue
            g=y[ord(v)-65]-z;assert g>0;mingap=g if mingap is None else min(mingap,g);comp+=1
        rows+=1
    H.update((json.dumps([w,D,C],separators=(',',':'))+'\n').encode())
assert seen==W-EX
print(json.dumps({"uniformStrictBanks":len(seen),"rows":rows,"comparisons":comp,"minimumScaledGap":mingap,"witnessSHA256":H.hexdigest()},sort_keys=True))
