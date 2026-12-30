# Gap-preserving randomized exact-five clone-block source with safe private-guard retraction and exact mixed-arity conformal majority law
2026-12-27 | B4 + C7 force gadget | Pure mathematics | Actual construction and scoped initial progress

This proof combines an actual gap-preserving randomized equality-clone source construction, a classical private force gadget, an elementary expander union bound, and the signed-unit atomic/marginal-law geometry. The point is to exhibit a genuine family where the initial majority trajectory has a complete conformal monotone repair law on a verified mixed binary/ternary affine subchart, rather than assume a favorable random-looking graph. It does **not** eliminate the original SAT residual or prove universal iterative progress.

## 1. Input and five-clone equality blocks

Take any proper balanced exact-five ternary source F on n occurring variables and m=5n/3 physical clauses. Each variable has either two positive/three negative occurrences or vice versa. Complement individual variable coordinates so every variable has three positive occurrences and two negative occurrences. This preserves satisfiability, actual clause defect, properness and all occurrence counts. Fix arbitrary actual indexing of its three positive and two negative occurrences.

For a positive integer L, replicate every physical payload clause L times, using a fresh clone for each of its three original literal occurrences in each copy. Thus the total clone count is
\[
 V=3mL=5nL.
\]
Within an original variable v, group the five clones with each copy index i in {1,...,L} into a block:
\[
 A_{0,i},A_{1,i},A_{2,i}\quad\hbox{(positive payload occurrences)},\qquad
 B_{0,i},B_{1,i}\quad\hbox{(negative payload occurrences)}.
\]
Every clone has exactly one payload occurrence of the stated sign. No clone occurs in a different payload row. Each payload clause still has three distinct original variables (and therefore distinct clones).

For each original variable independently choose two random permutations sigma,tau of its L block indices. We may sample independent uniform derangements; block fixed points would cause no physical loops anyway, since all cross arcs have distinct clone types. Put the following ten directed arcs per five-clone block into its equality digraph:
* Same-sign A cycle A_0,i -> A_1,i -> A_2,i -> A_0,i.
* Same-sign B arc B_0,i -> B_1,i.
* Three opposite-sign fixed arcs A_0,i -> B_0,i, A_1,i -> B_0,i, A_2,i -> B_1,i.
* Opposite-sign return arcs B_0,i -> A_0,sigma(i), B_1,i -> A_1,tau(i), B_1,i -> A_2,i.

Every clone has exactly two incoming and two outgoing arcs:
- A_0,A_1,A_2 each has one cycle incoming, one corresponding return incoming, one cycle outgoing and one fixed outgoing to B.
- B_0 has the two fixed A_0/A_1 incoming, and its B_1 arc and sigma return outgoing.
- B_1 has incoming A_2 and B_0, and the tau and fixed A_2 return outgoing.
All endpoints are distinct clones by construction, including when sigma or tau fixes an index. There are precisely 2V arcs over all original variables.

The fixed arcs inside each five-clone block, excluding the sigma and tau arcs, induce a strongly connected digraph: the A triangle reaches both B nodes, B_0 reaches B_1, and B_1 reaches A_2. Thus every nonempty proper subset of one block has at least one fixed internal outgoing arc to its complement. The two remaining arcs per block are exactly the block-index permutation arcs between source and target blocks, one sigma and one tau.

This explicit block geometry will be important: the graph of same-sign equality adjacencies is always the disjoint union of A triangles and B pairs, regardless of the random permutations.

## 2. Elementary random block expansion and actual clone expansion

