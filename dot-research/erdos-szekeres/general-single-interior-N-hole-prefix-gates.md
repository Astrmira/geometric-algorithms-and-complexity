# One interior vacancy of the smaller N stock: actual low prefix gates

This is a partial arbitrary-b theorem in the actual signed sector a=2, d<=1, K>=b+2. It uses actual ordinary outgoing ideals of N, not the abstract hybrid missing types in the original full rectangle. It supplies most matched-height prefixes when N misses exactly one internal ordinary type; it does not by itself prove the full sharp bound.

Write c(p) for the original incoming ordinary cap cardinality, h(p) for the original outgoing pure-positive B-cap edge length, S={c<=b+1}, R={c=b+1}, and N=S minus R. Put B=b-1. Suppose N has exactly binom(b+1,2)-1 labels, and among its distinct ordinary outgoing ideals in [2] x [B] the unique missing type is (j,k), with 2<=k<=j<=B-1. This assumption in particular retains every one-column label L_d=(d,0), every Q_d=(d,1) for d>=1, and each full-height source A_l=(B,l), 0<=l<=B. The letters N and B refer to the actual finite restriction and parameter respectively; positive pair edges will also be called B edges as usual.

Throughout, exact two-coordinate ordinary rank separation means that an actual prescribed-first-edge pair rank lies in the outgoing ideal difference, and an actual prescribed-last-edge pair rank in the incoming ideal difference. Both follow by concatenating the corresponding cup or cap chains. Rank-coordinate monotone cap turns are valid only in the latter/ former direction: for successive edges, an earlier outgoing cup rank <= a later outgoing cup rank forces cap; incoming last-edge cup rank nonincreasing likewise forces cap.

## 1. Complete genuine N ladder and ranks

The actual order of nested N types is reverse inclusion. The pair Q_d->L_d has sole outgoing difference cell (2,1); hence any true next turn must be cup, because its prescribed cap rank is one. In particular Q_d,L_d,L_{d-1} is a true cup and L_d->L_{d-1} is a B edge by the negative-only cup restriction. The full chain

    L_B,L_(B-1),...,L_0

is a true B cap, since each L_d has only one-column outgoing cup rank in N. Moreover each L_d->L_(d-1) supports incoming ordinary cup rank two inside N. The full source chain A_B,...,A_0 is an ordinary cap: every edge between them has outgoing cup rank two, so no two successive such edges can turn cup.

For every d other than j, a genuine ordinary cap of B edges from a source A_l to L_d exists. Use the canonical nested path

    (B,d),(B-1,d),...,(d,d),(d,d-1),...,(d,0).

It has B edges and outgoing cup ranks nondecreasing from 1 to 2, and only fails to exist if d=k (vertical traversal of the unique hole) or d=j (horizontal traversal). If d=k, instead use

    (B,d+1),...,(d+1,d+1),(d,d),(d,d-1),...,(d,0).

This alternate path likewise has B edges and nondecreasing outgoing cup ranks, since the bridging edge removes exactly the two diagonal cells of the corner and its outgoing cup rank is 1 or 2. It avoids the missing (j,k), and starts A_(d+1). For d=0 the canonical path is the one-column ladder. For d=1 the alternate path to L_0 from A_1, ending (1,1)->(0,0), also exists. In particular all stated prefixes are actual geometry, not virtual edges.

For d!=j, the maximum incoming ordinary cap length of L_d within N is therefore B. The N ladder suffix from L_B to L_d has B-d edges and, if d<B, its last edge has incoming cup two. Hence the incoming ideal I_N(L_d) contains (B,B-d). Ordinary complementary concatenation with its outgoing ideal O_N=(d,0) in [2] x [B] gives the reverse inclusion, so

    I_N(L_d)=(B,B-d).

For d=B use the full source chain A_B,...,A_0=L_B. The same argument with second height zero applies. In the original stock L_d lies in N, hence c(L_d)<=b. The exhibited cap implies equality. Its incoming second height may increase on returning to the full stock, but not decrease. The full ordinary-incoming/B-outgoing complementary inclusion (joint-low-deficiency-transport.md §1) therefore gives

    d <= h(L_d) <= d+1

for d!=j. The lower inequality uses the actual one-column B ladder and holds for every d including j. No equality of full and restricted ideals is assumed.

## 2. Low prefix gate for a matched R_h

For h=0, L_0 precedes R_0: an edge in the other order could not be C by caprank, and could not be B by h(R_0)=0. Appending R_0 to the actual B ladder is a cap because the final edge of the ladder has an actual incoming two-edge cup witness Q_1,L_1,L_0. Thus the source A_0, with incoming length at least B, starts a true b-edge cap ending R_0.

