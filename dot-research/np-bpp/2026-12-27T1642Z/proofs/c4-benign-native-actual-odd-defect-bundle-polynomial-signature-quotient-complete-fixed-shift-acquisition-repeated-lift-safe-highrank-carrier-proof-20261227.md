# Native exact-one: blind defect-bundle polynomial quotient and complete fixed-shift transport/sink acquisition on the quotient

2026-12-27. C4 mathematical proof, following the complete bank-free fixed-global-kernel-shift acquisition. Independent C7 audit of the earlier fixed-shift theorem passed. This note provides a strictly different, reduction-image-relevant compression: identical physical defect functions can have very large multiplicity, so single-row certificates can vanish on a repeated lift even though simultaneous class-level correction remains possible. We identify those classes directly on the actual affine odd chart, with no source labels. We do not infer any generic useful network, small residual rank, or target existence.

## 1. Canonical physical defect-polynomial quotient

Let A be the true incidence matrix of a proper cubic ternary inventory on N materials and N rows. Let Y=a+K' be a verified nonempty affine odd chart, a+K' contained in {y:Ay=1 mod 2}, and let h range in the actual homogeneous tangent K'. Every physical row contains one or three selected materials. Its defect delta_r(y) is one exactly at count three. Write coordinates t in F2^d for an actual computed chart basis; each material has affine expression y_v(t)=a_v+f_v(t).

For a physical row r=(u,v,w), the homogeneous and affine row identities imply

y_u+y_v+y_w=1 in F2,

so its defect function is exactly

delta_r(t)=y_u(t)y_v(t)=y_v(t)y_w(t)=y_w(t)y_u(t).                  (1)

All products are Boolean functions on F2^d. Expand either product and reduce t_i^2=t_i. The result is its squarefree polynomial of degree at most two, with 1+d+binom(d,2) binary coefficients (zeros allowed). Distinct squarefree multilinear coefficient vectors define distinct functions on F2^d: evaluate first at zero, then singleton points, then each two-coordinate point to recover these coefficients. Thus polynomial equality is an exact, not a sampled, equality test for physical defect functions. It takes polynomial time to compute and group all physical rows by this vector.

A defect bundle B is a class of actual physical row IDs with identical delta function; let w_B=|B|. Select a representative actual row r_B deterministically, by smallest ID for instance. On every word, all rows in B simultaneously have the same defect bit delta_B, and the number of physical defects is

Q(y)=sum_B w_B delta_B(y).

This identity counts each actual row exactly once. It is not an approximation or an assumption on a graph quotient. Actual materials and all original physical rows remain available for final verification.

If delta_B is identically zero, its rows are always exact on Y and never need to move; if identically one, they are always defective on Y, so no exact word exists in this particular chart. Only if Y is known to contain every possible exact target under consideration does that latter conclusion refute the corresponding whole target branch. Otherwise it refutes the chosen chart only. Both constant types are exactly recognized by the coefficients. A constant-one bundle has all its constituent material bits constantly one. A constant-zero bundle automatically preserves its defect status under every h in K'. We may omit these constant bundles from the transport network, recording their actual meaning.

### 1.1 Representative determines every material in a nonzero bundle

Suppose delta_B is not identically zero. This includes the constant-one case. The locus P_B={t:delta_B(t)=1} is nonempty. Because r_B is an odd row, this condition is exactly that all three physical material bits of r_B are one. Thus P_B is an affine slice of the chart, with tangent annihilator the span W_B of the homogeneous forms of its representative row. The row sum implies dim W_B≤2.

Take any physical material v occurring in any row of B. Its row is defective on every word of P_B; therefore y_v=1 throughout P_B. A linear form constant on P_B's affine translate has homogeneous part annihilating its tangent, and the annihilator of the intersection of the representative pin kernels is precisely W_B. Hence

f_v belongs to W_B                                                     (2)

for every label in every actual row of B. If delta_B is constant one, P_B is the whole chart and W_B=0, as it must be. All label affine values over a bundle can therefore be reconstructed from those of its representative row (using their actual affine offsets). In particular any feasible prescribed bit pattern of the representative row induces a uniquely determined actual bit pattern on every row of B. A bundle may include many row types, but does not create more than two pin-form dimensions.

The argument is special to exact equality of the actual defect functions. Approximate equality, equal marginals, or equality on selected sample words would not imply (2). We do not use any of these weaker conditions.

