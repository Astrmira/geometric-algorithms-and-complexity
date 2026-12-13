# A5: W[1]-hardness survives distinct global distances in O(log k) dimensions

The full directed strict-navigation budget is W[1]-hard by dimension
even on integer point sets where every two distinct unordered point
pairs have different distances. This reduction from k-colored clique
uses O(log k) dimensions and has fixed-parameter polynomial size;
the previous source-to-full-graph padding in [note 133](../../../notes/133_dimension_parameter_hardness.md)
relied on exact ties. The premise is directed, not undirected;
geometric general position here means distance uniqueness only.

Use the core in note 133: true vertices and k+1 signed copies of each
clique test. In its raw integer coordinates, true→true comparisons
from the origin are strictly positive, true→test has the correct
strict signed margin, and test→test for unequal copy labels has a
strict negative margin. The center source is replaced below. Let
h=ceil(log2(k+1)), d0=4h and D=8h. Choose a prime L>D and use R=L^d0
root labels, all degree <d0 polynomials over F_L, indexed j=1..R.
For each root and each of D distinct evaluation positions, combine its
evaluation symbol with j modulo 3 to give a label in [0,3L).
Any two distinct roots agree in fewer than D/2 positions, and any
indices within distance 1 or 2 differ at *every* position.
For each nonempty subset of at most h positions, include every
possible joint label tuple as a tag. There are at most
`2^D(3L)^h` tags. A fixed root can choose a tag matching itself and
differing from any list of at most k other roots: sample h axes with
replacement and use the union bound `k 2^-h<1`; drop duplicate axes.
An arbitrary local neighbor of index difference 1 or 2 differs on
every nonempty such tag.

## Geometry and strict margins

Put Q=3L. Give each label b the equal-norm integer vector
`c_b=(b,v_b)`, with `||v_b||²=Q²-b²` via four squares.
Encode a root by its D five-dimensional blocks; encode a tag by
the corresponding blocks, zeros on unused axes. The root tag norm
squared equals V=DQ²; tag norms squared are ≤V. For each root
append these blocks to the six-dimensional chain z_j from note 133
after scaling the chain by C=1+4V. The squared norm U of the complete
padding root vector ζ_j is constant. Strict index separation gaps
of the old chain (≥16R^4) persist, because its squared distances
are scaled by C² and tag contributions lie in [0,4V].
In the orthogonal core coordinates multiply by S=2U+4V+1.
True core vertices have zero chain/tag block. Every old test has
one version per tag: attach the tag vector and a zero chain block.
All roots have zero core coordinates.

For a root to serve a core target t using core candidate p, its
squared-distance improvement is the original core integer expression
`S²(2 p_core·t_core−||p_core||²)` plus
`U−2 ζ_j·η_t+2 η_p·η_t−||η_p||²` using the auxiliary blocks.
The latter has absolute value ≤2U+4V by Cauchy and 2ab≤a²+b².
All the needed raw strict margins survive. Between roots i and j
as candidates for the same tagged target, the exact squared distance
difference (i minus j) for a tag matching j is
`2 sum_tagged (Q²−c_i·c_j)`, which is strictly positive if one
tagged label differs. Thus no such other root helps on that test.

No core candidate serves a root-only target from another root:
core distances exceed 2S by the core projection, whereas root-root
distances are <2S. Root j needs one root neighbor to improve the
immediately adjacent target on each existing side. For target j−1
these neighbors can only be j−1 or j−2, since all candidates at
index separation ≥2 from the target are strictly farther than j.
The corresponding right list is j+1 or j+2. Write B_j for the
number of sides; the immediate neighbors cover all root targets,
and sum B_j=2(R−1).

## Budget and general distance uniqueness

If j has ≤B_j+k neighbors, take one required root witness per side.
The remaining selected roots number at most k; choose a tag that
distinguishes all of those from j and therefore also all the local
witnesses. The fixed selected core candidates also number at most k,
so one signed copy label h' is absent among selected test points.
On the entire tag and h' block of test targets, no root helps and
none of the selected test candidates helps. The selected true
vertices alone must give a k-colored clique, by note 133.
Conversely on a yes instance the k true vertices cover every tag
of every test and all true core vertices, and the immediate root
neighbors cover all root targets.

Let M' count the new core points, and set
`B0=n+(number of old test points) 2^D 3^h`, so M'≤B0 L^h.
Choose the smallest prime above max(D, (2B0²)^(1/(d0−2h))).
Bertrand bounds it within a constant factor of the integer ceiling;
trial division is polynomial in its magnitude. Then R>2M'^2 and
R≤f(k)·poly(n) with fixed exponent (the B0 contribution is B0^4).
Core sources together use at most M'^2 edges: each uses all other
core points and any one root, which is closer to every root target
than its own core position. Take budget `Rk+2(R−1)+M'^2`.
No-instance cost exceeds it by >R/2. Together with the same argument
as in note 133 this rules out a parameterized (1+epsilon) scheme
with epsilon=1/(2(k+3)) unless FPT=W[1].

For N final points, assign integers a_i=2N²i+i², 0≤i<N.
For i<j, the quotient and remainder of a_j−a_i on division by 2N²
give j−i and j²−i², hence identify the unordered pair. Scale the
preexisting integer coordinates by an integer >max a_i and append
the private coordinate a_i. All integer strict squared-distance
comparisons are preserved, all ties split globally, and the
coordinates have FPT polynomial bit complexity. Dimension is
`17+48h`. All constructions of four-square representations may
use exhaustive enumeration bounded by a fixed power of R, L.

The exact finite replay uses intentionally smaller code parameters
where one chosen axis is sufficient for k=2. It checks the tag
separation, all integer global distance-uniqueness, and every root's
exact navigation optimum for both YES and NO. The general
amplification R>2M'^2 is proved above, not inferred from the replay.
