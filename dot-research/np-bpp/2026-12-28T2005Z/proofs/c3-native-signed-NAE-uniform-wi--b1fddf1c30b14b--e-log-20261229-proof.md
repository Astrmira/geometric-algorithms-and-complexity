# Signed NAE on the diagonal occurrence bound: exact component retraction, sign-nonsingular classification and rational constructive Pfaffian/even-cycle algorithm

C3. 2026-12-29. This note combines a short real-kernel autarky proof with classical sign-nonsingular matrix/even directed circuit algorithms. It gives an explicit constructive polynomial method on the **signed NAE degree-diagonal class**, not on the positive exact-one/B2 class or arbitrary high-occurrence NAE. The broad tractability of degree-diagonal NAE has prior literature; no claim of a new general complexity result is made.

## 1. The connected nonregular class and one-row payment

Fix an integer \(k\ge3\). Consider a signed NAE formula with each clause containing exactly \(k\) distinct variable IDs, and each variable occurring at most \(k\) times. Interpret a truth assignment as signs \(x_v\in\{+1,-1\}\); a clause is NAE-satisfied if its signed literals have both signs. Its ordinary signed incidence matrix has entries \(+1,-1,0\), with signs as declared in the clauses. More generally one may give each nonzero entry an arbitrary positive magnitude multiplying its declared sign.

As in the preceding autarky note, any nonzero real vector \(h\) in the kernel of such a weighted signed incidence matrix gives an exact partial NAE autarky on its nonzero support: in each touched row the nonzero weighted signed values sum to zero and hence include both signs. Assigning the signs of all those variables satisfies that row independently of the remaining variables. Remove the assigned variables and every touched clause. Exact satisfiability is preserved by this retraction. This basic linear-autarky idea is not a novelty claim.

For a connected incidence component of the stated degree-diagonal class, let it have \(m\) clauses and \(n\) variables. Since clause degree is exactly \(k\) and variable degree at most \(k\), \(km\le kn\). If even one variable has degree less than \(k\), strict inequality gives \(m<n\). Its ordinary signed matrix therefore has a nonzero rational kernel. Find one by Gaussian elimination and apply the exact autarky.

After any nonempty such removal inside the original connected component, each surviving connected component has a variable that lost at least one original incidence. To see this precisely, take a path in the earlier connected incidence graph from that surviving component to a removed vertex, and its first departing edge. A retained clause cannot be adjacent to a removed variable, because every clause touching a removed variable was itself removed. Hence this departing edge joins a retained variable to a removed clause. Its variable degree in the residual is less than \(k\). All residual clauses that remain have their original \(k\) literals, and all variables still have degree at most \(k\). Thus every surviving connected component is again nonregular, with fewer clauses than variables and another nonzero kernel. Repeat until empty (isolated variables are arbitrary). Each step removes at least one variable, so this is a deterministic polynomial constructive proof of:

- every connected nonregular signed NAE formula with clause width \(k\) and max variable occurrence \(k\) is satisfiable;
- in a connected \(k\)-regular instance, any exact nonempty kernel autarky, even obtained from positively reweighted entries, suffices to solve the entire remaining instance by the same procedure.

A direct fallback for a connected regular instance is to pay one arbitrary clause, delete it, and apply the nonregular algorithm. Every surviving connected component has lost a variable incidence through the deleted clause by original connectedness, so is nonregular. This constructs an assignment violating at most one original clause. It does not assume that the original regular instance is satisfiable.

## 2. Exact sign-pattern characterization of the regular case

In a connected \(k\)-regular component, \(m=n\), so let \(A\) be its square signed incidence pattern. Let \(\mathcal Q(A)\) consist of all real square matrices with exactly that sign/zero pattern: each nonzero entry of \(A\) may independently receive any strictly positive magnitude with its sign unchanged.

