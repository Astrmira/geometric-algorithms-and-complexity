# Local shape obstruction for the correlated shear, independent of all scales

Fix a constant θ in (0,1). Use a depth-d binary product table with
all or **any subset** of its row labels. A label at h is the pair
of prefixes of lengths h and d−h. Replace any surviving label A
by an arbitrary nonempty finite cloud $K_A$ in three-space. Different
clouds may have different sizes, shapes and positions, and there
is no coordinate bound. Call an address (s,t) correct if its open
ball contains **every point** of every matching cloud and no point
of any nonmatching cloud. There need not be balls on the other
addresses. Choose at most one witnessing ball per address. Within
a hit define
$$
 h_A=\max_{p\in K_A}(R-|p-c|),
 \qquad D_H=\operatorname{diam}\bigcup_{A\in H}K_A .
$$

**Theorem.** There are constants $c_0,\eta>0$ depending only on θ.
Except for an $e^{-\eta d}$ fraction of **all** addresses, at every
correct address, for **every** sublist H of its hits with
$|H|\ge\theta(d+1)$, fewer than $\theta(d+1)$ of those clouds have
$$
 h_A> e^{-c_0d^2} D_H.                                      \tag{1}
$$
For clarity the same conclusion holds even for H of any size (trivial
if smaller), and one may take the constants corresponding to
any smaller fixed tolerance. Thus almost all clouds in every
linear-size sublist must lie in a single very thin spherical shell,
at a scale relative to **that sublist's own diameter**, not the
diameter of the complete sample. No lower bound on the diameter of
a cloud is assumed. Since $D_H\le 2R$, the depth relative to the
query radius is small as well. The exceptional fraction is not
conditional on a list of chosen addresses.

### 1. Deep representative selection

It suffices to exclude along any sequence an $e^{-o(d)}$ fraction
of correct addresses each having a set of at least $\theta(d+1)$
matching clouds on which $h_A>\delta D_H$,
$0<\delta\le1$, $\log(1/\delta)=o(d^2)$. Indeed first restrict H
to these clouds, decreasing the diameter; then diagonalize the
two desired positive constants.

For each cloud choose a maximum-volume independent basis of its
lifted vectors $(1,p,|p|^2)$ in their span. There are at most five.
Every lifted cloud vector has expansion coefficients bounded by one
in absolute value, by volume replacement. On hits the positive
power is linear in this lift and equals the depth times $R+|p-c|$,
between R and 2R times the depth. Consequently one of the five
points has depth at least $h_A/10$. This calculation has no
dependence on the size of R or c. Pad short lists by repetitions.
At least a fifth of the specified hits of each address work at
the same list index, and a single common index works for at least
a fifth of those addresses. Use that representative of every
surviving cloud throughout. We now have at least $\nu(d+1)$ deep
representatives per such address, with $\nu=\theta/5$, at depths
$>\gamma D_H$ for $\gamma=\delta/10$.

### 2. Two protected endpoints localize position and scale

Pigeonhole the first and last of these deep levels, say a,b;
there are only $(d+1)^2$ choices. Write $L=b-a\ge\nu(d+1)-1$.
Freeze the first a and last d−b digits of s, and first d−b and
last a digits of t, preserving at least the mean fraction by equal
cell sizes. The remaining two L-bit words x,y independently index
the **entire** address space of the contracted product table: at
level $h=a+j$ the displayed free words are the j-prefix of x
and $L-j$ prefix of y. In particular a displays just y and b
just x. Every selected address has its deep representatives
between these endpoints, including both.

Take the simple bipartite graph on the two sets of $n=2^L$ words
whose edges are these selected addresses, with density
$\rho=e^{-o(d)}$. For an edge e use $D_e=D_H$ of its original
chosen sublist; all its designated deep points are within
$D_e$ of each other. Two distinct adjacent edges e,f share
one designated endpoint. The other endpoint of f necessarily
misses e's ball: its individual displayed word differs. Thus
$$
 \gamma D_e < |p_{\rm shared}-p_{\rm other\ of\ f}|\le D_f .
$$
This uses the triangle inequality and the strict depth at the
shared point. It also excludes $D_f=0$ when f has a neighbour.
In particular the diameters at neighbours are comparable within
factor $1/\gamma$ in **both** directions. The argument is unaffected
by duplicating points where no test distinguishes them.

Prune vertices of current degree below $\rho n/4$ on both sides;
fewer than or equal to half the initial edges are removed. Choose
any remaining edge $e_0=(x_0,y_0)$. All edges from the neighbours
of $x_0$ number at least $(\rho n/4)^2$ and are within two
edge steps of $e_0$. Their diameters lie in
$[\gamma^2D_0,\gamma^{-2}D_0]$, $D_0=D_{e_0}>0$. All their
designated deep representatives are within $3\gamma^{-2}D_0$
of the shared word point at $x_0$, by walking through the endpoints
of the intermediate edge. Their depths exceed $\gamma^3 D_0$.
Thus after translation and uniform scaling into a unit ball
the designated points have depths $>\gamma^5/3$.