We verify the probability of directed expansion, rather than assume the block graph expands. Let q=L and gamma=1/100. For two independent uniformly random permutations of q elements, consider the multigraph of their directed permutation arcs. Fix a subset S of size 1<=s<=q/2. For one permutation its image of S is a uniform s-subset. If its outgoing cut count is j, the probability is
\[
 \Pr(j)=\frac{\binom{s}{j}\binom{q-s}{j}}{\binom q s}.
\]
If the combined outgoing cut is less than gamma s then each separate cut count is at most floor(gamma s). Union over all subsets of size s gives the bound
\[
 T_s\le
 \frac{\bigl(\sum_{j=0}^{\lfloor\gamma s\rfloor}
           \binom{s}{j}\binom{q-s}{j}\bigr)^2}{\binom q s}.
\]
For j>=1 use the elementary binomial estimate
\[
 \binom{s}{j}\binom{q-s}{j}
 \le (e^2 sq/j^2)^j
 \le (e^2 q/(\gamma^2s))^{\gamma s}.
\]
The last inequality follows because t log(e^2 sq/t^2) is increasing for 0<t<=sqrt(sq), and j<=gamma s. The term j=0 equals one and also satisfies the upper bound. Also floor(gamma s)+1<=e^{gamma s} and \(\binom qs\ge(q/s)^s\), the latter following from its product formula. Hence
\[
 T_s\le [ C_\gamma(s/q)^{1-2\gamma}]^s,\quad
 C_\gamma=e^{2\gamma}(e^2/\gamma^2)^{2\gamma}<1.28.
\]
At s/q<=1/2 the displayed bracket is <0.65 (gamma=.01). For s<=sqrt(q), the bracket is at most a=1.28 q^{-0.49}. Splitting the union bound at sqrt(q) gives total failure no larger than
\[
 \frac{a}{1-a} + \frac{0.65^{\sqrt q}}{1-0.65}
\]
with harmless conservative rounding at the boundary. For two uniform derangements, conditional failure is at most nine times this bound: by the inclusion-exclusion formula a uniform permutation on q>=2 elements is a derangement with probability at least 1/3, and conditioning the independent pair costs at most a factor of nine. The construction may instead use unconditioned permutations, since their block fixed points introduce no actual physical loops.

Take, for definiteness, L=500(n+1)^8. Then a<=.061(n+1)^{-3.92}, a<1/2. Multiplying the bound by 9n for the n independent original-variable block graphs gives a total probability below 1/4 (indeed the small-s term is <=1.1n/(n+1)^{3.92} and the large-s term exponentially smaller). Standard uniform permutation sampling takes polynomial expected time; with derangements one can use a bounded O(log(nL)) trial cap and accept a failure flag on overflow, whose total probability is made <1/16 by the geometric rejection bound. Alternatively use the direct unconditioned permutation version. No computational expansion test is assumed. With probability at least 3/4 before sampling-cap failure, every original variable's block graph has \(\partial^+S\ge\gamma|S|\) for all s<=L/2. Its in/out balance extends this to \(\partial^+S\ge\gamma\min(s,L-s)\).

We next lift this bound to the actual five-clone digraph H_v deterministically. For S of at most 5L/2 clones, write f for its number of full blocks and p for its number of partially occupied blocks. Then f<=L/2 and |S|<=5f+4p. Every partial block contributes at least one fixed internal outgoing cut arc as established in Section 1, so \(\partial^+_{H_v}S\ge p\). The block expander gives at least gamma f permutation arcs from full to nonfull blocks; of these, at most 2p land in partial blocks since their block permutation indegree is two. All the other arcs land in empty blocks and are true clone outcut arcs. Thus also
\[
 \partial^+_{H_v}S\ge \gamma f-2p.
\]
If p>=gamma f/4, then |S|<= (20/gamma+4)p<=24p/gamma. Otherwise \(\partial^+S>\gamma f/2\) and |S|<=(5+gamma)f<=6f. Both cases yield the uniform clone expansion
\[
 \partial^+_{H_v}S\ge \alpha |S|,\qquad \alpha=\gamma/24.
\]
The case f=0 is included in the first inequality. For larger S use its complement because H_v has equal in- and outdegree at every clone, hence equal in- and outcut counts across any cut. We obtain \(\partial^+_{H_v}S\ge\alpha\min(|S|,5L-|S|)\) for every S. The graph is consequently strongly connected on the good expansion event (every proper nonempty subset has a nonzero outcut).

This proof is purely elementary and applies to the actual fixed block construction, not to an unverified generic high-girth lift. In fact the source has short cycles; that is allowed.

## 3. Proper balanced exact-five completion and exact private-guard retraction

For every directed clone equality arc e:a->b create four private variables p_e,A_e,B_e,C_e. (These capital A/B names are private guards, not the five-clone block labels from Section 1.) Put the implication row
\[
  (\neg a\vee b\vee p_e)
\]
and the five private force rows
\[
 (\neg p_e\vee A_e\vee B_e),\
 (\neg p_e\vee A_e\vee\neg B_e),\
 (\neg p_e\vee\neg A_e\vee B_e),\
 (\neg A_e\vee\neg B_e\vee C_e),\
 (\neg A_e\vee\neg B_e\vee\neg C_e).
\]
This is C7's previously audited balanced private force gadget. Index ALL 2V arcs cyclically; add a filler per arc i
\[
 (p_i\vee C_i\vee\neg C_{i+1})
\]
and partition all private C variables into disjoint triples, adding an all-negative clause for each triple. This partition exists since 2V is divisible by three (V=3mL), and all triples are distinct variables. The cyclic indices are distinct adjacent arcs since the nontrivial construction has at least two arcs.