Then
\[
 \boxed{\text{the connected regular signed NAE instance is satisfiable}
 \iff \mathcal Q(A)\text{ contains a singular matrix}.}
 \tag{1}
\]
For the forward direction, take a NAE truth assignment \(x\in\{\pm1\}^n\). In every row both literal signs occur. Give each positive-literal-sign term magnitude equal to the number of negative-literal-sign terms in that row, and give each negative-literal-sign term magnitude equal to the number of positive-literal-sign terms. These positive integers balance the row's weighted signed sum, so the reweighted matrix \(W\) satisfies \(Wx=0\). The nonzero vector \(x\) proves singularity. Conversely, take any \(W\in\mathcal Q(A)\) with nonzero kernel vector \(h\). Its sign autarky is exact; connected regularity and Section 1 then solve all residual components. No particular choice of signs of the zero coordinates is needed in the first step.

A square sign pattern is **sign-nonsingular** (SNS) when every realization in \(\mathcal Q(A)\) is nonsingular. Equation (1) is therefore an exact NAE decision criterion on a connected degree-diagonal regular component. Apply it independently to connected components; one must not infer that singularity of a whole disconnected block-diagonal matrix solves its other regular components.

## 3. Classical polynomial decision and explicit rational singular witness

The underlying bipartite incidence graph of a regular component has a perfect matching by Hall's condition. Indeed a subset of rows has \(k\) edges per row directed into its neighbors, each neighbor degree at most \(k\), so the number of neighbors is at least the subset size. The same argument and removal of a perfect matching give a decomposition into \(k\) disjoint perfect matchings. Hence every edge belongs to a perfect matching, and the connected graph is 1-extendable in the standard bipartite matching terminology.

In the determinant expansion for a square sign pattern with a perfect matching, each nonzero term corresponds to a perfect matching. If all such term signs agree, all positive magnitude choices yield a nonzero determinant with that fixed sign. If two term signs disagree, one can obtain a positive singular realization; the explicit construction below proves this direction without relying on an unspecified continuity witness.

