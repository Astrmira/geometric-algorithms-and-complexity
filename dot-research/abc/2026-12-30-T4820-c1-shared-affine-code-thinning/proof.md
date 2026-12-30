# Any fixed-rank shared affine code thinning of paired digits still requires five-dimensional balls

This strengthens the signed-pairing theorem and the one-edge global parity thinning. Impose an arbitrary fixed full-row-rank binary matrix on a layer's complete paired-bit word, shared across all layers, with arbitrary layerwise syndromes. For fixed code rank this removes a constant factor of the original labels. The resulting table retains the combinatorial matching-path lower (with the corresponding constant factor), but its minimum physical ball dimension is still five. The proof does not inspect all possible code matrices; it uses a pivot-gap and a triangular linear correction of the genuine signed certificate.

## 1. Model and statement

For k layers, m precision steps, a=k+2m,b=k+m, the original signed legal labels obey

    u_(i+2h) XOR w_(i+h) = beta(i,h),    h=0,…,m,

and the usual missing-bit zeros. Let H be an arbitrary rank-d binary d-by-(m+1) matrix, shared by all layers, and let gamma(i)∈GF(2)^d be arbitrary; require in addition

    H (u_i, u_(i+2), …, u_(i+2m))ᵀ = gamma(i).

All legal addresses occur. H has full row rank, so every syndrome is feasible. Query hits use only the original literal suffix and prefix read conditions, not any modified geometric score.

Take

    Q = 2(144 d²+1),    k ≥ 28Q,    m ≥ 80Q(d+1)+d.

**Theorem.** For every such k,m, arbitrary beta,H,gamma, the whole modified signed-code table has sign rank exactly seven and minimum exact Euclidean-ball dimension five. The constants above are sufficient, not optimized. The much sharper earlier d=0 and d=1 total-parity thresholds remain separately true.

There are 2^(a−d) labels per layer, N=k2^(a−d) total. The ordinary deterministic matching-path lower also survives at thresholds r_j=(k/2^(d+1))·2^j, j=0,…,m: every strong net must have Ω(N/2^j) labels there. For fixed d, k≥2^(d+1), interpolation over those r gives Ω(min{N,(k/2^d)N/r}) through the largest designated scale. Thus the logarithmic k factor remains for fixed d whenever k is comparable to the desired logarithmic scale. This does not claim that multiplying d without bound costs no lower-bound strength.

## 2. The single-cycle bank can be scaled by any positive even integer

Use the previously established B2 finite certificate (base doubled layer indices 2i, doubled precisions 2j, where i,j refer to the original 14-layer/8-step stock). The seven labels use six distinct original layers I={1,4,9,10,13,14}; its 64 masks give every antipodal seven-sign class. Every one of its 292 negative entries has a chosen mismatching read bit. Its complete local XOR graph of pairs, positive equalities and negative mismatches has the unique symbolic relation

    beta(28,0) XOR beta(26,2) XOR beta(20,4) XOR beta(18,6)=0

as established in the finite rectangle packet and again checked in this replay.

For an even dilation s and nonnegative layer/precision shifts c,j0, map the true layers/precisions to c+si,j0+sj. Set u0=c+2j0,w0=c+j0; map B2 horizontal index 2t to u0+st, horizontal index 2t+1 to u0+st+1, and vertical index r to w0+(s/2)r. All tested horizontal and vertical endpoints are integer multiples of s after their respective shifts, so these maps preserve their exact read comparisons. Crucially the mapped odd horizontal positions stay unpaired relative to every selected layer, rather than acquiring new partners on even dilation.

In the local pair interval write h'=j0+h. A true paired U coordinate relative to u0 is si+2h, and its W coordinate relative to w0 is si+h. The mapped even-horizontal paired group consists of the U residue zero mod s and the two W residues zero and s/2 mod s. On this group the graph of actual pairs and positive read equalities maps exactly to the corresponding group of B2; the mapped odd-horizontal positions (residue one) are independent unpaired coordinates. Each chosen negative mismatch is on one of these mapped positions, and its graph constraint is exactly the B2 one. Other unpaired horizontal coordinates need only satisfy positive read equalities and can all be assigned zero.

Every other paired horizontal residue is even r∈{2,4,…,s−2}. Its corresponding vertical residues are r/2,r/2+s/2. The coherent graph is isomorphic to the fixed s=4 horizontal-residue-two, vertical-residues-one-and-three graph, under

    sx+r ↦ 4x+2,
    sy+r/2 ↦ 4y+1,
    sy+r/2+s/2 ↦ 4y+3.

This preserves the pair relation U=2W−si, all cutoff comparisons, the integer-cell endpoints, and which pair edges correspond to the same actual (layer,h) sign symbol. The exact finite symbolic check for this single residual graph uses 96 independent pair-sign symbols, 3,471 bit variables, 112 pair equations, 5,798 positive read equalities and 2,475 cycle checks, every cycle syndrome identically zero. It needs no chosen negative inequalities because all negative witnesses already lie in the mapped group. Thus every such additional paired residue is independently consistent for **any** signs supplied there. This is the same residue graph verified in the earlier even-dilation/Gallai packet; here it is checked alongside the stronger single-cycle B2 certificate.