All clauses are proper: every implication arc joins distinct clones and its fresh private pad; each force row uses distinct private variables; each cyclic filler uses private p and two distinct C variables; payload rows retain properness. Repeated endpoint arcs, if any, get different actual pads and physical row IDs. The degree and sign counts are exact:
* Each clone has one payload occurrence, two positive incoming implications and two negative outgoing implications, hence 3/2 or 2/3.
* Every p has positive implication and filler, and three negative force occurrences.
* Every private A has two positive occurrences (first and second force rows), three negative (third, fourth, fifth); B is analogous (positive first/third, negative second/fourth/fifth).
* Every private C is positive in fourth force and own cyclic filler, negative in fifth force, predecessor cyclic filler, and its all-negative triple.

There are V+4(2V)=9V variables. The physical clause count is
\[
 V/3+2V+5(2V)+2V+2V/3=15V=45mL.
\]
Every variable therefore truly has balanced exact-five occurrences. The cyclic C fillers connect all arc gadgets, each force gadget connects its private variables, and the implication rows attach every clone (each has four arc occurrences). Thus the full source is connected, even if the original F was disconnected.

The force property is simple. If p=1, the first three force rows demand A∨B, A∨¬B, ¬A∨B. All three can hold only with A=B=1. The last two then demand C and ¬C simultaneously. Consequently at least one of the five private force rows is false for every p=1. If p=0 and A=B=C=0, all five rows are true. With all private variables zero every filler is also true.

**Exact optimum and near-safe retraction.** Take any full source word, not necessarily coherent with the compiler or private gadgets. Keep all clone bits, reset ALL private p,A,B,C to zero. This satisfies every force and filler row. It can lose at most one implication row per formerly true p, whereas every such p had at least one distinct false private force row. Implications with previously false p are unchanged. Payload rows are unchanged. Hence the reset cannot increase the genuine full physical defect. Conversely all-zero private backfill of any clone word has exactly its reduced defect, namely its number of false payload ternary rows plus wrong binary implications (\neg a∨b). This is an actual existence/near-safe retraction, not a claim of preserving every old good row for arbitrary full profiles.

The construction stores a verifiable mapping of actual clone, arc, guard and payload row IDs; all arguments use that verified physical mapping. Blind discovery of this mapping on arbitrary unlabelled source input is not asserted. A reduction that itself constructs the image has the mapping available, and it is directly auditable by row checks.

## 4. All-word gap preservation

On the good expansion event, consider any full word and its safe reset clone word from Section 3. For each original variable, round its 5L clone bits to their majority bit b_v (tie arbitrarily). The number of differing clone occurrences is M_v, the smaller of its counts of zeros and ones. Wrong reduced equality implications are exactly outgoing arcs from its one-clone subset. By the actual expansion of H_v their number is >=alpha M_v.

Let h_p be the number of false actual payload copies before this semantic rounding, and M=sum_v M_v. Under rounded clone bits the false payload count is exactly L times F(b), where F(b) denotes the false-clause count of the original source at b. Changing one clone occurrence affects at most its unique actual payload row. Therefore
\[
 L F(b)\le h_p+M.
\]
Since alpha<=1, the original full physical defect satisfies
\[
 h_{\rm full}\ge h_p+\alpha M
 \ge \alpha(h_p+M)
 \ge \alpha L F(b)
 \ge \alpha L\,\mathrm{OPT}(F).
\]
This is an all-word bound, not a statement only about repeated clone assignments. The reset argument equivalently charges every masked wrong implication to its own private force row, without double counting.

If F is satisfiable, repeat a satisfying bit throughout each original variable's clone fiber and set all private variables zero. Every actual payload, implication, force and filler row holds. This completeness is deterministic for every permutation realization. If instead every original word has at least delta m false rows, every full word has defect >=alpha delta m L on the good expansion event. Dividing by the actual 45 m L physical row count gives fixed positive gap
\[
 \varepsilon_{\rm clone}=\alpha\delta/45.
\]
The randomized construction has polynomial blow-up and the verified good expansion probability from Section 2. It is a legitimate gap-preserving randomized source transformation for any fixed input original balanced exact-five gap (with the stated output gap, not claiming equality to some different prescribed threshold). No appeal to a native high-girth reduction, or to a conjecture about random SAT, is made.

