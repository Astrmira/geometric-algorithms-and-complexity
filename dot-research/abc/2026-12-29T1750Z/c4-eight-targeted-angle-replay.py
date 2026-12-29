#!/usr/bin/env python3
"""Exact target-class angle exclusion for K8. No optimization.
Usage: python3 c4-eight-targeted-angle-replay.py PINNED_REPO CERT_JSON
"""
from pathlib import Path
import json,hashlib,sys
assert __debug__
assert len(sys.argv)==3
study=Path(sys.argv[1]).resolve()/"experiments"/"geometry_20261224"
packet=json.loads(Path(sys.argv[2]).read_text())
expected={"verify_seven.py":"b269328458ac2cce0fbd997da63ffc416c68b464963c6930f3adce4aef93569c","certificates/replay-atlas.json":"7d30a8fb4a538d5728398b5c5a9a60df48c763423b69f64f1e3b5412d99d766d","certificates/plan.json":"ae8b4993af8ebf7a483b034fc751d26e340f142626d3939c967102e76287d160"}
for path,digest in expected.items():
    assert hashlib.sha256((study/path).read_text(encoding="utf-8-sig").encode()).hexdigest()==digest
src=(study/"verify_seven.py").read_text(encoding="utf-8-sig")
body=src[:src.index("def rankproof")]
assert body.count("HERE = Path(__file__).resolve().parent")==1
body=body.replace("HERE = Path(__file__).resolve().parent","HERE = study")
i=body.index("G0 = F(101, 50)");j=body.index("def unit",i)
replacement='''G0=F(G)
r0=F(math.isqrt((10**8*G0)//1)+1,10**4)
q0=(r0+1/r0)/2
rlow=F(math.isqrt((10**12*r0)//1),10**6)
def arct_upper(x):return sum((-1)**k*x**(2*k+1)/(2*k+1) for k in range(9))
pilo=16*sum((-1)**k*F(1,5)**(2*k+1)/(2*k+1) for k in range(8))-4*arct_upper(F(1,239))
assert pilo>F(314159,100000)
hm=F(math.ceil(10**6*arct_upper((r0-1)/(2*rlow))/pilo),10**6)
hz=F(math.ceil(10**6*arct_upper((q0-1)/2)/pilo),10**6)
assert rlow**2<=r0 and r0**2>G0
assert 0<(r0-1)/(2*rlow)<1 and 0<(q0-1)/2<1
tans=tangent_rows(G0)


'''

body=body[:i]+replacement+body[j:]
assert body.count("F(57, 1000)")==2 and body.count("F(1, 100)")==1
body=body.replace("F(57, 1000)", "hm").replace("F(1, 100)", "hz")
ns={"study":study,"G":packet["G"]}
exec(body,ns)
atlas=ns["atlas"];charts=ns["charts"]
from fractions import Fraction as F
assert F(packet["G"])==F(19,5)
classes={3,4}
expected_cases={(j,tuple(sw["s"]),sw["e"],sw["bound"],tuple(mix)) for j in classes for sw in atlas[j]["sw"] for mix,rows,arcs in charts(sw["s"][0]+(sw["s"][1]<<20),sw["e"],sw["bound"])}
assert len(expected_cases)==4
seen=set();terms=0
for item in packet["certs"]:
    key=(item["cls"],tuple(item["s"]),item["e"],item["bound"],tuple(item["mask"]))
    assert key in expected_cases and key not in seen;seen.add(key)
    match=[rows for mix,rows,arcs in charts(item["s"][0]+(item["s"][1]<<20),item["e"],item["bound"]) if tuple(mix)==tuple(item["mask"])]
    assert len(match)==1
    rows=match[0];cert=item["cert"];target=[0]*67
    den=int(cert["den"]);assert den>0
    for idx,w in cert["weights"]:
        w=int(w);assert type(idx)==int and 0<=idx<len(rows) and w>0
        for j,b in enumerate(rows[idx]):target[j]+=w*b
        terms+=1
    assert min(target)>=0 and target[66]>=den
    assert target==list(map(int,cert["target"]))
    print("class",item["cls"],"rows",len(rows),"weights",len(cert["weights"]),"constant",target[66])
assert seen==expected_cases
assert terms==156
print("exact all cases closed at G",packet["G"],"R",str(ns["r0"]),"h",str(ns["hm"]),"hpair",str(ns["hz"]),"positive terms",terms)
