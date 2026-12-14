# The secondary loss really is of order k log k

In the setting of the parabolic-grid proof, define $\alpha_i$ as the
sum of the elementary vertical gaps between the two children of each
depth-$(i-1)$ vertical node, divided by $D$. These are disjoint
elementary gaps across all depths: the neighboring labels identify
their least common ancestor. Hence $\sum_i\alpha_i\le1$.

Choose the same interior vertical block $J$ as in the lower-bound proof,
but allow $d\le 12D/2^i$ and additionally require that the gap $e$
to the first label of its sibling (measured from the contacting end)
satisfy $e\le 8\alpha_i D/2^i$. Indeed the first requirement
fails on at most $2^i/4$ interior blocks by the sum of enlarged spans,
and the second on at most $2^i/4$ by summing over both children of
each parent. There are only two exterior blocks. All earlier steps,
including the saturated exclusion and $G(T)\ge KD^2/2$, still
apply for $i\ge6$.

At the contacting endpoint $T$ in $J$, the neighboring outsider
$T'$ has $|T-T'|=e$, so
$$
 G(T)-G(T')\le 2Kde
$$
since the vertex is within the enlarged span. The horizontal squared
distance spread is bounded by this difference, because all horizontal
labels of $I$ hit at $T$ and miss at $T'$. On the single-side child
we retain the lower bound $\sqrt K D$ for the sum of the endpoint
distances to $a$. Consequently
$$
 \frac{L_{i+2}}{L_{i-1}}\ge \frac{D^2}{2\sqrt2\,de}
 \ge \frac{4^i}{192\sqrt2\,\alpha_i}.
$$
For indices $i=6,9,12,\ldots\le k-8$ their number $r$ is
$k/3+O(1)$. Multiplying, using
$\prod_i\alpha_i\le r^{-r}$, and taking binary logs proves
$$
 B_A\ge k^2/3+(k/3)\log_2 k-O(k).
$$
Together with the explicit construction, the optimum is therefore
$k^2/3+\Theta(k\log k)$. The secondary coefficient is not determined.