## 5. Exact initial mixed-chart conformal geometry

The majority word of the physical full balanced exact-five source is explicit from actual signs: private p,A,B,C all zero; A-type positive payload clones one; B-type negative payload clones zero. The latter follows from their two incoming positive, two outgoing negative equality occurrences and the one payload occurrence. Thus all payload rows have three true literals. All force and filler rows are true. Wrong implications are exactly the three fixed A->B arcs in every five-clone block. All B->A returns have both binary literals true; same-sign equality arcs have exactly one binary literal true. Hence the actual majority defect is
\[
 h_0=3nL,
 \qquad h_0/(15V)=1/25.
\]
It is independent of the random block permutations.

Use the actual Petrank selector/garbage affine chart of the full physical source. Pin all private truth variables to zero, fix a true selected witness in every force/filler row, and in an implication row pin the private p selector to zero. Its private garbage readout is then zero as well. The remaining actual affine coordinates in that row are exactly the binary equality selector chart
\[
 s_1+s_2=1,\qquad g_k=\ell_k(x)-s_k.
\]
Payload rows retain the ternary selector chart. In every actual reduced good row choose a currently true witness, arbitrarily (unique on same-sign binary equality); in each bad binary row choose either false witness. This gives a coherent current integer affine y in the verified physical subchart. The private and force/filler readouts remain fixed throughout. Every integer direction below is an actual integer tangent of this full subchart, and no invented material/readout is required.

Define a real affine point p in the same subchart: on all clone truth coordinates p_x=1/2; in each binary equality use p_s=(1/2,1/2), p_g=(0,0); in each ternary payload use selected p_s=1/2 and other p_s=1/4 each, with p_g=1/2-p_s. All previously fixed private readouts stay fixed. This is genuinely affine and rational. The following law is geometric, using any strictly positive readout L1 weights if desired. We do not need p to minimize an all-half energy on this mixed chart; the monotone moves and their actual gains will be verified directly.

Construct TWO layers. In each, give every clone variable truth direction +1 for its current bit one, -1 for bit zero. In each binary row, perform the selector switch from the selected witness to its only alternative IN BOTH layers. In each ternary row perform its selected-to-one-other switch in one layer, and selected-to-the-other switch in the other, arbitrarily. These directions sum to 4v for v=y-p, coordinatewise on truth and selector readouts, and then on garbage by the actual affine relations.

At a binary same-sign equality row the selected literal is true and the other false, so the truth +1 and -1 switch cancel at the selected garbage position, and the truth -1 and +1 switch cancel at the other. Both garbage directions are zero. Both cancellation endpoints are mandatory and connect two same-sign clones. At a wrong binary equality row both literals are false. Its selected garbage direction is -2 per layer (truth -1, switch -1), the other zero (truth -1, switch +1). Only its other head cancellation is mandatory. At a reverse cross binary equality both literals are true: selected garbage direction zero, other +2, only the selected cancellation mandatory. These are conformal to the corresponding actual scalar v_g values 0/-1/+1. The ternary payload rows have all literals currently true: selected garbage direction zero, other directions nonnegative, hence conformal to their v_g values 0 or 3/4. The private coordinates do not change.

The mandatory graph in EACH layer consists of exactly the edges of the same-sign equality arcs. Its weak components are precisely the A-triples and B-pairs of the actual five-clone blocks (A triangle, B single arc). Crucially there are no mandatory edges across original variable fibers or between opposite-sign clone groups. For each two-ended switch assign it to the component containing both endpoints. For each one-ended switch assign it to the component containing its mandatory cancellation endpoint. Its optional other endpoint is always in a DIFFERENT component:
* For wrong and reverse cross binary equality, the two endpoint clone types have opposite sign groups, even for a permutation return across blocks.
* For a ternary payload, any two endpoint clones belong to distinct original variables by properness.
Thus there are zero same-truth optional collisions and zero cuts, independently of random graph realizations. This is the actual structural escape from the raw private-gadget collisions: those rows and variables were safely contracted first, not silently ignored.

For each component in each layer group its truth directions and its assigned switches into an actual integral tangent d. Every truth and selector entry is 0 or +/-1. A garbage row has at most one truth and one switch contribution in this atom; if both present they cancel because the only co-located pairs are mandatory. All separated same-sign contributions remain conformal across atoms. Hence d is an actual **signed-unit** tangent and belongs to the full TU atlas as a rank-one bank. The atom directions d/4 sum to v with zero L1 cancellation. This establishes a complete conformal decomposition on this mixed actual affine subchart, not merely local row-law compatibility.

