# Exact acquisition of projection-only labels, and Boolean multisorted Taylor recognition

2026-12-28. NAV continuation of the four symmetric mixed Boolean operation recognition proofs. This result enlarges the derived tag domain to seven operations, gives a common linked WNU algebra on those tags, and mechanically determines which actual shared labels are projection-only in the entire coordinatewise idempotent polymorphism clone (not only in a supplied bank). Consequently it acquires a canonical strong mixed-operation backdoor without assuming its labels or operations are supplied. The rank/size of that backdoor may still be large. No native raw sample or retuning.

## 1. Local nonprojection lemma and synchronizing cyclic terms

Let I be the actual shared Boolean label IDs of a finite explicit factor bank. A coordinatewise idempotent preserving operation of common arity n means one Boolean n-input idempotent function f_i at each actual label i, used consistently at all its occurrences, such that applying the coordinatewise tuple f to any n tuples of every original factor relation gives a tuple of that relation. Operations may vary with i; the common arity and sharing of actual IDs are essential. A family of such global operations (possibly with different arities per family member) is closed under ordinary term composition with common syntax, since each intermediate actual factor tuple remains in its relation. Each term is idempotent. The coordinatewise ordinary projections are always preserving.

We first prove the elementary Boolean clone lemma needed for local operations of any arity. An idempotent Boolean operation f of positive arity n that is not a projection generates (by terms in f) at least one of the four symmetric idempotent ternary operations A=AND3, O=OR3, M=majority3, X=XOR3. This is the classical Boolean clone fact, but the following direct proof avoids an unspecified classification.

If every ternary identification minor of f were a projection, take any partition of its argument indices into A_1,A_2,A_3 (empty blocks allowed). The minor g(x,y,z) sets the coordinates of block A_1 to x, A_2 to y, A_3 to z. A dummy input corresponding to an empty block cannot be selected by a genuine projection, since the Boolean domain has two elements. Define F(S)=f(1_S), where 1_S is the characteristic input of a subset S of argument indices. Idempotence gives F(empty)=0,F(all)=1. For any disjoint S,T, use the partition S,T,complement(S union T): because g is a projection,
\[
F(S\cup T)=g(1,1,0)=g(1,0,0)\vee g(0,1,0)=F(S)\vee F(T),
\]
and at most one of F(S),F(T) equals one. Taking singleton sets, F(all)=1 implies at least one singleton has value one, and the disjointness condition implies exactly one. The union rule then yields F(S)=1 precisely when S contains that singleton. Hence f is a projection, contradiction. Thus some ternary minor g is nonprojection.

If some binary identification minor of g is nonprojection, its two mixed input values are either both zero or both one, since the other two idempotent binary truth tables are projections. Thus it is AND2 or OR2, whose repeated composition produces A or O. If every binary minor is a projection, let a_i=g(e_i) be its one-one outputs. For each pair input with one side repeated, projection behavior implies g(1−e_i)=1−a_i; together with the idempotent extremes this is self-duality. If a=(0,0,0), g=M; if a=(1,1,1), g=X. If a has exactly one one, g is the corresponding projection, contradiction. If a has exactly two ones, permute arguments to a=(1,1,0). The term h(x,y,z)=g(x,y,g(x,y,z)) is idempotent and self-dual. At e_1 it evaluates g(1,0,1)=1−a_2=0, at e_2 it evaluates g(0,1,1)=1−a_1=0, and at e_3 it evaluates g(0,0,0)=0. Thus all its one-one outputs are zero and self-duality gives h=M. This proves the claim constructively on the local algebra with no bound on the arity of an originally supplied operation. In particular any idempotent Boolean clone with a nonprojection operation contains a ternary cyclic term.

