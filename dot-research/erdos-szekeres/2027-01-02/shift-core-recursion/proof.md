# Shift recursion of the geometric core union and full superadditivity for separated outer stocks

## Scope

Work with strict pair-consistent three-order stocks. For a stock X let K(X) be the raw cyclic overlap count, U(X) the union of all interior cores from the multicore theorem, and T(X)=X\U(X) its separated complement. For no-coherent stocks K=J. Our conjectural full no-coherent core-loss law is K(X)−K(T(X))≥|U(X)|. The following results are proved parts of a recursion for that law, not its general closure.

Use the shifted cut operation from Schabanel's triangle-basis decomposition as identified in the C4 packet `no_coherent_triangle_basis_shifted_cut_final/proof.md`: S=Shift(A,B;h), where A precedes B in a, follows B in c, and the entire d interval of B is inserted in one gap of A. Thus every A root is F0-below every B root. Let L,H be the low and high parts of A at the chosen gap, with p=g1(L),q=g2(H). A separating gap is p,q≤1. The main theorem here is stronger: **whenever the outer stock A is separated (U(A)=empty), every insertion gap and every second stock B satisfy K(S)≥K(A)+K(B)**. This does not require B to be separated or no-coherent. The exact characterization of core union and the implications for the inductive core-loss proof are stated below.

The notation, exact clipped A contribution C_m(A), and gap-interface Q_{u,v}(A,h) are those of the established C4 packet `shifted_cut_exact_clipped_pressure_reduction_final/proof.md`. Recall m=g0(B), the exact A contribution C_m(A)=Σ_compatible old opposite pairs (rank0_A−m)_+, and the universal lower bound K(S)≥K(B)+C_m(A)+Σ_{f∈E0(B)} Q_{u_f,v_f}, where u_f,v_f are the positive B-local role1/2 supplier heights at f. This is a lemma about genuine rectangle rank banks and raw overlapping triples; we use only its proved formulas.

## 1. Intrinsic rank predicate for the core union

For any stock X and root x, one has exactly
  x∈U(X) iff there exists t with
    rank_1(X;c≥c_x,d≤t)≥2 and rank_2(X;d≥t,a≤a_x)≥2.
The two ranks are rectangle cumulative counts of the corresponding critical arcs. If each is at least two, choose two distinct eligible arcs of each bank and take the larger sorted index (role1 sorted by increasing output d, role2 by decreasing input d). These yield an interior compatible pair, and their earlier eligible mates ensure the core thresholds are C_i≥c_x, A_j≤a_x. Thus x lies in that core. Conversely membership of any such core supplies the two eligible arcs of each bank, and any t between its D_i,E_j thresholds gives the displayed ranks. Equality of stage thresholds is permitted; the rank cut is not required to be a root-free gap.

This immediately implies hereditary inclusion U(Y)⊆U(X)∩Y for any substock Y⊂X. It also gives the earlier F0-upset property, since increasing a and decreasing c only enlarge the two rank rectangles. These are properties of the true geometric union, not a claim that individual core ranks or arc endpoints are unchanged by deletion.

For x∈A in a shifted sum S, both restrictions c≥c_x and a≤a_x exclude the whole B block. The d-order insertion only changes the names of gaps, so the rank predicate gives the exact identity U(S)∩A=U(A).

## 2. Exact dichotomy of the inserted block's core membership

Let x∈B. Its role1 restriction c≥c_x and role2 restriction a≤a_x each contains all of A and a nonempty appropriate part of B. Let the latter ranks be u,v≥1 and cumulative functions G_B,H_B. The exact gap supplier formulas are:
- below B: (G_L(t), max(H_A(t), v+H_L(t)));
- in B: (max(p,G_B(t)), max(q,H_B(t)));
- above B: (max(G_A(t), u+G_H(t)), H_H(t)).

If p,q≤1, no cut below B or above B can simultaneously give ranks at least two: respectively the first or second coordinate is at most one. Inside B, the max with p or q cannot change whether a rank reaches two. By the intrinsic predicate, x∈U(S) iff x∈U(B). Also the gap separates A, so U(A)=empty. Thus
  U(S)=U(B),   T(S)=Shift(A,T(B);h).
The existing core-relative separated gap remains the same A-gap when restricting B.

