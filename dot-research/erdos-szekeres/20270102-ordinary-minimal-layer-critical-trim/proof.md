# Exact critical-matching trim under deletion of a whole ordinary minimal layer

All scores are additive (a,c,d) with a+c+d=0, with distinct values in each stage. All weights in this packet are one. Use cyclic role0 ordinary comparability increasing a,c and inversion order F0 increasing a, decreasing c. Let A be the full set of ordinary-minimal roots, B=S minus A. For nonempty S, the A roots sorted increasingly in a are m_1,...,m_k, with strictly decreasing c. Put m=m_k. The global smallest a belongs to m_1 and global smallest c belongs to m: any other root has an ordinary predecessor. Every B root has an A predecessor by finite downward descent.

Use L_C(a,c) for the ordinary role0 maximum eligible chain length in a stock C, requiring input >=a and output <=c. For any a<=a_m, write a^+(a) for the smallest A input >=a. The loop W_m is the wedge a<=a_m, c>=c_m.

## 1. Exact rank formula and fixed output support

For every real cut (a,c), including all score-boundary ties,

    outside W_m: L_S(a,c)=L_B(a,c);
    inside W_m: L_S(a,c)=max(L_B(a,c), 1+L_B(a^+(a),c)).

Outside W_m no A root can be eligible, since all are F0-dominated by m. For the upper bound inside W_m, an eligible chain using A has just one A root and it must be first (the A roots form an ordinary antichain of global minima). Every subsequent B root has a input greater than this A input, and hence is eligible for the tighter input threshold a^+(a). For the lower bound, if L_B(a^+(a),c)=0 we can use the eligible root m. Otherwise take an optimal B chain in that tighter rectangle. Its first root y has an A predecessor; in fact the LAST A root with a<a_y is a predecessor (it has a at least as large and c no larger than any earlier A predecessor). Since a_y>=a^+(a), with equality impossible by distinctness, that last predecessor has a>=a^+(a)>=a and c<c_y<=c, so it is eligible and prepends the whole chain. This proves the exact formula.

In particular, the unrestricted input prefix rank obeys

    L_S(-infinity,c)=L_B(-infinity,c)+1_{c>=c_m}.

Here a^+ is the first A input, below every B input, or equivalently every B chain can prepend its first root's A predecessor. Consequently the OUT labels of the unit critical matching of role0 in S are exactly the OUT labels of B plus the unique new output m. Moreover the new arc is the loop (m,m): at the smallest output score c_m the only eligible root of S is m, and its rank jump is exactly the threshold a<=a_m.

For each old B arc e with output v, denote its input u_e. Match it to the unique S arc f with the identical output v and input u'_e. Then u'_e<=u_e. Indeed the output jump of L_B at v is 1_{a<=u_e}. For a>u_e, both L_B(a,c) and L_B(a^+(a),c) have zero jump across that output (where a^+ exists, it is >=a). The W_m status is unchanged across v>c_m. By the exact formula L_S has zero jump there too, so the new input cannot be larger.

## 2. Disjoint shrink intervals and exact role0 mass debt

For every old arc with u'_e<u_e define the half-open shrink interval I_e=(u'_e,u_e]. Its lost wedge is I_e x [v,+infinity). From the critical arc expansion and the identified new loop,

    sum_e 1_{a in I_e,c>=v_e}
       = 1_{W_m}(a,c) - (L_S(a,c)-L_B(a,c)),

which is always zero or one (the formula in Section 1 proves the required rank difference bounds without a general submodularity assumption). Taking c above every output shows the I_e are pairwise disjoint, all within a<=a_m. At a equal to ANY A input, the exact formula gives L_S=L_B+1 on W_m (since a^+=a). Thus no shrink interval contains an A input. Also below the first A input there is never a rank debt because all B inputs are above it. Consequently every nonempty shrink interval lies in a single open gap between consecutive A inputs. Its right endpoint is a B input and its left endpoint is an A or B input. Half-open endpoint membership is essential.

## 3. Degree-cell loss multiplicity at most one

For a positive integer pair degree (p,q) of roles1,2 in B, consider all actual cut points with L1_B(c,d)>=p and L2_B(d,a)>=q. This set can be unbounded but has finite attained minimum a and maximum c: L2 positivity bounds a below, L1 positivity bounds c above; each near a-minimizing sequence has c bounded below by L2's finite upper bound on d, and each near c-maximizing sequence has a bounded above by L1's finite lower bound on d. The threshold sets are closed finite unions of wedges, so compact subsequences attain the relevant extrema.

