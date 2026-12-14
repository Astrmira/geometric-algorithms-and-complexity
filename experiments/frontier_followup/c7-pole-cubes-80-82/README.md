# Exact C7 pole cubes 80, 81, 82

Use the first 135 sites X of ../c7-int32-621/grid.txt, inverted as
Y=(X−p)/||X−p||². The strong-net minimum for all bounded open balls
containing at least three labels of Y is constant over each **closed**
pole cube below (center (0,0,z), coordinate radius w). In particular
the previous lower bound at −300000 is attained on the entire cube.

| z | w | exact minimum | bases | common strict triples | deficit profiles | DFS nodes |
|---:|---:|---:|---:|---:|---:|---:|
| −1050000 | 10000 | 80 | 1474 | 4100 | 110 | 8501 |
| −700000 | 10000 | 81 | 1390 | 4407 | 145 | 8493 |
| −300000 | 5000 | 82 | 1372 | 4913 | 185 | 5410 |

The proof uses the [78/79 signed cone argument](../c7-pole-cubes-78-79/README.md).
For each N, omit exactly the labels in omittedN.txt. A ball missing
all selected labels but containing an omitted triple would give a linear
functional on V(x)=(x,||x||²,1) positive on the lifted triple, nonpositive
on selected lifts, negative on V(p). For each triple, basisN.txt certifies
the contrary: all 16 corners (±w,±w,z+h,z²+2zh+k,1), h=±w, k=0 or 3w²,
lie in the cone on the triple and negatives of selected labels, by signed
cofactors. Their convex hull contains every V(p) in question.

The lower test adds two newly separated triples in extra80.txt to
the pooled lists of the [lower prisms](../c7-pole-prisms-lower-80-82/README.md).
The integer verifier checks all site signs and the minimum signed
distance score on the whole cube (nearest coordinate for positive
orientation, farthest for negative). Each retained triple is therefore
an exact bounded-ball trace for every inverted chart in that cube.
The same five-block census from the prism proof rules out omitting
136−N labels with no such triple, by exhaustive independent-set search.

No claim about the intervening pole gaps, free configurations, or the
prescribed 621 requests alone. Replay: sh replay.sh | diff - CHECK.txt
(Python 3, g++ C++17, assertions enabled).