Now use common term syntax across the actual label sorts. For arbitrary idempotent ternary operations u,v, define their cyclic composition
\[
\operatorname{Rot}(u,v)(x,y,z)=u(v(x,y,z),v(y,z,x),v(z,x,y)).
\]
If u is cyclic then the rotation of original inputs merely rotates the three inner values and produces the same output, so Rot is cyclic. If v is cyclic, all three inner values agree and idempotence of u gives v(x,y,z), also cyclic. Thus Rot of common global term operations has cyclic local behavior on the UNION of the label sets where its two arguments are cyclic. It remains an actual globally preserving coordinatewise operation. On a Boolean domain a cyclic ternary operation is symmetric: every input triple has at most two distinct bits, and cyclic shifts enumerate all arrangements of each mixed bit count. Therefore the local cyclic outputs are precisely A,O,M,X.

For any finite bank of actual preserving coordinatewise operations at which each label has some nonprojection local operation among the members, the local lemma yields a ternary cyclic term at that label (common syntax in the bank, not necessarily cyclic at other labels). Compose all these terms by Rot. The result is a single globally preserving common ternary mixed tag operation with every local tag in P4={A,O,M,X}. This establishes that existence of such a mixed tag certificate is equivalent to existence of the above nonprojection cover bank. It also establishes equivalence with existence of a common coordinatewise idempotent Taylor polymorphism (e.g. a Siggers tuple) of any arity: a Taylor term is not a projection; conversely the common symmetric ternary operation has the same cyclic/Taylor identities at every label. No general uniform CSP dichotomy is being asserted for arbitrarily many sorts. We only recognize this specific algebraic condition for the given factor inventory. The classical cyclic term theorem gives an alternative proof of the local Taylor-to-cyclic step (Barto and Kozik, *Absorbing Subalgebras, Cyclic Terms, and the Constraint Satisfaction Problem*, arXiv:1201.0557, Theorems 4.1–4.2, p=3>|Boolean|). Here the elementary Boolean argument is sufficient and also covers different local nonprojection witnesses.

## 2. Projection-only set and the restricted seven-tag operation bank

Let
\[
P_0=\{i\in I:\text{every globally preserving idempotent coordinatewise operation is a projection at } i\}.
\]
This set refers to ALL common finite arities and all preserving operations, not just given generators or a fixed list of tags. Set A_0=I\P_0.

For each i in A_0 there is by definition a globally preserving operation nonprojection at i. Choose one for each such label, forming a finite bank (this is an existence argument, not the algorithm). Apply the local lemma and Rot synchronization on these active labels. At any label in P_0 the resulting common ternary term operation is a projection by definition, since it is globally preserving and idempotent. At each active label it is cyclic and hence one of the four symmetric tags. Thus there is a simultaneous actual globally preserving operation using only
\[
P_7=\{A,O,M,X,\pi_0,\pi_1,\pi_2\},
\]
where pi_j is ternary projection onto argument j. Its symmetric-tag label set is EXACTLY A_0, its projection-tag label set EXACTLY P_0. For A_0 empty ordinary global projection suffices. This already implies that acquiring any operation in P7 with a prescribed nonprojection at one label would decide whether that label lies in P0. The following construction achieves that polynomially, despite P7 not being closed under all intermediate superpositions.

## 3. A common linked WNU algebra on P7

Use \Phi(p,q,r,s)(x,y,z)=p(q(x,y,z),r(x,y,z),s(x,y,z)) as in the four-tag proof. Intermediate terms may be arbitrary idempotent ternary Boolean operations; preservation of actual Boolean relations is closed under all these compositions. Only the output of a tag-valued term must lie in P7 for it to preserve a derived P7 relation.

For projections, Rot adds indices modulo three: Rot(pi_i,pi_j)=pi_{i+j mod3}. If the second input q is symmetric, Rot(p,q)=q for ANY idempotent p. If the first input is symmetric and the second is a projection, the three inner evaluations are a permutation of x,y,z, so Rot returns that first symmetric operation. In particular P7 is Rot-closed. Define I(q)=Rot(q,q), which negates a projection index (2j=-j mod3) and fixes every symmetric tag.

