# 244. Integrated all-threshold budget for reusable physical atoms (arbitrary overlapping dictionaries)

## Scope
This is an architecture-level C1/C3 obstruction, not a bound for all ordinary balls. A range family may be arbitrary; the substantive hypothesis is a single fixed dictionary of reusable subsets of physical labels with bounded total label incidence. The dictionary is not required to be a hierarchy, a partition, a geometric decomposition, or to have any fixed number of members. The result also allows a bounded partial-cluster contribution with its own local net profile.

## 1. Exact integrated counting theorem
Let P have N finite labels, and let A be a finite dictionary of nonempty subsets of P ("atoms"). Write

 W=sum_(A in dictionary) |A|,    Delta=W/N.

Fix any range family F on P and real thresholds k in [1,N] (k-heavy means actual cardinality at least k). Suppose for every such k and every k-heavy actual range, one can find at most S dictionary atoms, each wholly contained in that range, whose union has at least c k labels, with fixed S>=1 and 0<c<=1. The chosen atoms may overlap each other; no representation of other range labels is required.

Let tau_k be the minimum number of physical labels meeting all k-heavy ranges of F. Define a(w)=#{dictionary atoms of size >=w}. Then

 tau_k <= a(ck/S).

Indeed if at most S atoms have union size at least ck, their summed sizes are at least ck, so some chosen true-contained atom has size at least ck/S. Selecting a single actual member of every dictionary atom of size at least ck/S hits every such range. No dependence on its choice of atom enters the net.

The counting function has the exact layer-cake identity integral_0^infinity a(t) dt = W. Hence for every threshold interval [k1,k2] subset [1,N],

 (1/N) integral_(k1)^(k2) tau_k dk <= S Delta/c.            (1)

Equivalently, for dyadic thresholds k_j=2^j in the interval,

 sum_j (k_j/N) tau_(k_j) <= 2 S Delta/c.                    (2)

This follows directly by charging an atom of size w only at dyadic k_j<=S w/c; the sum of these k_j is at most 2Sw/c. Both inequalities work for overlapping dictionaries and arbitrary range geometry; the proof neither assumes a VC bound nor sums independent per-atom net costs.

## 2. Consequence for polynomial-window hardness
For fixed 0<a<b<1 suppose the same stock and range family across all k in [N^a,N^b] satisfy the strong-net lower

 tau_k >= gamma (N/k) ln(N/k),  gamma>0 fixed.

Then (1) forces

 S Delta >= (c gamma/2) [ (1-a)^2-(1-b)^2 ] (ln N)^2.       (3)

For only dyadic thresholds in that window, (2) gives the same squared-log order, by summing Theta(ln N) terms each at least gamma(1-b) ln N. The integral statement does not rely on a continuum of distinct cardinal thresholds; tau_k is a step function and the assumed uniform inequality can equivalently be imposed at integer thresholds with a constant rounding loss.

More generally, even if the lower is claimed at only a subset of the dyadic levels in the polynomial window, their number is at most

 2 S Delta/[c gamma (1-b) ln N].

In particular a dictionary with S Delta=O(ln N) can deliver a fixed positive full-log lower at only O(1) such dyadic scales. A family of independently designed stocks, each with that same bound on its own dictionary, needs Omega(ln N) stocks to cover every dyadic level in the window with fixed coefficient. This is a scoped C3 storage lower, not the unrestricted C3 conclusion.

## 3. Arbitrary whole-cluster replication and partial clusters
For a fixed partition into physical clone clusters P_i of masses w_i, dictionary atoms are the clusters and Delta=1. If every designated actual trace is a union of at most S entire clusters, the above bounds hold regardless of the weighted distribution w_i and regardless of overlap among coarse seed edges. In particular a fixed-depth binary rectangle bank of rank S=O(ln N), expanded by arbitrary unequal clone counts but keeping only whole-cluster trace memberships, cannot realize a fixed full-log lower for an entire polynomial threshold window. Choosing different clone weights at different thresholds would not be the same stock and does not evade the statement. This conclusion leaves open constructions using additional ranges involving many more independent clusters or nontrivial splitting within clusters.