Crucially the minimum a and maximum c are achieved at a SINGLE common cut, not just separately. Given two threshold witnesses, take the point with the SMALLER a and the LARGER c, setting d=-a-c. For L1 use the old cut with that larger c: reducing a only increases d, preserving its eligible chain. For L2 use the old cut with that smaller a: increasing c only decreases d, preserving its eligible chain. Thus simultaneous canonical a_min,c_max is a true witness. Every compatible role0 wedge witnessed by ANY cut of these pair degrees is active at this canonical cut.

Let K_C(e) be the positive integer degree body of the two other roles in stock C restricted to the wedge of the fixed arc e (not including any extra role0 rank coordinate). Its cardinality equals the number of compatible partner pairs of e by the earlier same-center tropical Euler layercake identity.

For a matched old/new pair e,f, define its lost cells as K_B(e) minus K_S(f). If (p,q) is such a cell, the common canonical pair-degree cut in B has a<=u_e,c>=v_e. It MUST have a>u'_e: otherwise the new wedge is active there, and the other ranks in S dominate those in B, contradicting that it is a lost cell. Hence its canonical a is in I_e. Because all shrink intervals are pairwise disjoint, the lost-cell sets of the DIFFERENT old arcs are themselves pairwise disjoint, even though their degree bodies can overlap.

Moreover every lost cell belongs to K_S(m,m). Its canonical cut has a<=a_m from the interval result and c>=v_e>c_m, so the new loop is active and the other ranks in S suffice. Also K_S(m,m) contains the entire pair degree body P(A) by the earlier partner-loop lemma proof: each pair of witness chains in A can be simultaneously realized at a cut eligible to some root of A, whose wedge is contained in W_m. For explicit general pair thresholds, choose a shared d satisfying the two selected A chains; let c* be minimum input of the role1 chain and a* maximum output of the role2 chain. Choosing a=max(a*,-d-c*), c=-d-a realizes both; either the first role1 root or last role2 root is eligible in role0, which is enough. Thus this is all pair degree cells, not just the individual root rank packing.

## 4. Exact residual, and a candidate for the full count

Let L be the disjoint union of all old-arc lost cells, and let G be the sum, with multiplicity, of the counts of every matched counterpart's newly gained cells K_S(f) minus K_B(e). By the exact output matching and full compatible-triple count identity,

    V(S)-V(B) = |K_S(m,m)| - |L| + G.

Both L and P(A) are contained in K_S(m,m); these two sets need NOT be disjoint, as the explicit stock below shows. The loss sets are exact degree cells, not merely arc identities or pair projections with a different coordinate ordering.

Two natural OPEN sufficient inequalities are

    |K_S(m,m)| >= |L|+|P(A)|,
    or |K_S(m,m)| - |L| + G >= |P(A)|.

Either would imply whole-minimal-layer deletion costs at least |A|, because A is an F0-chain and the exact pair rank packing gives |P(A)|>=|A|. Iteratively deleting that layer in a fixed role would then prove V(S)>=|S|. The first inequality is stronger; both are conjectural. No full original count result follows merely from the trim identity.

Real scope guards: an individual old arc can lose more partner cells than it gains; there can also be a lost cell in P(A), ruling out the straightforward disjoint union proof. The latter witness in (a,y) coordinates, with scores (a,y-a,-y), is

    (18097,59123),(15940,56708),(57375,61520),
    (32671,27916),(9555,47625),(16492,80546),
    (33993,68990),(40138,83951),(84704,686),
    (81933,8500),(68450,47942).

For role0, A labels are 4,3,10,9,8 in increasing a order. P(A) is exactly [2]x[4]; the lost cell (2,3) belongs to it. The new loop partner body is [2]x[6], so this example happens to have ample extra surplus. A pointwise column gain proof is not valid. No actual counterexample to either total inequality is claimed or inferred from any finite controls.

## Exact replay

check.js uses native integer scores, direct longest-chain DP, independent full actual cut cell enumeration, and individual exact arc-triple compatibility. It verifies the rank formula at every score and between-score midpoint (integer doubled scores), exact output/loop correspondence, nonoverlapping half-open shrink intervals avoiding A coordinates, individual partner bodies by physical cut enumeration, disjoint lost degree cells, and their inclusion with P(A) in the new loop. It includes the explicit overlapping-cell stock and a separate old-arc decrease stock. Deterministic expected.json includes also observed minima for the two conjectural surplus quantities (zero here) solely as finite controls. This small packet deliberately does not treat tests as a proof of the residual inequality.