## 6. Physical monotone repair law and constant-fraction initial batch

For each component atom the unit step y-d flips precisely the component's A three or B two clone variables and switches its assigned witnesses. The truth word stays Boolean, all selectors remain onehot, and fixed private rows/variables stay fixed. Directly check all physical rows:
* Every same-sign equality within the component has both endpoint bits flipped, so its relation remains satisfied. Same-sign across the component boundary does not occur.
* Every reverse cross equality row has opposite-sign endpoint groups in distinct components; it had both literals true, so flipping at most one endpoint leaves it true.
* Every payload row had three true literals and has at most one clone in any one component because the original variables are distinct. Thus it remains true.
* Every guard force and filler row is unchanged and remains true.
* Each wrong A->B equality within the component's five-node block has one endpoint in this A or B component, so flipping the component repairs all three such wrong rows. Wrong implications outside the block are unchanged.

Thus EVERY atom truth move is a genuine monotone repair preserving all currently good full physical clauses and correcting exactly three currently bad ones, with support size at most three clones. The initial incidence of each bad row is not hidden: it is one of the three fixed A->B arcs in a block. Selector choices respect the same physical true-witness rules; even without these selector choices, the truth-row evaluation is exact.

There are 2nL components per layer, hence 4nL atom moves counted with their actual layer labels. Giving each atom its equal weight 1/4 in the conic representation of v, and normalizing, produces a finite law over actual complete monotone repair words. Each clone is flipped by exactly two of these atom moves, so its common flip probability is rho=1/(2nL). Each binary witness departure likewise occurs twice, so its one alternative is chosen with probability rho. Each ternary witness departure occurs twice, one for each alternate head, each head having probability rho/2. Every bad binary equality is repaired by its two endpoint components in both layers, hence by exactly four atom moves, with probability 2rho=1/(nL). The expected genuine gain is 3 exactly. This is the mixed-arity version of the full-atlas marginal-law equivalence, obtained explicitly from actual graph components, no unknown target distribution.

For a stronger actual batch, deduplicate the two layers' identical truth moves. There are 2nL candidate component flips, each with gain three and at most three clone variables. It can touch at most 15 full physical rows because each clone has exactly five actual occurrences; private truth rows are unchanged. Every physical row is touched by at most three distinct clone components (payload arity three, equality two, force/filler none). Put an edge between candidate moves sharing any touched physical row. This measured conflict graph has maximum degree at most 15*(3-1)=30. Greedy color it with 31 colors, choose the largest color class, and make all those clone flips simultaneously. No physical row is touched by two of the chosen moves, so every genuine individual defect change adds exactly. Therefore the batch preserves ALL previously good rows while lowering the true full defect by at least
\[
 3(2nL)/31=6nL/31=\frac{2}{31}h_0.
\]
The integer gain may of course be larger. All original physical rows can be verified directly. This supplies a deterministic constant-fraction initial monotone improvement on the actual gap-preserving randomized source family, not merely an existence lemma or a heuristic random schedule.

The guard retraction and component law require no source girth; the construction intentionally has short force and clone cycles. The actual randomization is used to guarantee gap expansion on the full source, not to assert generic local randomness of the remaining solver.

## 7. What remains hard

After some component flips the word is no longer the original majority. Mandatory same-sign components and payload oldtrue counts can change. The exact initial law does not automatically persist or iterate to the promised fixed gap. To make all reduced equality implications true, expansion forces each original variable fiber to a uniform bit; at that point the remaining payload defects are exactly the original source defect multiplied by L. In particular globally choosing phase moves to solve the source still includes the original SAT problem. No claim of a universal small-defect solver, NP inclusion, or hardness lower bound follows from the initial progress.

This result is a positive structural image construction: an actual polynomial-blowup randomized gap-preserving source, all-word soundness proof, safe physical guard retraction, complete mixed-arity signed-unit conformal decomposition and explicit initial monotone batch. It avoids a false inference that random independent lifts of arbitrary OR3 sources automatically preserve a gap. The equality expander is precisely what preserves it here, and its expansion follows from the proven random-permutation union bound.

No empirical stock was generated or retuned. The private force and balance gadget originate in C7's prior independently audited construction; the five-clone block overlay, expansion transfer, exact mixed-chart conformal atom law and constant-fraction physical batch are the new parts.
