"""Integer witness for two residual seam variables in the native straight wire."""
from fractions import Fraction as Q
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))
from src.undirected_gadgets import build_shielded_vertex_hub, build_straight_wire


def d2(a, b):
    return sum((x-y)**2 for x,y in zip(a,b))


def inspect(length, s, t, q, cut):
    points=set(build_straight_wire(length).points)
    nearest={a:min(d2(a,b)for b in points-{a})for a in points}
    def mandatory(a):
        return {b for b in points-{a} if d2(a,b) in (nearest[a],nearest[b])}
    def residual(a):
        forced=mandatory(a)
        return {t:frozenset(x for x in points if d2(x,t)<d2(a,t))
            for t in points-{a}if all(d2(x,t)>=d2(a,t)for x in forced)}
    for a,b in ((s,t),(q,s),(t,s)):
        rows=residual(a)
        row=rows[b]
        assert not any(c<row for c in rows.values())
        assert len(row)>=2
        print(length,"row",a,b,"with",sorted(row))
    assert s[0]<cut<min(t[0],q[0])
    assert {t,q} <= residual(s)[t]
    assert s in residual(q)[s] and s in residual(t)[s]
    assert not ({t,q}&mandatory(s))


def local_row(P,s,t):
    return [(u[0]-s[0],u[1]-s[1]) for u in P if d2(u,t)<d2(s,t)]


def direction_checks():
    P={(100*i,100*j) for i in range(-10,11) for j in range(-10,11) if j!=0}
    P|={(100*i+50,65) for i in range(-10,10)}
    T=local_row(P,(0,-100),(0,100))
    assert len(T)==10 and all(b>0 for a,b in T)
    southern=max(Q(a*a+b*b+100*abs(a),2*b) for a,b in T)
    assert southern==Q(4315,22)
    T=local_row(P,(50,65),(100,-100))
    assert len(T)==6 and all(-b>Q(7,10)*max(0,-a) for a,b in T)
    tooth=max((Q(a*a+b*b)+Q(149,2)*max(0,-a))/(2*(-b-Q(7,10)*max(0,-a))) for a,b in T)
    assert tooth==Q(18545,106)
    T=local_row(build_shielded_vertex_hub(30).points,(-100,0),(700,0))
    assert len(T)==138 and all(a>0 for a,b in T)
    hub=max(Q(a*a+b*b+100*abs(b),2*a) for a,b in T)
    assert hub==850 and max(a*a+b*b for a,b in T)==1700000
    print("domination thresholds:",southern,tooth,hub)


if __name__=="__main__":
    inspect(7,(300,100),(350,265),(450,265),325)
    inspect(3,(100,100),(150,265),(250,265),125)
    direction_checks()