Recall the prior linked WNU family W_l on P4 for l=3,4. In full term syntax, F(p,q)=\Phi(p,p,q,q), G(p,q)=\Phi(p,p,p,q), H(p,q)=F(G(p,q),q). On P4, F(p,q) returns q iff p=M, G returns q iff p=X, H returns first input when it is a guard A/O and otherwise returns q. Let u be the H-fold over inputs z_1,...,z_l, let z'_j=H(z_j,u) for j=1,2,3, and put
\[
W_l(z)=H\bigl(\Phi(z'_1,z'_2,z'_2,z'_3),\ \text{left fold of }F\text{ on }z\bigr).
\]
The earlier proof established linked ternary/quaternary WNU on P4: repeated guard dominates one other guard/nonguard, one guard dominates repeated nonguard, and on M/X the operation on one-exception profiles is their commutative OR in the order M<X. This W_l is also conservative: if any guard, its selected result is some actual input guard; if none, the F-fold returns an input. All symbols in the displayed syntax can be evaluated on arbitrary idempotent ternary functions, not just P4. In particular if all its inputs are projections, its output is also a projection.

For z_1,...,z_l in P7, l=3,4, define g as the left fold of Rot over all inputs, then
\[
x'_j=\operatorname{Rot}(g,z_j)\quad(1\le j\le l),\qquad
v=W_l(x'_1,\ldots,x'_l).
\]
If any input is symmetric then g is symmetric: it is the last encountered symmetric input under the fold (an earlier symmetric input is retained when later input is projection). All x'_j are then symmetric; those originally symmetric are unchanged, and originally projection inputs become g. Hence v is a P4 value chosen by the previous W_l. If no symmetric input occurs, all x'_j are projections, so v is a projection.

Also form the term
\[
d=\Phi(\operatorname{Rot}(z_1,I(z_2)),z_1,z_3,z_3).
\]
On the all-projection class, its outer projection index is i_1−i_2 modulo three. It selects z_1 if these indices agree, otherwise selects z_3. This is a majority operation on three arbitrary projection indices: if the first two agree it returns them, while if they differ and there is a repeated value among the three, the third argument is that repeated value. On inputs including symmetric operations, d can be any idempotent intermediate operation and we need no special description.

Finally define
\[
U_l(z)=\operatorname{Rot}\bigl(\operatorname{Rot}(d,I(v)),v\bigr).
\]
This is a term entirely in actual superpositions. If v is symmetric, the outer Rot returns v (regardless of its first idempotent operation). If all inputs are projections, both d and v are projections, inner Rot subtracts v's index and outer Rot adds the same index, so U_l=d. Thus U_l's output always lies in P7, even if some intermediate operations did not. It is conservative on P7: when any input is symmetric its output is v, one of the original symmetric inputs (W_l is conservative on coerced inputs and the coerced default g also occurs among the original inputs); when all inputs projections its result d is an input.

Check the WNU identities and linkage: on repeated p with one exceptional q, there are three cases.
- If both tags are symmetric, coercion changes none of the inputs (each Rot(g,z_j) returns z_j). The result U_l is the previous W_l on P4, so it has the previous position-independent and linked identities.
- If both tags are projections, U_l is d, which gives repeated p on any one-exception profile among its first three input positions, or on all repeated first three if the exception is at position four. It is genuine near-unanimity on these profiles.
- If one tag is symmetric and the other projection, g equals the unique symmetric tag type present in this list, all coerced inputs equal that tag, and v=U_l=g. The result is the symmetric tag independent of whether repeated or exceptional, independent of its position and of l.

Idempotence follows too (all equal symmetric or all equal projection). Therefore U_3,U_4 are a common linked WNU pair on P7, satisfying U_3(p,p,q)=U_4(p,p,p,q) and all one-exception cyclic weak near-unanimity identities. The proof covers mixed pairs exactly. They also preserve every unary subset of P7 by conservativity.

As with the earlier P4 argument, for any explicit Boolean relation R let
\[
T_7(R)=\{(p_i)_{i\in J}:p_i\in P_7,\ p(R,R,R)\subseteq R\}.
\]
Every actual term composition of its input preserving operations still preserves R; although intermediate operations can be outside P7, the output U_l is in P7. Thus T_7(R) is preserved by the fixed U_3,U_4. Likewise any intersection of such tag relations and any unary allowed tag set. This is all that is required by the primary bounded-width theorem of Barto, *The collapse of the bounded width hierarchy*, Theorem8.3/Corollaries6.5-6.6, previously verified. We do not claim \Phi itself is a closed operation on P7, or genuine NU4 on P7; only the explicit linked WNUs just proved are used for exact recognition.

