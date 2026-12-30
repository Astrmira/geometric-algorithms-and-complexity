# Monochromatic-run lower and upper certificates for actual signal occurrence paths

Consider one verified physical signal equality path of n occurrence copies. Its own disjoint equality packets have minimum defect equal to adjacent-bit disagreement. All other factors are actual guarded odd-cycle pods, with disjoint private row ownership, a demanded bit b, and a nonempty ordered list of its physical signal ports. For fixed signal bits the exact pod minimum defect is one if no own port equals b and zero otherwise, including arbitrary private clone cheating (as verified in the earlier full-port proof). All upper witnesses can be filled independently. Nonnegative integer owner weights can also be used for a weighted version. The following result is an exact computable two-sided certificate without assuming small incidence frontier.

A monochromatic run is a nonempty interval of constant signal bit, maximal in a signal word. For an interval J=[l,r] of bit b, let C_b(J) count pods demanding 1-b whose first and last ports both lie in J. Let R_b(J) count pods demanding b having consecutive physical ports p<p' with p<l<=r<p'. Count a pod at most once in this quantity: its open consecutive-port gaps are disjoint.

For a complete word x with runs J and respective bits b define

F_minus(x)=number of switches + sum C_b(J),
F_plus(x)=F_minus(x)+sum R_b(J).

The true physical defect after optimal private completion D(x) satisfies
F_minus(x) <= D(x) <= F_plus(x).

Proof: a wrong pod contained entirely in one wrong-color run is truly unsatisfied. Every other unsatisfied pod, if there is more than one run touching its span, has all its ports of the wrong bit, so there is a nonempty maximal correct-bit run strictly between consecutive ports. This run is counted by R. Thus every omitted deficit is charged at least once. Other risk charges can be redundant, including charges for actually satisfied pods, but nonnegativity makes this a valid upper bound. All physical ownership is exactly as in the local factor proof; neither inequality presupposes uniform private aliases. Actual D(x) can always be checked by its explicit local table and physical backfill.

Both minima are mechanically computable as ordinary shortest paths. State (r,b) means positions through r are partitioned into alternating runs, ending in bit b. For each l<=r, append [l,r] following state (l-1,1-b) at cost one plus C_b, and optionally R_b; starting at l=1 incurs no switch. Store a predecessor and backtrack. There are O(n²) arcs and 2n states; even direct computation of all interval charges by inspecting all port lists is polynomial. Here labels, not only their spans, are actual input. Let L=min F_minus, U=min F_plus, and x_U an upper minimizer. Then

L <= OPT_phys <= D(x_U) <= U.

Hence if U-L<=epsilon times the physical row count, the algorithm returns a certified additive-near-optimal physical word. If L=U it returns an exact optimum. These statements are independently verifiable by shortest path potentials and actual row counts; the method may otherwise produce an arbitrarily weak certificate. In particular it does not resolve arbitrary Set Cover layouts or establish a general approximation guarantee. One may additionally verify the backfilled lower-minimizer and take the better actual word.

## Strict wide-frontier carrier

Take L blocks on the one physical signal path. In every block place r positive and r negative independent size-K pods, K=2ell with ell odd >=3. Within block place their actual ports in round-robin order, one occurrence of each of its 2r pods in each of K rounds, with the same order per round. Every pod's consecutive-port gap has at most 2r-1 positions. All private pod roots are fresh.

For any complete word, if a block is monochromatic, at least r wrong pods have their entire span inside a wrong-color run. If it is not monochromatic, it has at least one switch internal to that block. Therefore F_minus>=L: these contributions use disjoint physical pod owners or internal path links, and no charge has been reused across blocks.

Choose the first half of the rounds in block 1 to be zero, its second half one; reverse these phases in block 2, and alternate thereafter. There is exactly one switch internal to each block, with none between blocks. Each pod sees both bits, every maximal run has length at least 2r, and no run can lie strictly inside a consecutive-port gap. Thus all C and R terms vanish and F_plus=L. Both shortest path certificates give exact physical optimum L, with a true backfill. This is a strictly wider certificate than requiring uniformly small occurrence-order frontier: immediately after the first round of each block, all 2r pod satisfaction flags are live. The actual primal graph also contains a K-clique per factor. Both parameters can grow arbitrarily with r,K, whereas these shortest paths remain polynomial. This does not exclude a different low-width representation or some other simple exact algorithm for the carrier.

The ordinary source has R0=2rLK proper rows, 1+R0/2 semantic roots, and one common signal. The established balanced exact-five occurrence completion gives 67R0-16+11a physical variables with the required padding a and 5/3 as many rows, preserving the exact local and equality tables. All ports occur exactly once along the signal path, with every private ownership distinct and connected through that signal. This proof is analytic, not a new physical raw replay. There is no claimed fixed-gap for growing r or K, no native incidence-girth implication, and no universal NP inclusion.
