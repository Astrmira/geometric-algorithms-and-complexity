"""Recheck one five-site contradiction after independent baseline linking."""
import runpy
import sys

lib = runpy.run_path(sys.argv[1])
with open(sys.argv[2], encoding="ascii") as f:
    label, *words = f.read().split()
H = list(map(int, words))
assert label == "SURVIVOR" and len(H) == 16
with open(sys.argv[3], encoding="ascii") as f:
    T = set(map(int, f.read().split()))
G = {e for i, j, e in lib["pairs"](65535) if not H[i] >> j & 1}
T |= {t for t in lib["triples"] if sum((z & t) == t for z in H) >= 2}
f = lib["init"](T, G)
assert len(G) == 68 and len(T) == 125 and f is not None
assert not (set(lib["subs"](35084)) & T)
print(len(T), 35084)
for t in sorted(lib["subs"](35084)):
    if sum(e in G for _, _, e in lib["pairs"](t)) < 2:
        result = "fewer-than-two-exact-pairs"
    elif not lib["adm"](t, T, G):
        result = "missing-pair-overload"
    elif not f(t):
        result = "conditional-link-inconsistent"
    else:
        raise AssertionError(("candidate survived", t))
    print(t, result)