If p≥2, choose the first low d threshold where G_L reaches two. Its H_L suffix contains the threshold root itself, so v+H_L≥2. Thus every x∈B meets the intrinsic predicate. Dually if q≥2, choose the last high threshold where H_H reaches two; G_H includes that root, so u+G_H≥2. In either case every B root is in U(S), and
  U(S)=U(A)∪B,   T(S)=T(A).
In particular if U(A) is nonempty then every gap is nonseparating: if some gap had p,q≤1, no raw interior pair could exist in A. This is a complete structural dichotomy.

## 3. Exact factor F_m at a separating gap

Now suppose p,q≤1. Put l2=g2(L), h1=g1(H), Q=l2+h1. Empty-block heights here are zero. Below the B interval the supplying width is at most one, and above it the supplying height is at most one. In the exact supplier formulas, the outside-[u]×[v] area from below B is precisely the first-column extension of length l2 along the second axis. Indeed the earliest low cut (if there is a low root) has G_L≥1, H_L=l2, and H_A≤l2+1 because H has ordinary2 height≤1. Since v≥1, H_A−v≤l2, and v+H_L reaches v+l2 at that earliest cut. All lower rectangles have width≤1. If L empty, this extension is absent. Dually the above-B area is precisely the first-row extension of length h1 along the first axis. The middle contribution has no outside cells since p≤1≤u and q≤1≤v. These two extensions are disjoint. Therefore **Q_{u,v}=Q for every u,v≥1**.

The actual pair body inside [u]×[v] is exactly the original B local pair body. Within the inserted d interval its supplier functions are only enlarged by max with 0 or 1; any new cells from this enlargement lie on its two axes. Those axes are already full in the original B local body: every compatible adjacent pair with f extends a raw triple by the proved extension lemma (or equivalently every supplying arc has a partner). The below/above rectangles similarly add only axis cells inside the tile. Thus the C4 lower bound becomes exact at each B f arc:
  K(S)=K(B)+F_m(A),   F_m(A)=C_m(A)+mQ.

We next prove Q≥P12(A). As A is separated, P12(A)=g1(A)+g2(A)−1. Each outer chain can add at most one root from the opposite local block, so g1(A)≤h1+1,g2(A)≤l2+1. These two +1 gains cannot occur simultaneously.

If both L,H nonempty and both gains occurred, take an H maximum ordinary1 chain with first x and an L maximum ordinary2 chain with last y. The gains yield l∈L with l→x ordinary1 for a suitable chosen H chain, and w∈H with y→w ordinary2 for a suitable chosen L chain. Since d_y<d_x, pair consistency gives either a_y>a_x or c_y>c_x. In the first case a_w>a_y>a_x; H has no ordinary2 pair, so d_w<d_x. Maximality of the H ordinary1 chain forces c_w>c_x (otherwise prepend w). The comparison y→w ordinary2 forces c_y>c_w. Also l→x gives c_l<c_x, so c_y>c_w>c_x>c_l. Since L has no ordinary1 pair we obtain d_l>d_y. Maximality of the L ordinary2 chain forces a_l<a_y; then a_l<a_w,c_l<c_w,d_l<d_w is unanimous, contradiction. In the other case c_l<c_x<c_y forces d_l>d_y and maximality gives a_l<a_y<a_w. Pair consistency of l,w then gives c_l>c_w, hence c_w<c_x. Maximality of the H chain requires d_w>d_x (otherwise prepend w), so H no ordinary2 gives a_w<a_x. But then l,x have a_l<a_x,c_l<c_x,d_l<d_x, unanimous. If one block is empty the desired inequality is immediate from the corresponding height-one other bank. Thus at least one gain is absent and P12(A)≤l2+h1=Q.

The exact positive integer clipped formula now gives
  F_{m+1}−F_m = Q−#{compatible A opposite pairs with rank0_A≥m+1} ≥ Q−P12(A) ≥0