## 2. Complete fixed-shift acquisition on bundles

A universal transfer from distinct bundles R,S (nonconstant) means the following: for every current word of Y with delta_R=1 and delta_S=0, change precisely those two bundle defects, removing the occupation of R and adding one at S, preserving all other physical row defects. We allow one fixed h in K' for each possible onehot pattern of representative r_S. An annihilation certificate on p distinct bundles means that, whenever all p bundle defects are one, a fixed h in K' removes their occupations and preserves all other bundle defects. We use p=1,2,3; the same finite-rank proof works for general p.

The previous complete bank-free fixed-shift algorithm applies directly to the representative rows:

- All chart directions still satisfy actual row parity.
- Since every row in a bundle has the same delta function on Y, any shift toggling the representative's defect toggles every physical row in that bundle, and preserving the representative's defect preserves all those rows.
- Conditional bits of a representative give true actual affine pins. Rank of the pins for b distinct designated bundles is at most 2b. Equivalently, one may regard all physical labels in those designated bundles as prescribed, since (2) shows their full forms lie in the same span, and their bit values follow uniquely from the representatives.

For clarity, here is the complete actual linear procedure. Fix the desired representative row patterns (source all-one, destination onehot; or each annihilated representative all-one). Check nonempty affine slice P by Gaussian elimination; omit or flag vacuous patterns, never execute them. Let W be the combined span of the prescribed actual material forms, rank rho≤2b. Compute all forced-zero labels of the chart in P by membership in W and their values on one particular word. Enumerate each of the 2^rho evaluation vectors of h on a basis of W. These determine every forced-zero label's bit, and all designated bundle bits by (2).

For an unaffected representative or, equivalently, for every unaffected physical row, use the even restriction of h to it. If nonzero, it flips two materials and changes that row's defect precisely when the unflipped third is currently one. Thus universal preservation is possible precisely when the unflipped third is forced zero in P. No forced-zero labels implies the restriction must be 000, and we add those homogeneous linear zero pins. Exactly one implies its h-bit must be zero; exactly two implies their h-bits cannot both be one. These latter checks are completely determined by the enumerated vector because the forced-zero forms are in W. Three is impossible for a nonempty odd slice. On each changed representative check that h flips a genuine pair and omits a prescribed-one label; for a onehot destination that pair is exactly its two zeros. If every check passes, exact Gaussian solve for h in K' with the enumerated evaluations and new zero pins. This is a true direction if feasible, and one may verify all original physical rows directly by the same identity.

Soundness and completeness are exact for a fixed shift per condition. In particular if a third label is not forced zero in P, some P-word has it one, so any proposed universal preservation flip omitting that label fails. Every true fixed shift must pass the enumerated vector corresponding to its own evaluations and satisfy the Gaussian system. Unknown h bits never appear in the nonlinear two-forced-zero exclusion.

Thus we mechanically acquire all fixed-shift arcs on bundles (three onehot patterns per destination, at most 16 evaluations each) and all annihilation certificates for any distinct sets of at most three bundles (at most 64 evaluations each). Include singleton and pair sinks, not only triples: physical weights may make them valid. Annihilations on a bundle set are not implemented by independently toggling several representative shifts; the algorithm explicitly obtains a single global direction with exactly the intended defect changes. Polynomial total complexity and explicit output size follow from at most N bundles and O(N^3) tested conditions, O(N^3) dense binary algebra per condition, constant evaluation count, plus the O(Nd^2) coefficient storage and polynomial grouping. A compressed or faster implementation is optional. Every returned move has a direct actual row certificate; no hidden deck map or direction bank is needed.

## 3. Weighted, physical token accounting and exact execution

On an odd physical word, 3W=N+2Q, where W is selected material weight and Q is the actual number of defective rows. A bundle occupation is binary even though the physical token count associated with it is w_B. A transfer arc R→S changes Q by w_S−w_R. For any nonvacuous certified arc this difference is automatically divisible by three, since both physical words satisfy the identity and gcd(2,3)=1. It preserves Q and W exactly if the weights are equal; if w_S≤w_R the move is nonincreasing in physical Q. An annihilation of a set J changes Q by −sum_{B in J} w_B; the sum is positive and divisible by three for every nonvacuous true certificate. Thus singleton sinks require weight divisible by three, pair sinks require their combined weight divisible by three, and triple sinks need not have equal constituent weights. No arbitrary weight condition is treated as sufficient for the existence of a certificate. These divisibility facts follow from the original rows and genuine shifts, and can also be checked as a basic audit.