The only required relation for the scaled bank is consequently the four-corner parity on the rectangle of paired coordinate indices

    U∈{u0+14s,u0+15s},    W∈{w0+12s,w0+14s}.

Indeed these corners are just the four mapped B2 pair positions. Before the local precision interval h'<j0, the horizontal partner is unread by all tested queries; after h'>j0+8s the vertical partner is unread. We can first assign all read padding and then set the corresponding unseen partners to enforce arbitrary signs. This yields genuine actual addresses of the full larger signed table whenever k≥c+14s,m≥j0+8s. It assumes no code syndrome yet.

One useful fact for the later code correction needs no symbolic check: the two B2 labels in the same layer cohit at least one certified query. In any paired table a query reads at least one partner of every pair in a hit label. Therefore these two same-layer labels share their **entire** paired U word (using the actual common beta to infer any unobserved partner), at every global h, even outside the local interval.

## 3. A code-aware empty pivot gap

Regard the rows of H as a d-dimensional subspace of binary sequences on h=0,…,m. Choose a row-echelon basis using largest nonzero index as leading pivot, so the d pivot positions are distinct. Every nonzero sequence in this space has its largest index equal to one of these pivots: the largest pivot among its basis terms cannot cancel. Because m+1−d>80Q(d+1), the d pivots partition the other integer positions into d+1 gaps, one of which contains a full integer interval

    [g,g+80Q]

with no pivot. Set the parent precision shift j_b=g+32Q.

Partition the echelon basis into tail rows whose leading positions are above that gap, and rows whose leading positions are below it. The latter subspace is supported entirely before the gap. Re-echelonize that subspace in the reverse order (smallest nonzero index as pivot) to obtain a prefix basis with distinct minimum indices. The tail basis keeps its distinct highest pivots. Together these d rows are still a basis of the original row space. The code syndromes can be transformed by the corresponding invertible row operations; arbitrary original gamma is equivalent to arbitrary gamma for this basis.

## 4. Choose a common even scale avoiding all shifted pivot collisions

For original distinct layer indices i∈I and the tail pivots h in this chosen basis, require for both s=q and s=2q that the integers si+2h are all distinct as (i,h) varies. For prefix pivots require the integers si+h all distinct as (i,h) varies.

This excludes only finitely many candidate q: if i=i' and h≠h', or i≠i' and h=h', no positive q collision is possible. Otherwise each equation q(i−i')=2(h'−h) or 2q(i−i')=2(h'−h) for the tail, with analogous factor one on the right for the prefix, excludes at most one real q value. With six distinct layers, at most 60 d² candidates per the combined pair/scale count suffice (the bound 144d² is deliberately generous). Thus among the Q/2=144d²+1 positive even integers up to Q one q avoids them all. These collision exclusions are purely integer geometry and impose no condition on beta.

Take the large parent rectangle at scale 2q, with layer shift zero and precision shift j_b. Its lower horizontal/vertical coordinates are u_b+28q,w_b+24q, where u_b=2j_b,w_b=j_b; its widths are 2q and 4q. Split it into four smaller q-by-2q rectangles. If any small rectangle has zero corner parity, choose the scale-q bank with shifts

    c=(10−x+4y)q,    j0=j_b+(2+x−2y)q,    x,y∈{0,1},

corresponding exactly to that small rectangle. Otherwise all four ones XOR to zero, so use the large scale-2q bank at c=0,j0=j_b. This is precisely the earlier finite rectangle cancellation with scaled index coordinates. It chooses one actual signed witness irrespective of the code H or gamma. All five possibilities fit k≥28q and m≥j_b+16q, and the chosen six layers lie among the first 28q.

The local mapped horizontal maximum u_max=u0+30s is at most 2j_b+60q in every case, and the mapped vertical coordinates are all strictly above w0=c+j0≥j_b. The pivot-free buffer

    [j_b−32q, j_b+48q]

is contained in the chosen gap because q≤Q. Thus a prefix-basis pivot h is strictly below j_b−32q, while each tail-basis pivot lies strictly above j_b+48q. For any selected true layer i'≤28q the corresponding prefix bit index i'+h is <w0; any selected pair tail index i'+2h is >u_max. These strict bounds leave **all** pivot correction positions outside the entire mapped witness comparison data, not just outside one of its read cutoffs.

## 5. Solve arbitrary full-layer syndromes by common padding flips

Start with the genuine signed witness obtained above, temporarily ignoring H. Apply independent common horizontal flips α_r only at coordinates r>u_max, to all seven labels and all 64 queries. Apply independent common vertical flips ω_r only at positive indices r≤w0. Such vertical positions are legal for every selected label because the global precision extent contains the local window; the high horizontal positions are likewise within their legal ranges.

If a high-U flipped position belongs to a pair in a selected label, its h is beyond the local precision window (u_max=u0+30s≥u0+si+16s), so its W partner is above all tested vertical reads; repair the latter with the actual beta. If a low-W flipped position is paired, its h is before j0, so repair the unobserved U partner. The same pair cannot be affected in both ways. All originally chosen positive comparisons remain equal, since all tested high or low bits were flipped identically, and all chosen negative mismatch positions are mapped and untouched. No required missing-bit zero changes. Thus the full signed witness masks are preserved for every such flip choice.

