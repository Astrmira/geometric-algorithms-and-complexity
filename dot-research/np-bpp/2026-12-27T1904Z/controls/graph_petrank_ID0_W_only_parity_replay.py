#!/usr/bin/env python3
"""Fixed W-only source parity projection on actual quartet replay."""
import contextlib, io, json, pathlib, runpy, sys, hashlib, collections
here=pathlib.Path(__file__).parent
args=sys.argv[1:]
if args: script,source=map(pathlib.Path,args[:2])
else: script=here/'graph_petrank_ID0_giant_phase_dyadic_replay.py';source=here/'graph_petrank_ID0_source_rows.json'
sys.argv=[str(script),str(source)]
with contextlib.redirect_stdout(io.StringIO()):
    d=runpy.run_path(str(script))
rows,pbank,n=d['rows'],d['pbank'],d['nv']
# Every clause's actual selected W-test is a true literal.
options=[]; eqs=[]; hist=collections.Counter(); amb=[]
for j,row in enumerate(rows):
    T=[sum((p[3*j+k]==b)<<k for k,(v,b) in enumerate(row)) for p in pbank]
    assert 0 not in T
    assert all(sum((t>>k)&1 for t in T)==2 for k in range(3))
    P=set(T); assert len(P) in (2,4)
    opt=[m for m in (3,5,6,7) if all((m&t).bit_count()%2 for t in P)]
    assert len(opt)==(2 if len(P)==2 else 1)
    hist[len(P)]+=1
    if len(opt)>1:amb.append(j)
    options.append(opt)
    m=opt[0]; u=0;b=1
    for k,(v,a) in enumerate(row):
        if m>>k&1:u^=1<<v;b^=1-a
    eqs.append((u,b))
assert all(any((m&t).bit_count()%2 for m in (3,5,6,7)) == bool(t) for t in range(8))
B={}; core=None
for j,(u,b) in enumerate(eqs):
    p=1<<j
    while u:
        k=u.bit_length()-1
        if k not in B:B[k]=(u,b,p);break
        a,c,h=B[k];u^=a;b^=c;p^=h
    else:
        if b and core is None:core=[i for i in range(len(rows)) if p>>i&1]
if core is not None:
    u=b=0
    for j in core:u^=eqs[j][0];b^=eqs[j][1]
    assert (u,b)==(0,1)
    x=None
else:
    w=0
    for k,(u,b,p) in sorted(B.items()):
        if ((u&w).bit_count()%2)^b:w|=1<<k
    x=[w>>v&1 for v in range(n)]
    assert all((u&w).bit_count()%2==b for u,b in eqs)
    assert all(any(x[v]==b for v,b in row) for row in rows)
result={'n':n,'m':len(rows),'phase_image_sizes':dict(hist),'canonical_masks':dict(collections.Counter(o[0] for o in options)),'ambiguous_clauses':len(amb),'coefficient_rank':len(B),'augmented_rank':len(B)+int(core is not None),'first_core':core,'ambiguous_core':None if core is None else sorted(set(core)&set(amb)),'truth':x,'source_sha256':hashlib.sha256(source.read_bytes()).hexdigest()}
print(json.dumps(result,sort_keys=True,indent=2))