The directed capacity-one occupancy path lemma operates at the level of bundle occupations exactly as at the physical one-row level. For a simple directed path with occupied start and empty finish, execute each edge once, at initially occupied internal vertices outgoing before incoming and at initially empty ones incoming before outgoing. These are acyclic path-edge precedence constraints, so one obtains the final occupancy transfer and restores every internal occupancy. For any actual current word each selected arc's destination is genuinely onehot in its representative, activating one of the certified nonempty pattern shifts, and every other bundle is preserved. Intermediate physical Q may increase if weights differ; this is permitted for odd words, not a legal packing walk. Net endpoint weight change is exact. In equal-weight strongly connected regions each move preserves physical Q. More generally, if a strongly connected region has a certified sink set of size p and at least p occupations, one can fill its p positions by path transfers (internal occupations restored) and then annihilate exactly those p bundles. A repeat sequence empties the region whenever its initial occupation count is divisible by p, or more generally has a verified decomposition into available sink cardinalities and the region remains available. For a specified mixed terminal plan, counts are *bundle occupations*, not physical row weight. The earlier modulo-three terminal-load allocation applies to certified size-three sink sets with actual reachable token choices; with unequal weights it still guarantees eventual exactness if it empties all bundles, but not monotonic intermediate physical weight. We make no generic assertion that such a plan exists.

If every nonconstant bundle becomes empty and no constant-one bundle exists, all actual physical rows have count one. Verify them and W=N/3 directly. Vacuous arcs/sinks cannot be used, and failures to obtain adequate arcs or sinks are UNKNOWN about the general problem.

## 4. Strict relevance to repetition and randomized lift images

Consider a verified typed L-sheet lift of an actual base inventory, with a chart Y consisting of its repeated base odd words (possibly after verified extra necessary pins). Each lifted row over a base row has exactly the same actual defect function as that base row in the repeated chart. Consequently every base row fiber is contained in a defect bundle, and two distinct base rows' fibers are grouped together precisely when their defect functions agree on the base chart. No assumption that each bundle is a single fiber is made. The raw canonical polynomial procedure discovers the groups without type labels. Their weights are L times the number of distinct base rows in the corresponding class, so may differ.

In particular, if a fixed nonempty base certificate changes the defect of a row while preserving others, every base row with identical defect function must be included in the changed set. Otherwise a single input y in the nonempty precondition would give equal old defects and equal new defects for that pair, but the supposed move changed exactly one. Thus every valid changed set is a union of entire defect bundles. A base fixed-shift transfer between two rows with exactly those two defects changed can be mapped to two distinguishable bundles (both singleton base-row classes, since their initial defects differ); valid base sink sets of up to three rows map to at most three bundles, potentially singleton or pair sinks. Repeating the base shift gives a genuine chart direction on the lift and has the exact corresponding action on the bundle occupations. Conversely the raw quotient acquisition finds a suitable direction whenever such a repeated shift works universally under the stipulated representative condition. If the chart contains additional nonrepeated modes, these assertions about the grouping cannot simply be inferred from a deck map: use the actual computed defect polynomials instead. A rank-safe lift or a verified target-complete reduction to a repeated chart is an explicit hypothesis for the transfer of base certificates.

For L>3, ordinary single-physical-row transfer and triple-annihilation certificates in a fully repeated chart cannot change a row fiber independently. This would break equality of actual defects in the same fiber; a nonempty single-row-changed condition is impossible (more generally every changed set must be a union of full bundle classes). The bundle quotient avoids this genuine mechanism failure while retaining full physical verification.

No claim is made that an arbitrary independently randomized lift is rank-safe or that its repeated subchart necessarily contains all exact targets; those are separate verified reduction hypotheses. The below high-rank connected analytic carrier, even with a full repeated chart lift, is an easy existence family, not a generic hard-source solution.

## 5. Exact symbolic N18 chart and connected high-rank carrier with safe raw pin

Start with the earlier N18 actual physical carrier. Labels a,b,c,d,z,p1,p2,p3,p4,A1,A2,A3,A4,B1,B2,B3,B4,T. Rows (the i index in the loop is cyclic modulo four):