### 3. Completing the missing rows

Keep each existing contracted row whose representative lies in that
unit ball, not just the designated rows. On the selected edges
shrink each radius by $\gamma^5/6$ after rescaling, then round kept
points to a dyadic grid of mesh $<\gamma^5/100$. No old miss
becomes a hit, and every designated hit remains. Round just
the data; they now cost $O(1+\log(1/\gamma))=o(L^2)$ bits.
Here is an explicit safe convention for absent and discarded rows.
On these rounded data choose short separating powers for each
edge's **actual rounded answers**: first strictify misses by a tiny
further shrink since every edge retains a hit, then use the affine
inequalities in centre and free power intercept. A constant-size
linear-program basis with an optimized common slack in [0,1]
(after quotienting any lineality) gives parameters of the same
bit order by Cramer's rule. Equivalently use fixed-dimensional
linear elimination. A hit ensures a positive squared radius.
All these balls are now bounded by $2^{O(1+\log(1/\gamma))}$ in
extent. Put missing rows beyond that bound using a common additional
integer point, or distinct points with O(d) more bits if desired.
This is why no bound on the original radii enters the proof.

The contracted full table has no false positives and at least
$\nu(L+1)$ positives on a fraction at least $\rho^2/16=e^{-o(L)}$
of its columns. This contradicts [many matches](../c2-many-matches/README.md)
at fixed recall. This proof concerns **arbitrary** real original
positions, not only rational embeddings.

### 4. A five-site diagnostic and genuinely one-dimensional clouds

Put $\varepsilon=e^{-c_0d^2}$. Translate one point of H to
the origin and rescale by $D_H>0$. On all but $\theta(d+1)$
of its clouds, every site has normalized depth ≤ε. For **any
five sites** from these clouds, the determinant of their lifted
rows $(1,p,|p|^2)$ is at most $180\varepsilon$ in absolute value.
Indeed in normalized coordinates take
$A=(R^2-|c|^2,2c,-1)$. As long as one such site exists
$R\le|c|+1+\varepsilon$ and $2R/|A|\le8$ for ε≤1.
The normalized power on every such row is thus at most $8\varepsilon$
in the unit direction $A/|A|$; completing this direction to an
orthonormal basis and expanding gives at most
$5\cdot8\cdot(\sqrt3)^4\varepsilon=360\varepsilon$.
For the stated 180 use ε≤1/4 and
$2R/|A|\le (2|c|+5/2)/\sqrt{4|c|^2+1}<4$.
If the diameter vanishes every such determinant is zero before
scaling. The bound uses points from **different** clouds as well;
it is not merely a bound on each cloud's convex-hull inradius.

For example, take a cloud containing a collinear triple with
consecutive gaps at least τ in this normalization, τ>0. The
middle point has power at least $\tau^2$ by the chord identity
for squared distance between its two neighbours. Thus if good,
$R\ge\tau^2/(2\varepsilon)$. If $\tau^2\ge 8\varepsilon$
then $|c|\ge R-1-\varepsilon\ge R/2$. With $n=c/|c|$,
for any two good sites p,p',
$$
 |n\cdot(p-p')|\le (1+2R\varepsilon)/(2|c|)
                   \le 4\varepsilon/\tau^2 .
$$
Hence even if all clouds are straight segments sampled at three
points, **one** such spread-out good cloud forces the entire
good sublist into a thin slab. This is an alternative, not an
unconditional ruling out of straight clouds. If only two sites
per cloud are available the five-site diagnostic still applies
across labels; for example two disjoint pairs and a singleton
can already violate the determinant bound.

### 5. Application to the sheared reservoir

In [the correlated 8D construction](../c1-deterministic-shear/README.md)
fix any one block Z, slope σ and intercept G. At each surviving
core label of level h with legal group index $g=G+\sigma h$ take
as its cloud **all** assigned sites on leaves in Z for that identity,
including clones. The prescribed tests take that whole cloud
on prefix match and no point otherwise. Invalid groups and
peeled labels are simply missing rows. The theorem applies
verbatim, even if only a sublist of tests is required and the
cloud positions are completely redesigned in 3D. It is not an
obstruction for a rule accepting merely one representative per
cloud. For whole copies the expected number of matching labels
on a uniform address is $m_{\rm core}/2^d\ge3(d-1)/16$, so
a constant fraction have at least $d/10$ hits. Thus the result
is nonvacuous also on the large tests. On a fixed leaf chain
one may take a union bound over its polynomially many
depth/slope/intercept combinations; no such bound over
exponentially many unrelated blocks is asserted.

No exclusion of arbitrarily thin, near-cospherical realizations
or of unrestricted free 3D-ball samples follows. Run
`python3 -B check.py` for finite endpoint, pruning and integer
determinant checks; these do not replace the asymptotic proof.