Here is a robust form with partial clusters. Allow in addition a fixed family C of local chart label stocks with total incidence W_C=Delta_C N, overlaps permitted. Suppose the restricted range family on every C has a linear strong-net bound C0 |C|/q for threshold q (cap at |C|, and take empty when q>|C|). Examples include ordinary balls on a fixed planar stock or a stock on one ordinary sphere in R³, by planar disk or spherical-cap strong nets. At a threshold k, assume each actual k-heavy range either contains <=S whole dictionary atoms whose union has at least c k labels, or has at least (1-c)k labels in the union of at most b of the fixed local charts, with b>=1. One can also use the case c=1/2 for a decomposition into at most S whole atoms plus at most b partial charts covering the whole trace. No restriction on the geometry of the split pieces themselves is needed beyond the asserted local strong-net property.

A union of the previous atom-representative net and local chart nets at threshold (1-c)k/b hits all these ranges, with size at most

 a(ck/S) + C0 b Delta_C N/[(1-c)k].

If the threshold is less than one, taking all chart labels still obeys this bound (increase C0 to at least one). Nonheavy charts cost nothing. Integrating yields

 (1/N) integral_(k1)^(k2) tau_k dk
   <= S Delta/c + [C0 b Delta_C/(1-c)] ln(k2/k1).         (4)

The analogous discrete sum over dyadic k has second term C0 b Delta_C/(1-c) times the number of levels. In a polynomial window with S Delta=O(ln N) and b Delta_C=o(ln N), the right side of (4) is o((ln N)^2). Hence the fixed full-log lower throughout the window is impossible under these hypotheses. For constant b Delta_C and S Delta=O(ln N), each stock again contributes only O(1) dyadic full-log levels, so Omega(ln N) stocks are needed in that architecture. This conclusion includes partitions by tightly separated physical microclusters if their designated ball traces have the requisite bounded number of split clusters and a linear local stock family; it does not automatically prove those geometric assumptions for arbitrary free ball stocks.

The local chart bound need not be linear for the basic argument: using each chart's actual hitting profile tau_C, the second term becomes sum_C tau_C((1-c)k/b), and the integrated price is the corresponding sum of local profile integrals multiplied by b/(1-c). This makes explicit rather than hides the cost of complicated subcluster dynamics.

## 4. Sharpness of scale budget and interpretation
The dependence on S in the integrated budget is sharp in order for actual ordinary ball constructions at a single threshold scale. For example the previously established genuine binary rectangle ball bank has M labels, at most L+1 hits per designated range, and hitting cost Omega(M) at a threshold proportional to L (packet 239 and main notes45/49). Take singleton atoms, Delta=1, S=L+1. By monotonicity of tau_k, the integral from 1 up to a constant multiple of L is Omega(N L); after dividing by N this is Omega(S), matching the first budget in (1). Thus the bound is not merely a poor counting artifact. It is precisely the attempt to spend this same magnitude at Theta(ln N) distinct polynomial scales that fails.

This result is an architecture obstruction for reusable real-label atoms, complementary to earlier hierarchical branching-energy and whole-child localization analyses. The new bound does not assume any tree or parent/child geometry and permits arbitrary overlap of dictionary atoms, arbitrary clone weights, and designated trace overlap. It formalizes how much scale coverage can be bought by a fixed small reusable physical incidence budget. To pursue unrestricted C1, one must either allow S Delta=Omega(log² N), substantially complex subcluster dynamics, or a different non-atom mechanism entirely; no inference from this theorem to unrestricted geometry is made.

Independent replay checks the exact weighted tail integral and dyadic sum on overlapping arbitrary finite dictionaries, and verifies the whole-cluster specialization in a small actual physical ball stock. The general budget follows from the exact layer-cake identity, not empirical optimization.