r=(a,b,z), s=(c,d,z);

(a,c,p1), (a,d,p2), (b,c,p3), (b,d,p4);

(p_i,A_i,B_i), (p_i,A_{i+1},B_i) for all i=1,2,3,4;

R2=(A1,A2,z), R3=(A3,A4,T), (T,B1,B2), (T,B3,B4).

These are 18 distinct proper rows, each label occurs three times, physical incidence connected. Work first with the complete affine odd chart, not the pinned chart. Comparing each pair of loop rows gives all A_i=A. Hence R2 and R3 imply z=T=1. Rows r,s imply b=a and d=c. The four cross rows give all p_i=P=1+a+c, and loop rows imply all B_i=B=a+c+A. All other rows hold automatically. Conversely each a,c,A in F2 gives an actual odd word by these equations. Thus rank exactly three. Its full-chart fixed-row algorithm has a real limitation: independent root comparison finds 208 inconsistent, 452 vacuous, 256 nonempty no-shift, 2 pass among all 918 ordered-pair destination patterns. All 816 triple conditions are feasible (allones is in the full chart) and none admits a fixed universal annihilating shift. This is recorded as a contrasting scope control, not an error in the pinned-slice theorem.

The row (T,B1,B2) has actual T constantly one. Hence every exact target has B1=B2=0. It is therefore legitimate to add the physical pin B=0, and here it can be justified entirely from the computed actual odd affine chart and the original exact-one row, without a supplied target. Under this pin A=a+c. In particular the chart consists of four words, exactly as the former independent exhaustive physical-word control.

We now connect m≥2 disjoint copies of this 18-row carrier, index copies j cyclically. In the row formerly (T_j,B1_j,B2_j), replace only the B1_j occurrence by B1_{j+1}. All other rows unchanged. Each actual B1 label still occurs three times, and every row proper and distinct, since its T label remains attached to its own copy; every other incidence retained. Each copy's remaining incidence graph is connected after deleting the single B1_j-to-(T_j,B1_j,B2_j) incidence: the loop rows connect B1_j to p1_j,A1_j,A2_j; the cross rows attach p1_j to a_j,c_j; r and s tie a,b,c,d through z; A1..A4 are connected by the loop paths; R3 ties T to A3,A4; other B/P labels are attached through those loops, and the modified row itself remains connected by T_j and B2_j. Thus the replaced edges join these internally connected copies around a cycle. This is a connected actual proper cubic inventory with N=18m.

The same within-copy affine equations hold without using the replaced row. That row now imposes exactly B_{j+1}=B_j. The last row (T_j,B3_j,B4_j) holds automatically. Hence the complete affine odd chart has free independent a_j,c_j, j=1..m, and one common B; A_j=B+a_j+c_j. Its rank is exactly 2m+1, not a lower bound. Every other label's expression follows as above. All equations have been derived from actual rows, with a converse direct substitution.

### 5.1 Blind mechanical necessary pin

Compute actual affine material readouts, compare them as affine functions on the complete Gaussian chart, and group equal functions. The unique largest *nonconstant* class is the common B: it contains all four B_i of every copy, multiplicity 4m. All other nonconstant classes are local to one copy (a=b size two; c=d size two; p_i share one local affine readout of size four; A_i share another local affine readout of size four). Because the variables a_j,c_j,B are independent, these distinct forms do not alias across copies, and within a copy none aliases the common B. The z and T labels are constant-one and excluded from this comparison. For m≥2 the common B class is strictly largest.

Select this class from the raw signatures (no declared label names needed). Check whether an actual physical row containing its material also has a material which is constantly one in the computed affine chart. Such rows exist, including (T_j,B3_j,B4_j). For any true exact target all other material bits in that row must be zero; hence pin the corresponding chosen material bit B=0, which pins the whole actual equal class. This pin retains every exact target. This mechanical rule intentionally makes just this one necessary class pin; full unit propagation would also solve this easy family. We are not claiming a runtime separation from simpler propagation. In the resulting chart all common B_i vanish, A_j=a_j+c_j, and all 2m local bits are independently free. The rank remains 2m.

### 5.2 Actual defect bundles and universal annihilation

On this pinned chart the defect functions in each copy are exactly:

