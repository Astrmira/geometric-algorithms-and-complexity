# C1/C3: separated weighted geometry cannot generate many new expensive scales

We establish a two-sided cross-scale conservation law for actual separated finite three-dimensional stocks. A stronger count-transfer theorem says that if a separated union has many full-price scales, some constituent stock already has many full-price scales on a polynomial window of its own. This controls a natural mixture of independently chosen hard weighted stocks, even with all the actual cross-block ball queries. It does not cover unrestricted close or interleaved stocks and does not settle the free all-scales problem.

Let nonempty finite weighted stocks \(Q_i\subset\mathbb R^3\), \(1\le i\le m\), have positive integer site weights and total block weights \(W_i\), with \(W=\sum_iW_i\). Selection costs one per label. Use sufficiently small similarities to place the stocks at centers \(c_i=(i,i^2,i^3)\), forming a genuinely separated union \(P\) with all original site weights retained. Let \(u_i(s)=\tau_s^{w_i}(Q_i)\), extended by zero for \(s>W_i\), and \(u(r)=\tau_r^w(P)\). The construction can simultaneously require all local physical trace witnesses to be isolated on their blocks, and every choice of one representative per block to yield the exact coarse center trace bank. The strict trace witnesses and affine/lifted GP of the moment-curve centers ensure these by sufficiently small scales. If necessary the finitely many local witness families can be chosen before these scales. The equalities and inequalities below concern the complete family of all actual balls on the union, not just the listed local witnesses.

## Pointwise mixing bound

For every integer \(1\le r\le W\),
\[
 \boxed{\quad
       \sum_i u_i(r)\le u(r)
         \le 6W/r+\sum_i u_i(\lceil r/8\rceil).
         \quad}
\]
For the lower inequality use physical isolation: any global net must, in every local block, hit every local heavy trace at the same absolute threshold. No mark outside that block can serve its isolated witnesses.

For the upper inequality note two consequences of representative-bank stability. First, any real ball cuts at most four blocks partially; five partial blocks would allow all \(2^5\) truth patterns on five centers by independently choosing in/out representatives, impossible for three-dimensional balls. Second, the full-block indices of any ball are a true old ball trace on the center stock, by choosing in-representatives in full blocks and outside representatives in all other blocks.

The center trace family on the indicated moment curve is contained in unions of at most three intervals in the positive-parameter ordering. Indeed the sphere power on \(t\mapsto(t,t^2,t^3)\) is a degree-six polynomial with positive leading coefficient. Its negative set has at most three connected intervals (including the case of multiple roots, which cannot increase this bound). For example the weighted greedy interval net at absolute threshold \(r/6\) on centers with weights \(W_i\) has size at most \(6W/r\), and hits every center trace with total weight at least \(r/2\). For each chosen center take any one actual site in its block.

Additionally select a minimum local weighted net in each block at threshold \(s=\lceil r/8\rceil\). If a global ball misses all these marks, its at most four partial blocks contribute less than \(4r/8=r/2\) weight. If heavy, its full-block total weight is strictly greater than \(r/2\), so one of them is a center-net block and its actual selected representative is hit, a contradiction. This proves the upper inequality. No bound on query radius, and no assumption that balls do not interact across blocks, is needed.

## Exact scope of the integrated conservation law

Define dyadic normalized energy for any weighted family of total weight \(V\) by
\[
                 \mathcal E(Q,w)=\sum_{2^j\le V,\ j\ge0}
                          \frac{2^j}{V}\tau_{2^j}^w(Q).
\]
Let \(\mu_i=W_i/W\). Then
\[
\boxed{\quad
 \sum_i\mu_i\mathcal E(Q_i,w_i)\le\mathcal E(P,w)
 \le6(1+\lfloor\log_2W\rfloor)+7
                      +8\sum_i\mu_i\mathcal E(Q_i,w_i).\quad}
\]
The lower inequality follows by summing the pointwise lower bound, interchanging finite sums, and using the zero extension. For the upper bound use the center cost 6 at each dyadic threshold. At \(r\ge8\) dyadic, \(\lceil r/8\rceil=r/8\) is a local dyadic threshold, so its weighted contribution is exactly eight times the corresponding local normalized contribution multiplied by \(\mu_i\). Summing can only decrease the total relative to summing every local energy term. At \(r=1,2,4\) the local threshold is one; its total cost is at most the total number of labels, which is at most \(W\) because weights are integral. The three exceptional raw normalized payments sum to at most seven. This proves the energy bound.

In particular, if each constituent has integrated energy \(O(\ln(2W_i))\) (for example a uniformly linear profile, or only a uniformly bounded number of scales serving a full logarithmic cost with other scales linear), the union has energy \(O(\ln W)\). It cannot have a growing number of central weighted thresholds each with true cost comparable to \((W/r)\ln(W/r)\). More generally the full integrated energy created by the separated union is at most a constant-factor mass average of its sources plus a linear-scale baseline.

## Stronger local good-scale transfer