## 4. Uniform polynomial construction for arbitrary explicit original arities

The previous P4 triple-agreement-fiber trick extends directly with six instead of two mixed operation bits. For every ordered triple a,b,c in an actual explicit Boolean relation R, construct the full projection S of R onto the coordinates J where they are not all equal, conditioning on all other fixed coordinates where they agree, as previously. The two actual pairs (a|_J,b|_J) and (a|_J,c|_J) cover every varying coordinate. Empty J imposes no tag restriction.

For a pair u,v, enumerate the SIX output tuples from S corresponding to all ordered nonconstant mixtures of u and v:
\[
p(u,u,v),\ p(u,v,u),\ p(v,u,u),\
p(v,v,u),\ p(v,u,v),\ p(u,v,v).
\]
At every coordinate where u_i!=v_i, these are exactly the six nonconstant ternary Boolean input patterns, possibly permuted by bit orientation, so together determine all six truth values of the local idempotent ternary operation. Its two constant-layer values are fixed by idempotence. The operation is uniquely determined; reject if it is not one of P7. At coordinates not differing, the outputs must equal the common fixed bit. Reconcile the six-value determinations between the two witness pairs. Hence enumerating at most |S|^12 candidate output tuple lists determines every possible tag tuple on J. Verify each candidate by direct application to ALL |S|^3 actual triple inputs and lookup in S; retain precisely T_7(S). This requires no guessed operation at a varying coordinate not covered by a pair. Every valid tag tuple determines its own output list and is included.

The exact equivalence is unchanged: any globally preserving idempotent tag tuple for R preserves every full fixed-coordinate fiber by idempotence. Conversely a tag tuple on the full scope whose restrictions preserve every canonical triple fiber preserves every original triple by taking that triple's own fiber, applying the operation there, and restoring the unchanged common fixed coordinates. Thus a conjunction of the explicit T_7(S) relations on the ORIGINAL shared tag IDs is exactly T_7(R), even if the latter has too many tuples to list. Do not impose tags on a coordinate omitted from one fiber; its actual ID remains the same tag variable wherever it occurs.

For m original tuples, arity a, there are at most m^3 fibers, at most m^12 candidate lists per fiber, and at most m^3 checks of a-bit input/output for each candidate. A conservative naive bound is O(a m^18) array/lookup operations plus exact polynomial dictionary overhead and O(a m^15) total explicit tag-table entries. These are fixed polynomial exponents in the actual input listing. Constant coordinates and repeated fibers may be omitted or deduplicated. No bounded original arity assumption or implicit original-menu oracle.

All these explicit derived tag tables have the common linked WNU pair U_3,U_4. Run uniform (2,3)-minimality with all singleton unary tag relations available, add scopes covering all <=3-variable sets, enforce common <=2 projections by tuple deletion, then self-reduce with unary pins to obtain a global tag assignment. This algorithm is polynomial in the actual explicit listing regardless of arity, exactly as in the previous P4 proof. It also permits any unary subset of P7 as an allowed tag list (U_l conservative). This is an exact feasibility/recognition procedure, not an optimization oracle.

## 5. Exact automatic acquisition of ALL projection-only labels

Construct the explicit P7 derived tag CSP once. For each actual label i, test feasibility with the extra unary constraint p_i∈P4 (symmetric tag, hence nonprojection). This is a single 4-value unary list test from Section 4; all other actual labels may choose any of P7. The result is exact:
- A feasible tag assignment itself is a globally preserving idempotent coordinatewise operation nonprojection at i. Hence i is NOT in P_0.
- If i is not in P_0, Section 2 proved the existence of a simultaneous P7 preserving operation symmetric at EVERY such active label, including i. Thus its single-list test succeeds.