- r_j: a_j (weight one);
- s_j: c_j (weight one);
- R2_j and R3_j: a_j+c_j (one bundle of weight two);
- the four distinct cross rows: a_j c_j (one bundle of weight four);
- every loop and last row, including the replaced row: identically zero.

For example the cross product for (a,c,p) is ac by row parity; loop rows contain B_i=0, so always have exactly one selected; R2/R3 have z=T=1 and both A_i=A, hence defect A. The modified row still has T=1 and two B bits zero. All identities are actual physical row identities. The four nonzero polynomials in each copy are distinct and do not equal a nonzero polynomial of another copy because the local coordinate pairs are independent. Thus the blind polynomial grouping yields exactly those bundles (plus the common zero class).

The four possible module coordinate patterns have these exact occupied bundles:

* (a_j,c_j)=(0,0): none;
* (1,0): r_j and the two-row R bundle, total physical weight 3;
* (0,1): s_j and the R bundle, total physical weight 3;
* (1,1): r_j,s_j and the four-row cross bundle, total physical weight 6.

Each listed nonempty occupation set is a universal annihilation certificate on two or three distinct bundles. Indeed the condition that all its specified bundle defects are one uniquely fixes that module's two bits to the indicated pattern. The direction which changes exactly those local bit(s) to zero while fixing B and every other copy's bits is a genuine homogeneous chart direction. For all words of the condition it changes precisely those occupied bundles to zero, leaves the other two or one module bundle(s) zero, and leaves every other copy's material bits and defect bundles unchanged, including the actual inter-copy switched row. The complete bank-free acquisition of §2 therefore finds a fixed shift on that condition, without knowing any of these analytic witness directions.

Take any actual odd word in the pinned chart, obtained by Gaussian elimination with any particular solution. If it has a nonzero module, at least one of these certified sink sets is occupied. Greedily apply any nonvacuous certified sink whose whole bundle set is occupied. The exact number of occupied bundles strictly decreases, no other defect changes; if not yet exact, the same reasoning finds at least one occupied certified sink. Thus at most 4m such moves suffice, or at most m if selecting the specific full-module sink certificates above. One may deterministically scan the acquired full list, without identifying modules. The result is a fully verified exact physical word with W=N/3=6m from an actual chart of rank 2m. The proof is analytic, not a new tuned numerical stock; it uses the previously independently validated N18 inventory and actual explicit row modification.

Note why allowing sink sets of size two matters. The old one-row triple sink removes r,R2,R3, which precisely form two defect bundles of weights one and two. Treating every bundle as weight one and forcing every sink to have cardinality three would miss this move. The grouped method accounts for all physical rows, and the total physical defect decrement is really three as required.

### 5.3 Conditional high-girth typed lift variant

For any actual verified L-sheet lift of these connected carriers whose full raw odd affine chart is exactly the repetition of the base chart, the common-B largest nonconstant signature class is multiplied to size 4mL, while all other nonconstant class sizes are at most 4L. Constants and actual incidence with constant-one T still certify the same raw necessary B=0 pin. Its pinned rank is 2m; the bundle weights are 1,1,2,4 times L; all fixed module annihilation certificates repeat on the lift. Thus the identical raw Gaussian signature/pin, polynomial defect grouping, complete sink acquisition and greedy scan return an exact word without source labels under that *verified chart* condition. If an accepted rank-light randomized lift theorem supplies a target-complete repeated subchart by safe raw acquisition, the same argument applies within that verified chart. A low-girth analytic base alone does not prove a high-girth raw construction or the full repeat hypothesis; these are explicitly separate requirements. No claims are made about arbitrary independent random lifts, no new lift search was run, nor is any full target-preserving reduction theorem established here.

## 6. Summary

Canonical equality of actual quadratic defect functions gives a blind exact quotient that can preserve shifts with huge physical support. Its nonempty defect-one slice has rank at most two per bundle; therefore the previous constant-pin-span acquisition is complete for fixed universal shifts on a constant number of weighted bundles, irrespective of their physical sizes. Smaller-cardinality weighted sinks are genuine and essential. The analytic connected family retains arbitrarily large affine rank after a mechanically justified pin yet admits complete actual correction by bundle sinks, and the fully repeated verified lift version inherits the mechanism. This is a conditional structural solver, not a universal statement that the raw chart contains such bundles, that its certificate graph connects to a sink, or that NP is included in randomized quasipolynomial or polynomial time.