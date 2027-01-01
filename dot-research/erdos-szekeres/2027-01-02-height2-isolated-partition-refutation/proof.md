# Eight-point actual refutation of the naive isolated-label partition shortcut

The previous height-two positive-gain W→V exact cover reduction does not imply that isolated labels can always be assigned between the two nonisolated layers to obtain the ordinary cup-cap Pascal split. This stronger partition shortcut is false even in the already solved small-parameter sector a=3,b=2.

The eight integer points are given in controls.py. All 56 triples are nonzero, all x/y coordinates strict, there is no three-point C chain, and the true directional bounds are a=3,b=2,d=1, with maximum convex subset exactly K=5=a+b (all six-subsets independently checked by exact convex hull, and a convex five-set exists). Its C sources are S={2,4}, sinks V={3,5,6,7}, isolated W={0,1} (zero-based labels).

Proposed shortcut: partition W into W_S,W_V so that S∪W_S is an ordinary positive-slope stock with cap bound b−1=1 (cup bound a inherited) and V∪W_V has cup bound a−1=2 (cap bound b inherited). The four assignments, encoded by membership bits in W_S, give the following pair of ordinary ranks (cap on source group, cup on sink group):
```
00: (1,3)
01: (1,3)
10: (1,3)
11: (2,2)
```
Every assignment violates at least one required bound. The 8 labels do not violate the true candidate capacity binom(5,3)=10. Thus this only refutes a geometric proof shortcut; it does not refute the h2 exact upper at central surplus. The prior 11 saturated h2-with-isolates twenty-point stocks do admit such a split, which is merely finite evidence for a much more restricted possible rigidity property.