Let 1<=h<=B and assume both h and h-1 differ from j. Then L_h precedes R_h, since an edge in the opposite order must be B by caprank and the nonwide R_h could prepend the h-edge B ladder of L_h, exceeding its actual height.

If L_(h-1) precedes R_h, every maximal N cap ending L_(h-1) can append R_h as a cap. A C edge is automatic. If the edge is B, then turning cap into the first edge of R_h's actual h-edge B cap would give h(L_(h-1))>=h+1 despite the upper bound h. Thus this edge supports an outgoing two-edge cup; every incoming turn into it must be cap to avoid four-cup. We obtain a b-edge cap prefix ending R_h with source A_l where l=h-1 or l=h, depending on whether the canonical or alternate path of section 1 is used.

If L_(h-1) instead follows R_h, then R_h->L_(h-1) is B by caprank. R_h is nonwide, hence R_h,L_(h-1),...,L_0 is a true B cap of h edges. Every maximal N cap to L_h can append R_h as a cap: otherwise the edge L_h->R_h would have exact incoming cup rank two, with an incoming cap rank c_* in I_P(R_h) minus I_P(L_h). The I_N(L_h) lower bound above implies c_*>=B-h+1=b-h. Since I_P(R_h)=(b,t) where t<=b-h by the ordinary-incoming/B complement, this is an actual cap of b-h edges ending R_h with that last edge; the same last edge supports incoming cup two. Append the just-established h-edge suffix to L_0. Its first joining turn cannot be cup (four-cup), giving an actual b-edge cap ending L_0 in N, impossible. Therefore appending is cap. With the canonical path when h!=k, the source is A_h.

These constructions prove that for every present R_h with

    h not in {j,j+1,k}

there is a real maximal low b-edge cap prefix ending R_h, whose source A_l has incoming original cap length >=B-l>=b-h-1. Here h=0 is as above. For h>=1, l in {h-1,h}. When h=k and L_(h-1) precedes R_h, the first case is still valid; only the potentially alternate-source second case is not asserted. If the height-h high column is complete, append its actual C chain to get a genuine Kcap with source A_l, mixed-laced in the sense c(A_l)-1+h>=b-1.

In particular h=0 and h=1 always work. The h1 source may be fixed to A_1, independently of the actual order of L_0 against R1: if L0 precedes R1 use the alternate A1->...->Q1->L0 path, otherwise use its canonical path to L1. The append proofs hold for every maximal cap to the selected endpoint. A_1 precedes A_0 by the true source chain, so if both heights 0 and 1 match low R labels and are complete high columns, the two Kcaps strictly interweave (each source precedes the earliest top in the original true-convex-bounded stock). The mixed-lacing theorem, mixed-lacing-row-minimum-transfer.md §2, excludes this pair in every stock satisfying the original true convex bound.

## 3. Fullheight anchor implications, and a b=4 consequence

If the unique nonwide height-b anchor W belongs to R or is high, the exhibited low prefixes avoid W. Each genuine Kcap from a qualifying A_l to the final top q has source rank c(A_l)-1>=b-h-1, so the ordinary fullheight-anchor lower-cup argument applies (general-low-fullheight-anchor-max-height-column-exclusion.md §1, or b3-arbitrary-slack-signed-sector-sharp-3K-minus5.md §4). If W is high, a complete column has its actual label in W's row, which places W before and below its final top. If W is low, all high labels follow W. Thus these anchors individually exclude the complete column for every qualifying matched height. In this statement W in N is not assumed excluded by the path.

In the particularly relevant b=4 case, B=3 and the unique internal hole is necessarily (2,2). Then the universally qualified heights from section 2 are exactly 0 and 1. Consider a hypothetical overage with delta=2, high anchor W, and |R|=4. Necessarily R has all heights 0,1,2,3, while N has nine labels. The high anchor excludes complete height3. Overage requires f+1>2, so at least two of heights 0,1,2 must be complete. At least one of these is 0 or 1, a matched height individually excluded above. Contradiction. This resolves the stated actual b4 overage branch with the N internal vacancy only, for arbitrary K>=6. If there is no high extra anchor, this proof also excludes any overage subcase containing both complete matched heights0/1, but does not claim all remaining combinations.

No general bound for the cases j,j+1,k or for two or more N holes is claimed. This is a deterministic analytic argument requiring no numeric control or abstract-order realizability assumption.