for all m≥0. In particular F0=C0=K(A) and K(S)≥K(A)+K(B).
If m'=g0(T(B)), the same gap remains separating and exact formulas give
  K(S)−K(T(S)) = [K(B)−K(T(B))] + [F_m(A)−F_{m'}(A)].
Since m≥m' and F is nondecreasing, the full putative core-loss theorem for B transfers through every separating gap without any additional loss. This is an unconditional proved recursive branch.

## 4. Superadditivity at every gap of any separated outer stock A

Now keep A separated but allow a nonseparating insertion gap. At most one of p,q exceeds one (two such ranks at the gap would give an interior cell of A). By symmetry suppose p≥2. Some strict d separator of A puts its original low block L0 with no ordinary1 and high block H0 with no ordinary2. Our insertion gap must be after that separator, since the insertion-low block L has ordinary1 height≥2. Thus L includes at least one root of H0, and insertion-high H is contained in H0 and has ordinary2 height≤1.

In fact g2(A)=g2(L). Otherwise a global longest ordinary2 chain uses exactly one H root w as its last point, with maximum L prefix ending at y. That predecessor y must be in L0, since H0 has no ordinary2 pair. Pick any z∈L∩H0. Both z,w lie in H0, d_z<d_w, hence a_z>a_w (otherwise ordinary2). Since y→w, a_z>a_w>a_y and d_z>d_y. So y→z ordinary2 can replace the last w within L, preserving the full global chain length and contradicting g2(A)>g2(L).

For arbitrary u,v≥1, Q_{u,v} includes the entire pair body of L translated upward by v: at each low cut its rectangle [G_L]×[H_L] is present above the B tile because the joined H rank is at least v+H_L. It also includes the disjoint rightward first-row extension of length g1(H), because H has rank2 height≤1 and at its final cut the joined G rank is at least u+g1(H). If H empty this last extension is absent. Thus
  Q_{u,v} ≥ P12(L)+g1(H)
           = g1(L)+g2(L)−1+g1(H)
           ≥ g1(A)+g2(A)−1 = P12(A).
The equality for L uses heredity of the separated class (its inherited original separator), the next inequality uses g1(A)≤g1(L)+g1(H) and the just-proved g2 equality. The case q≥2 follows by the corresponding reversal and exchange of the two supplying roles. Therefore Q_{u,v}≥P12(A) for every gap of separated A, and every u,v. For any m, the clipped loss K(A)−C_m(A) is at most m times the number P12(A) of compatible pairs. Using the established C4 lower bound yields K(S)≥K(A)+K(B) as claimed.

In the nonseparating-gap core dichotomy here U(S)=B and T(S)=A, so if an induction proves K(B)≥|B|, it gives K(S)−K(T(S))≥|B|=|U(S)|. Thus all shifted decompositions whose outer stock is separated are closed for core-loss induction.

## 5. Exact remaining strengthened clipped criterion

If A is not separated, U(A) is nonempty and every insertion gap is nonseparating. We have T(S)=T(A) and |U(S)|=|U(A)|+|B|. A sufficient condition to transfer core-loss for no-coherent children is the following **unproved** one-stock inequality for every nonseparated A and every permitted gap, m,u,v≥1:
  C_m(A)+m Q_{u,v}(A,h) ≥ K(T(A))+|U(A)|.
Indeed combine the C4 lower bound and K(B)≥|B| (from a smaller-stock core-loss proof and the known separated T(B)). Apply the exact Schabanel shifted decomposition of all no-coherent stocks recursively. Conversely, the condition is necessary if the global core-loss law holds throughout the no-coherent class: use the explicit C4 full-tile marker B with m ordinary0 arcs, each local pair tile of sizes u,v and K(B)=|B|=muv. For that marker the C4 lower formula is equality. Shift preserves no-coherent, and its entire B block belongs to U(S), so the core-loss law reduces to exactly the displayed condition.

This is stronger than the older one-sided shifted target C_m(A)+mQ≥|A|, because K(T(A))≥|T(A)|. We have neither asserted nor used it. The new exact dichotomy and every-separated-outer-block theorem identify the remaining substantive problem as the strengthened clipped pressure inequality for nonseparated A, not just arbitrary recomputation of K.

## 6. Replay

The initial check.js checks the intrinsic rank predicate and exact core dichotomy on 550 pairs of arbitrary pure strict-order stocks and 3,014 shifted gaps (897 separating, 2,117 nonseparating), with 33,197 root predicate checks. At the separating gaps it verifies exact F_m identities, 6,066 monotonicity levels, exact superadditivity (613 strict), and exact core-loss difference after deleting the B core union, all in literal mixed-difference ranks and raw triple count. Minimum step/difference is zero. The all-gap separated-outer Q bound is separately supported by the Q-formula controls; the analytic proof in section 4 does not depend on empirical tests.