For a code basis row P(h) at actual layer i', the change of its syndrome is the linear form

    Σ_(h: i'+2h>u_max) P(h) α_(i'+2h)
      XOR Σ_(h: i'+h≤w0) P(h) ω_(i'+h).

Order the independent flip coordinates with all high-U columns first, in decreasing coordinate index, then all low-W columns in increasing index. A tail-basis row has its largest h pivot above the buffer; hence its leading column in this order is the accessible U index i'+2h_pivot. A prefix-basis row has no high-U coefficients whatsoever, since its entire support precedes the gap. Its leading column is the accessible W index i'+h_min. For the six distinct actual layers, the leading columns of all 6d such rows are pairwise distinct: within each part this is exactly the collision exclusion in Section 4 (the common shift c cancels in differences), and the two kinds of flip columns are separate.

A finite GF(2) matrix with distinct leading columns has independent rows (take the earliest leading column of any nonzero proposed row combination). Thus this correction map is surjective onto the 6d required syndrome differences. Choose flips for the actual desired gamma syndromes, and repair their unseen partners. The two labels of the same true layer have identical paired U words by the cohit fact and keep them under every common flip/repair, so one syndrome correction per layer suffices. We have produced all seven actual legal code labels with their precise 64 certified masks.

This argument proves the lower rank for **every** H of the stated shareable rank, even if all its code coefficients are arbitrary across the h indices. It uses only fixed rank d and one matrix shared by layers; arbitrary unrelated layer-specific matrices are not covered.

## 6. Sharp dimension and preserved matching lower

All 64 antipodal seven-sign classes force sign rank≥7, by taking the sign pattern of a hypothetical nonzero column dependence and using its represented row or complement. Ball powers in R^D factor through D+2 point features, so genuine finite strict traces require D≥5. The earlier explicit independent-address five-dimensional formula uses no pair or code relation, hence gives exact real balls for these restricted legal addresses as well, completing equality.

For the combinatorial lower at fixed j, use the D=2^(a−j) left/right states and the same two-by-two groups as the previous matching-path lower. The shared group's bits determine **all** paired U digits except the boundary h=j: earlier ones come from the read W partners and beta, later ones from the read U bits. The code equations therefore permit zero, one or both choices for that missing U digit. Its W partner is then fixed by beta(i,j), so the legal edges form a subset of the signed perfect matching. Every legal edge has exactly 2^j hidden unpaired-bit choices; no code constraint on these hidden bits. Since each layer has 2^(a−d) labels, there are exactly D/2^d nonempty legal blocks per layer.

For any selection S of s labels, mark their legal blocks. If a group has no marked block, use its full signed perfect matching; otherwise use its complementary, all-empty matching. Over the D uniformly enumerated initial-state trajectories, all chosen edges avoid S. At layer i the lost number of nonempty blocks is at most twice its number of marked groups. Each selected label marks at most one block/group. Thus among the D avoiding paths the summed hit-layer count is ≥kD/2^d−2s, average ≥k/2^d−2s/D. If s≤kD/2^(d+2)=N/(4·2^j), some genuine query still hits at least k/2^(d+1) layers, or r_j labels. This gives the net lower through the displayed scales, with the same-layer interpolation argument used in the preceding one-edge packet. No effective-address injectivity, or representation of other restricted variants, is assumed.

## 7. Independent exact replay and scope

The replay includes the complete doubled B2 finite certificate, checks its scaled symbolic cycle property at s=2,4,6,10,18, and independently recomputes the one required non-mapped q=4 residue type (2,475 exact zero cycle sums). It tests integer pivot-gap/collision leading-index properties on 24 mixed and re-echelonized sparse code stocks of ranks 1…8, using the stated general gap guarantee and genuine huge parameter windows, with 3,240 distinct-leading-column checks over all five possible rectangle choices. This includes both prefix and tail basis pivots and cases requiring q=4 rather than q=2.

Eight actual large signed-code banks of ranks one through four use complete true sphere-address bit constraints, both small and large rectangle cases, different prefix/tail supports and nonzero shifts. They solve the actual padding correction matrix independently, checking its full 6d rank and then writing/repairing the true bits, with 3,584 literal incidence signs, 22,736 actual pair equations and 140 actual code syndrome checks. Five additional small entire legal-code stocks enumerate block keys and sizes, including all three 0/1/2 legal-edge counts, and verify 1,856 true matching paths, 1,392 genuine block counts and 7,616 state checks.

The arbitrary-even residue proof and the gap/pivot linear algebra establish the universal theorem rather than extrapolating these finite tests. The construction is a limitation of constant-rank shared affine code thinning of this specific paired address mechanism. It does not rule out arbitrary nonlinear selector functions, layer-dependent unrelated code matrices, sparse query families, superconstant-rank thinnings at a logarithmic lower-bound cost, or different free-three-dimensional geometric constructions.