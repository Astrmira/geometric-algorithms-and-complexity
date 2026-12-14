# A linear number of fragile hits on each typical column

Use the depth-m q-ary product table, q=2²⁰, of
[the sparse terminal theorem](../c2-sparse-terminal/README.md).
A query word pair (s,t) has exactly one prescribed positive row at
each height v=0,…,m: the row indexed by s[:m−v] and t[:v].
The theorem supplies absolute constants c,c′>0 at depth n: a realization
of all decisions on any fraction ≥exp(−c′n) of the columns has
charged bit cost ≥c n². This exponential-density form follows by
diagonalization if the starting statement is for all exp(−o(n)) densities.

There are absolute constants δ,η,c₁>0 with the following property.
Allow **arbitrary false negatives**, possibly different in every column.
Count only those columns that have no false positives and have at least
(1−δ)(m+1) true positives. If their fraction among all q^{2m}
columns is ≥exp(−ηm), then the charged bit cost is at least c₁m²,
under any of the sparse theorem's bit conventions. No conditions apply
to the uncounted columns.

Indeed put n=⌊m/2⌋. A uniform subset of n+1 heights avoids all the
missing hits of a counted column with probability at least
(1−3δ)^{n+1} ≥exp(−6δ(n+1)), for δ≤1/6 and large m, by sequential
sampling without replacement. Hence one fixed list v₀<⋯<vₙ preserves
at least exp(−ηm−6δ(n+1)) of **all** columns. Take, for example,
δ=η=min(1/100,c′/40); the surviving fraction exceeds exp(−c′n).

For each 1≤j≤n leave one vertical digit in (v_{j−1},v_j] free,
and one horizontal digit in (m−v_j,m−v_{j−1}] free. Freeze every
other digit independently of the column, with a single common assignment.
The mean surviving fraction among q^{2n} free pairs equals the surviving
fraction before freezing, by partition into equal-size fibres. Choose an
assignment doing at least that well. In the height-v_j layer keep exactly
the rows whose displayed digits agree with the fixed digits. Their
variable indices run over the first n−j free horizontal digits and first
j free vertical digits, in their natural orders. Thus each survivor now
has exactly the required positive and **all** required negatives at
every one of these layers. This is an unmodified depth-n subtable; the
bit cost did not increase. Apply the theorem, e.g. c₁=c/9.

**Real geometry.** In any real full realization, except for an
exp(−Ω(m)) fraction of all columns, at least δ(m+1) of that column's
matched rows have radial depth at most D exp(−Ω(m²)), D the data
diameter. Indeed normalize D=1 and translate one row to zero. For
τ=exp(−γm²) and every column with enough hits of depth >τ shrink
its radius by τ/2 and round the data on a dyadic grid of mesh <τ/8.
Deep hits survive, no false positives occur, and other hits can be lost.
The data-only cost is O(1+γm²), strictly below c₁m² for a sufficiently
small absolute γ. Thus there are fewer than exp(−ηm) such columns.
No bound on the original centres or radii is assumed. This is stronger
than a minimum-depth statement, not a guarantee about every hit.