After |I| polynomial tests the exact set P_0, defined using the entire idempotent polymorphism clone of arbitrary common arities, has been acquired. Impose the symmetric-tag restriction simultaneously on all positively tested active labels. Existence follows from Section 2 and is not an assumption that arbitrary per-label witnesses can be combined pointwise. Run the exact tag self-reduction to obtain a SINGLE explicit global P7 operation. Its projection label set is exactly P_0; it cannot have a symmetric tag at a P_0 label by definition. Thus it simultaneously minimizes the set of projection tags in the inclusion order and minimizes any nonnegative monotone weight or rank of that set among globally preserving P7 operations. This is an exact optimum certificate for the projection-label set, unlike optimal whole-factor paid deletion when operations must be symmetric on all labels.

This theorem detects unconditionally the absence or presence of projection-only labels in the given explicit Boolean inventory (relative to its actual shared label IDs and complete chosen tables). In particular the four-symmetric mixed class is precisely the case P_0 empty. It makes no claim that projection-only labels are rare on generic instances, or that their removal yields the minimum possible different-format backdoor.

Pin all P_0 label values and enumerate their actual binary assignments, or if the labels are true affine readouts in a verified original GF(2) chart, let H be the span of their actual normals and enumerate all actual consistent phase assignments on H, including the given offsets. Pin every actual label whose normal lies in H as well, if useful. For each original factor's fixed-label fiber, the single acquired common P7 operation preserves that fiber by idempotence (same pinned profile in all three inputs). On every remaining label its operation is symmetric, so the restriction is precisely a P4 mixed operation preserving ALL observed fibers simultaneously. Therefore the earlier exact mixed Boolean guard/majority/XOR solver works in each phase branch. This is an automatically acquired STRONG backdoor, not merely one phase's favorable operations. The true target branch is included.

For rank k=dim H the branch cost is at most 2^k times a polynomial in the original explicit factor listing. If only actual Boolean labels and no affine chart, it is 2^|P_0|. This is polynomial for logarithmic rank, quasipolynomial for rank O(log^2 N), conditional on original tuple listings being polynomial-size and on actual target/witness backfill semantics. We do not claim a universal small k, and the raw exact-one original row relation can in fact force many projection-only labels. A different strong backdoor may even pin active labels and create new local polymorphisms, so the acquired P_0 is not claimed minimum among all possible conditioned-fiber backdoors. It is the exact canonical projection-only obstruction for the current full unconditioned bank.

## 6. Binary operation sub-bank as a simpler exact partial certificate

For comparison there is also a direct exact recognition of coordinatewise idempotent BINARY Boolean operations (A2=AND, O2=OR, L/R the two projections). It is a related but strictly weaker operation-cover test. Define the binary tag composition \Psi(p,q,r)(x,y)=p(q(x,y),r(x,y)), which is closed on these four binary operations. Let F(p,q)=\Psi(p,q,p), G(p,q)=\Psi(p,p,q), H=F(G(p,q),q). Here F returns q iff p=L, G returns q iff p=R, H picks a guard A2/O2 first else q. On guards \Psi is majority of constant mixed-layer values. Hence using the same H-fold, coerce first three tags, apply guard-majority, then take the H of that and the F-fold yields linked W3/W4 exactly as before; on nonguards L/R the F-fold selects R. This is a conservative WNU family. Thus binary admissibility relations, and unary allowed tag lists, have the same uniform exact (2,3) backend.

For arbitrary explicit original arity use every actual PAIR of original tuples, condition its agreement coordinates, and project the full fiber onto varying coordinates. This pair exposes both order-dependent mixed input bits of every varying binary operation. Enumerate its two mixed output tuples p(a,b),p(b,a) in the fiber, at most m^2 choices, reconcile and verify the resulting binary tags on all actual input pairs. Full relation preservation iff all these canonical pair fibers preserved, by idempotence and each input pair's own fiber. This gives polynomial explicit exact binary-tag assignment with arbitrary unary tag lists. Test for each actual label whether it admits a nonprojection globally preserving binary operation (A2/O2) by unary restriction and exact feasibility. Collect any found witnesses as a local Taylor-cover bank. This certifies a subset of A_0, but can be strictly smaller.