We need not assume small local integrated energy. Fix \(c>0\), and call a central global dyadic threshold \(r\in[W^{1/3},W^{2/3}]\) good if \(u(r)\ge cR\ln R\), \(R=W/r\). For sufficiently large \(W\), at every such scale use \(s=r/8\) (an integer dyadic threshold). Put \(R_i=W_i/s=8\mu_i R\), and define \(a_i=u_i(s)/R_i\) if \(R_i\ge1\), or zero if \(R_i<1\). The pointwise inequality and \(6R\le(c/2)R\ln R\) give
\[
                       \sum_i\mu_i a_i\ge(c/16)\ln R .
\]
The ordinary fixed-VC weighted net bound gives a universal constant \(C_0\) with \(a_i\le C_0\ln(2R_i)\) for all locally eligible blocks. It applies to original labels with arbitrary positive weights, by treating the weights as a probability measure. Since \(R_i\le8R\), all \(a_i\) are at most \(C_1\ln R\) for a constant \(C_1\) and sufficiently large \(R\). Thus there is a fixed mass \(\mu_0>0\), depending only on \(c\) and the universal VC constant, of blocks satisfying \(a_i\ge(c/32)\ln R\). Otherwise the weighted average could be at most \((c/32)\ln R+\mu_0 C_1\ln R\), smaller than the preceding lower bound for appropriate \(\mu_0\).

Every one of these locally contributing blocks has
\[
                R_i\ge R^\zeta
 \quad\text{and}\quad
                u_i(s)\ge(c/64)R_i\ln R_i
\]
for a fixed \(\zeta>0\): the first follows from \(C_0\ln(2R_i)\ge(c/32)\ln R\), and the second from \(\ln R_i\le\ln(8R)\le2\ln R\). One may take \(\zeta=\min(1/2,c/(64C_0))\) with a large-size threshold. These are local full-price scales in a fixed polynomial-size local window, not degenerate locally tiny or nearly-full thresholds. Indeed \(s=r/8\ge W^{1/3}/8\ge W_i^{1/4}\) for large \(W\) and \(R_i\ge R^\zeta\ge W^{\zeta/3}\ge W_i^{\zeta/3}\), so \(s\le W_i^{1-\zeta/3}\).

If the union has \(g\) such global good scales, let \(g_i\) count those at which block \(i\) meets the two displayed local conditions. Summing the mass lower bound at each scale gives \(\sum_i\mu_i g_i\ge\mu_0 g\). The local depths corresponding to distinct global thresholds are distinct dyadic values because they are all divided by eight. Hence at least one block has \(\Omega_c(g)\) already-full-price scales in its own polynomial window \([W_i^{1/4},W_i^{1-\zeta/3}]\). In fact a constant total weight fraction of the blocks have at least \(\mu_0g/2\) such scales, by averaging with \(0\le g_i\le g\). This is a cross-scale obstruction stronger than the integrated energy estimate. A collection of constituents each hard at only boundedly many local scales cannot manufacture a growing number of full-price global scales by this separated weighted mixture, even when arbitrary mixed-ball queries are admitted. A construction of this type attaining a full logarithmic-length window must already contain constituents with full logarithmic-length expensive local windows (up to constant fractions and different fixed exponents).

## Actual geometry and exact finite controls

The replay uses five centers \((i,i^2,i^3)\), \(i=1,\dots,5\), and three distinct small rational offsets near each center (common denominator \(2^{130}\)). Every coordinate displacement is at most \(1000/2^{130}\), below the preceding quantitative five-center separation estimate. On the first deterministic proposed sample every ordinary quadruple is affinely independent and no fifth site lies on a four-site circumsphere. Its complete 1,941 true physical traces are enumerated by exact BigInt supporting spheres. The 31 coarse center traces are likewise enumerated. For **every one** of the 1,941 expanded traces, check its full and touched block-index sets belong to the complete coarse bank and at most four blocks are partially cut. The partial-count histogram for 0 through 5 is \((31,340,890,600,80,0)\), so the control includes genuinely mixed and four-partial balls. All eight local traces per three-site block are verified to have isolated witnesses in the full bank.

For five different positive integer weight configurations (including geometric macro weights and strongly unequal blocks), and every integer dyadic threshold, compute exact true global and local weighted minima by subset maxima. Independently test all candidate global nets of one fewer mark (55,344 checks over all configurations). Construct the actual union of the optimum coarse weighted center net (choosing the first label in its selected blocks) and local shifted-threshold optimum nets, and check that this expanded label set hits every true weighted-heavy sphere trace. This validates the constructive pointwise cost, both energy comparisons, and the center interval budget independently of the analytical proof. There are 34 dyadic/profile cases in total. No assumption of disjoint query support is made for the upper bound. The local good-scale transfer is analytical and concerns growing stocks; the finite energy replay verifies the underlying geometric mixing bound rather than purporting to exhibit large-size full-price behavior.

This result isolates a natural separated mixture subclass. It leaves open the free three-dimensional possibility of strongly interleaved, shared, or nonseparated geometric mechanisms that reuse complexity across many scales.