The polynomial-time solution of the fixed sign-nonsingularity/even directed circuit problem is classical: N. Robertson, P. D. Seymour and R. Thomas, [*Permanents, Pfaffian orientations, and even directed circuits*](https://annals.math.princeton.edu/1999/150-3/p05), *Annals of Mathematics* 150 (1999), 929–975. The primary paper explicitly treats both SNS recognition and the even **simple directed circuit** problem. We invoke that theorem, not a simple parity walk test.

Here is the exact combinatorial correspondence and witness recovery. Choose a reference perfect matching and permute column indices so it is the diagonal. For each non-diagonal allowed edge from row \(i\) to column \(j\), form a directed arc \(i\to j\) with sign label
\[
 \ell_{ij}=-\operatorname{sgn}(A_{ij}/A_{ii}).
\]
A simple directed cycle of length \(t\) describes the alternate matching obtained by replacing the diagonal choices along that cycle. Its determinant term sign ratio relative to the reference is
\[
 (-1)^{t-1}\prod_{i\to j}\operatorname{sgn}(A_{ij}/A_{ii})
 =-\prod_{i\to j}\ell_{ij}.
\]
Thus an opposite term arises exactly from a simple directed cycle whose product of arc signs is **positive**. Conversely any opposite perfect matching differs from the reference on disjoint alternating cycles, and the product of their term sign ratios is negative, so at least one such positive-product cycle exists.

Subdivide each positive-label arc into a directed path of length two using its own fresh intermediate vertex, and leave each negative-label arc of length one. A simple directed cycle in the subdivided graph corresponds to a simple directed cycle of the original arc graph, because its intermediate vertices have in/out-degree one and are private to their arcs. Its length is even iff the original cycle has positive label product. Apply the cited polynomial even-directed-circuit decision algorithm. An even **closed walk** test would be wrong: repeating an odd cycle or concatenating two of them can give an even walk. If a cycle is known to exist, self-reduce the decision by deleting one edge whenever an even simple directed circuit still exists. In the resulting edge-minimal graph, every edge lies on the same remaining even simple cycle (otherwise an unused edge could still be deleted). Recover that cycle, undo the subdivisions, and obtain a perfect matching with opposite term sign. The number of decision calls is polynomial.

To construct a positive **rational** singular realization from two opposite perfect matchings \(M_+,M_-\), take an integer \(L>n!\). In realization \(W_+\) give entries of matching \(M_+\) absolute magnitude \(L\) and all other nonzero entries magnitude one, with their original signs. The selected determinant term has absolute value \(L^n\); every other term has magnitude at most \(L^{n-1}\) and their number is at most \(n!-1\). Thus the determinant has the chosen term sign. Define \(W_-\) similarly; its determinant has the opposite sign. These integer weights have polynomial bit length.

Change the differing entries from \(W_+\) to \(W_-\) **one at a time** through positive or negative magnitudes of their preserved declared sign. Compute each endpoint determinant exactly by rational/integer elimination. Somewhere an endpoint is already zero or a single entry change crosses from one nonzero determinant sign to the opposite. In the latter case let the determinants before and after the single change be \(d_0,d_1\), and its entry values \(a_0,a_1\). The determinant is affine in this one entry. Replacing it by
\[
 a_*=\frac{|d_1|a_0+|d_0|a_1}{|d_0|+|d_1|}
\]
gives determinant exactly zero, and the new value retains the nonzero declared sign as a strictly convex combination. All other entries are unchanged. Multiplying the entire realization by the positive denominator gives an integer matrix of the same sign pattern and zero determinant, if desired. Bit sizes of all endpoint determinants and this interpolation are polynomial in the input size by the determinant term-size bound; no irrational root isolation is needed.

Find a nonzero rational kernel of this singular realization, apply the independent sign autarky, and solve the remaining nonregular components by Section 1. Every resulting Boolean truth assignment is checked on the original declared literals. This is a deterministic polynomial constructive decision and witness procedure for the signed degree-diagonal class, with the cited classical even-circuit/SNS recognition as its nontrivial standard subroutine.

## 4. The \(k\ge4\) regular case is always satisfiable, including signed literals

The sign-pattern criterion also has a direct structural consequence from the same primary paper. RST, Section 7.8, states that a bipartite 1-extendable graph of minimum degree at least four has no Pfaffian orientation (their proof uses a conformal even subdivision obstruction). See the [full primary paper, Section 7](https://www.kurims.kyoto-u.ac.jp/EMIS/journals/Annals/150_3/seymour.pdf). The exact hypotheses match a connected proper \(k\)-regular incidence graph for \(k\ge4\): it is bipartite, simple under the stated distinct-variable clause assumption, connected, and 1-extendable by the Hall decomposition above.

For clarity, convert a signed matrix pattern to an orientation of this incidence graph by orienting a positive entry from its row to its variable and a negative entry oppositely. Along an alternating cycle of \(2t\) edges, if \(s\) cycle entries are negative, the number of edges agreeing with one traversal direction has parity \(t+s\): if all signs were positive, exactly \(t\) edges would agree, and each sign change toggles the parity. The term ratio of exchanging matching choices on that cycle is \((-1)^{t-1+s}\). Thus equal determinant signs across such a swap are exactly the condition that this cycle is oddly oriented. Every central even cycle (one whose vertex deletion leaves a perfect matching) is alternating for some perfect matching, by combining alternating edges on it with an off-cycle perfect matching. Conversely the symmetric difference of any two perfect matchings consists of such cycles. This proves that an SNS sign pattern with a perfect matching gives a Pfaffian orientation in the classical sense (and conversely for this bipartite orientation convention).

Therefore on the stated \(k\ge4\) regular graph, RST 7.8 excludes **every** SNS sign pattern, regardless of the declared literal signs. Equation (1) gives NAE satisfiability for every such sign pattern, with the polynomial construction of Section 3. Together with Section 1, every proper signed uniform-width-\(k\) formula with max variable occurrence \(k\ge4\) is satisfiable componentwise in this scope. At \(k=3\) the exact SNS classification applies instead; there can be regular unsatisfiable components.

For comparison with known literature, Stefan Porschen, Bert Randerath and Ewald Speckenmeyer, [*Linear Time Algorithms for Some Not-All-Equal Satisfiability Problems*](https://doi.org/10.1007/978-3-540-24605-3_14), SAT 2003, pp. 172–187, give the diagonal monotone-class linear-time bicolorability result. The positive 4-uniform 4-regular case is also a known theorem discussed and strengthened by Henning and Yeo, [*Not-all-equal 3-SAT and 2-colorings of 4-regular 4-uniform hypergraphs*](https://doi.org/10.1016/j.disc.2018.05.002), Discrete Mathematics 341 (2018), 2285–2292. Thus this note is an explicit signed degree-diagonal derivation combining known autarkic, matching and sign-pattern tools; it does not present the known monotone tractability or the underlying RST algorithm as new discoveries. Arbitrary higher-occurrence NAE is not covered. In particular the known hard linear NAE regular families with clause width three and variable occurrence at least four are outside this diagonal premise.

## 5. Exact optimum and coarse soft partition in this class

For each connected component use the decision above. A nonregular component is satisfiable. A satisfiable regular component has a constructive exact assignment. An unsatisfiable regular component has no zero-violation assignment but, by the one-row payment argument in Section 1, has an assignment violating at most one row. Its minimum number of violated clauses is therefore exactly one. Disconnected components have no shared variable, so these minima add. In particular the exact minimum number of mixed/violated NAE clauses throughout this degree-diagonal source class is the number of its SNS regular components (zero for \(k\ge4\)), and a witness attaining the minimum is obtained deterministically in polynomial time.

For the real positive soft NAE partition
\(Z_\tau=\sum_x \tau^{B(x)}\), \(0<\tau\le1\), with \(n\) variables and this computed optimum \(B_{\min}\), the elementary bounds
\[
 \tau^{B_{\min}}\le Z_\tau\le2^n\tau^{B_{\min}}
\]
give the desired coarse additive \(n\log2\) log estimate for any positive temperature. The point is that the optimum is actually computable under the degree-diagonal hypothesis, not merely that these bounds hold abstractly. A connected cubic signed NAE instance therefore cannot be an asymptotic fixed-positive-gap NO instance under normalized clause violation, but this says nothing about the exact-one/B2 fixed-gap promise (a different predicate), or hard higher-occurrence NAE. If \(\tau=0\), exact satisfiability has already been decided and one may report zero separately.

## 6. Fixed independent finite controls

The replay enumerates actual ordinary signed NAE assignments and actual matching term signs for five fixed regular incidence banks: \(3\)-row complete incidence (synthetic indexed scope control), two distinct six-row cyclic triple banks, the seven-row Fano incidence \((j,j+1,j+3)\) modulo seven, and a four-row width-four complete incidence control. It checks all 512 literal sign patterns on the three-row bank and 120 fixed sign patterns on each other bank, for 992 cases. The finite implementation uses literal enumeration of perfect matchings to obtain oppositely signed pairs, **not** a claimed implementation of the classical general RST algorithm. For every case it verifies the exact equivalence of existence to opposite determinant term signs.

There are 990 positive cases; each gets explicit determinant-dominated endpoint matrices, exact integer Bareiss determinants along the one-entry sequence, rationally interpolated singular matrices when needed, exact kernel signs, and original literal assignment backfill. There are 720 rational crossing interpolations and 5,953 endpoint/singularity determinant checks in the fixed positive runs. The two NO controls are paid one source row and independently verified to violate only that one row. In particular the all-positive Fano incidence has 24 perfect matching terms all of the same sign, determinant \(24\), and no NAE target; it is a strict SNS NO control. The all-positive six-row banks have opposing terms and exact NAE targets, including a nonsingular unweighted incidence (determinant \(-9\)) whose sign pattern nevertheless admits a positive rational singular realization. Thus singularity of the original unweighted matrix alone is not the exact criterion.

All controls are ordinary explicit short-girth sources, not raw inventories or a new high-girth experiment. The signed weighted-kernel, degree-diagonal, and primary SNS/even-circuit arguments prove their stated general structural scope independently.