For instance the even parity triple relation z=x XOR y has nonprojection ternary XOR at all labels. Any preserving coordinatewise idempotent binary ops on this relation have to agree on the three labels by fixing one input port zero across both tuples, and then preserve addition modulo two. A binary additive Boolean function is ax+by; idempotence requires a+b=1 in GF(2), so it is a projection. Thus the binary test finds no active label whereas the P7 test finds all three.

## 7. Connected strict control, finite replay, and actual native interpretation

For the Boolean exact-one triple R={(1,0,0),(0,1,0),(0,0,1)}, no P4 mixed tag tuple preserves R. Indeed apply any operation to three tuples with one selected coordinate i repeated twice and a different selected coordinate j once; exact-one output requires high-layer bit h_i plus low-layer bit l_j equal one for every i!=j. With three coordinates this forces all h_i=h and all l_i=1−h. On the three distinct basis tuples the output has all bits equal to l, impossible exact-one. Symmetry of R in its three coordinates implies each coordinate is projection-only: if one admitted a nonprojection globally preserving operation, permuting its coordinates would give a nonprojection witness at each and Section 1 would give a forbidden P4 tuple. This is also directly testable by P7 enumeration.

For a strict CONNECTED semantic example use two exact factors, the exact-one relation on a,b,c and the implication a⇒x on shared a and new x. Any preserving operation of the bank must restrict to projections on a,b,c by the preceding local obstruction. Yet the operation (pi_0,pi_0,pi_0,O) on a,b,c,x preserves both: exact-one uses the first input tuple; on implication, if the output a is one the first input's x was one, so OR on x still gives one. Hence exact P_0 is {a,b,c}, with x active. The acquired strong backdoor pins precisely those three original labels and leaves a symmetric tag at x. This control is neither all-active nor all-projection.

It has a true positive source realization: exact-one (a,b,c), complement (x,x',F0), and implication row (a,x',s) with private slack s, plus the three distinct shared forced-zero motif rows (P,F0,G0),(P,F0,H0),(P,G0,H0). The force motif makes F0=G0=H0=0, P=1. The complement and implication rows are equivalent, with private s, to a+x'<=1, i.e. a⇒x; all allowed values extend. There are exactly six proper logical rows; connected 21-fold occurrence-cloud compiler (full construction in earlier signed-AND comparator proof) yields N=126 actual proper square cubic rows/materials. A true shared target is a=0,b=1,c=0,x=0, with exact witness. The two semantic factors have their verified complete local backfill semantics; we do not claim that projection-only sets measured on unrelated raw row scopes coincide automatically. No high-girth continuation is required.

The elementary finite truth replay uses the actual six mixed-bit encodings of ternary idempotent Boolean operations. Codes for the four symmetric and three projection tags in order are [0,63,52,11,56,38,21] (bit index j−1 for nonconstant Boolean input binary number j, j=1,...,6). All \Phi, Rot, W_l, d and U_l values are evaluated by direct superposition of Boolean truth functions. It checks all 7^3+7^4=2744 input tag lists for closure and conservativity of U_l, all 14 idempotent tests, all 42 ordered distinct tag pairs at all 3+4 exception positions (294 tests), and all 42 linked-arity identities. All pass. The symbolic proof is given above; fixed computation is not a substitute for identities. Additional small semantic controls independently enumerate the actual P7 preserving tuples for exact-one and the combined exact-one/implication bank, as well as the binary parity obstruction. No new raw inventory is run.

# Scope

This is an exact uniform algorithm for detecting each projection-only actual Boolean coordinate relative to a given full explicit factor bank and ALL its globally shared idempotent coordinatewise polymorphisms, and for constructing a simultaneous operation realizing the minimal projected-label set. It removes the need to guess this canonical backdoor. It is not a proof that its size/rank is small in arbitrary native inputs. The mixed solver and target backfill still require complete verified semantic tables, and universal NP/QP/BPP claims remain open.
