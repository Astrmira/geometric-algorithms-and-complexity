# Directional geometric short-cost enlargement that preserves actual no-4-cap

This establishes additional mixed low/high weighted branches using the already proved high-only theorem (es-no4cap-high-cost-weighted), not a general mixture solution. Pair padding alone is insufficient: individual ranks matter, especially for low-oriented clusters. We distinguish the same-D unconditional branch, the conditional rank-slack branch, and the D+2 branch with a quantified weight margin.

## 1. Geometric clusters and local labels

Work on a real GP stock in strict x order with actual outgoing cap rank≤2. Let incoming cap rank c_i=max_{h<i} C_hi (zero for first). All legal labels D,E,F,t as usual. Leave points with t≥5 as singleton. For selected t=4 vertices replace by two nearby points, with their only local slope either high (above all cross slopes) or low (below all cross slopes). Local E/F additions are (0,1) for the left clone, (1,0) for the right clone, both orientations.

Optionally one selected t=3 vertex may be replaced by a four-point mixed cluster, two high pairs with all cross-between-pair slopes low. Explicit local high/low construction: high pairs (0,0),(1,H) and (2,−K),(3,−K+H), K=4H, H large positive. Local incoming cup/outgoing cap additions are (0,2),(1,1),(1,1),(2,0). All local three-point caps have high first edge and low second edge; all local three-point cups have low first and high second edge. In particular a local path consisting solely of high edges or solely of low edges has at most one edge. For any local start point the sum of maximum all-low cup prefix and maximum all-high cap prefix is bounded by its F addition (values 2,1,1,0 in the mixed block). At any local end, the sum of maximum all-high cup suffix and maximum all-low cap suffix is bounded by E addition (0,1,1,2). Local full cup and cap ranks are also bounded by these additions.

Translate and sufficiently shrink all blocks around their original points; fix high/low bands outside a common bound on original interpoint slopes, so after shrinking every cross slope remains strictly between bands. All distinct-cluster triple signs preserve originals, local GP as stated, mixed triples with two same-cluster points compare a band slope to a middle cross slope. Thus actual GP and cluster x order hold.

If a cup crosses clusters, it can use local edges only as an all-low prefix in its first cluster and an all-high suffix in its final cluster. Indeed local high edges cannot be followed by a middle cross edge, and local low edges cannot follow a middle cross edge; any internal run using both bands also cannot be followed/preceded appropriately except if no crossing. For caps the analogous prefix is all-high and suffix all-low. The projected cross chains are actual original cups/caps by preserved triple signs. Therefore for any original endpoints i<j and clone endpoints p∈i,q∈j, the total H increase is bounded by F_add(p)+E_add(q), via the summed local extension bounds just proved. Pair legality follows at unchanged D with E_new=E_i+E_add, F_new=F_i+F_add. Same-cluster pair H≤4 and old t≥3 for every enlarged cluster, so also legal. This pair argument is valid for all orientation mixtures.

Each doubled t4 point has two clones of new t=5; each fourfold t3 point has four clones of new t=5. Singleton t≥5 stays unchanged. In each case total weight is exactly preserved.

## 2. Actual no-4-cap preservation

Require high-only duplicated vertices to have actual outgoing cap rank≤1; low-only duplicated vertices to have actual incoming cap rank≤1. If the mixed fourfold cluster is used, require both its incoming and outgoing cap ranks≤1. Require all low-only duplicated vertices to precede all high-only duplicated vertices, with the optional mixed cluster between these groups.

A cross-cluster cap projects to an original cap of length at most two. Its possible endpoint extensions are an all-high prefix of length≤1 and all-low suffix of length≤1. If the projected cap has length two, either possible extension is excluded by the corresponding original start/end rank assumption. If it has length one, a cap of length three would need both endpoint extensions, requiring a high-cap-capable enlarged start (high or mixed) before a low-cap-capable enlarged end (low or mixed). The stated order forbids this across distinct clusters. Entirely local caps have length≤2. Hence the expanded geometry still has actual cap≤2.

## 3. Same-D unconditional all-high branch

If every low-cost vertex has t=4 and actual outgoing cap rank≤1, choose only high duplications. No rank slack is needed: any cross-cup has no local start extension, and any cross-cap has no local terminal extension. Consequently incoming cup rank of any clone is at most the original u plus its own E_add, and outgoing cap rank at most original v plus its own F_add, including local-only paths. Thus all individual ranks as well as pairs are legal at the same D. Applying the previous high-only theorem to the no4cap enlarged stock, whose costs are all ≥5 and weight equal to original, gives sum_i 2^{−t_i}≤D+1.

This same-D branch, not requiring the other orientation conditions, is unconditional for this explicit class.

## 4. Mixed-direction rank slack: exact required check, not automatic

For mixed orientations, the pair argument of Section 1 remains valid, but a low prefix may add one to an incoming cup rank at a different final cluster, and a low suffix may add one to an outgoing cap rank at a different initial cluster. Thus the individual ranks at unchanged D do NOT automatically follow. At each clone q∈j, sufficient bound is
    u_new(q)≤max(u_j+E_add(q)+I_prior_low(j), u_local(q)),
where I_prior_low(j) is 1 if some earlier cluster has a possible all-low cup prefix, else 0. At each clone p∈i similarly
    v_new(p)≤max(v_i+F_add(p)+I_later_low(i), v_local(p)),
where I_later_low(i) indicates a later cluster with a possible all-low cap suffix. Both local ranks are already covered by local additions. Therefore original E_j≥u_j+I_prior_low(j), F_i≥v_i+I_later_low(i) is sufficient for same-D legality; or one may directly recompute the expanded individual ranks and check the unchanged assigned E/F, which is weaker. Under this verified slack, all weighted conclusions apply as in Section 3. Without it, no same-D proof is claimed.

## 5. Mixed-direction unconditional large-mass branch (explicit D+2 repair)

Regardless of the above slack, add one to every expanded E and F and set D'=D+2. Individual rank bounds in section 4 are now valid, all pair sums and required D terms increase by two, and local costs t'=E'+F'−D' stay exactly as before. This is a legal actual no4cap table of all costs≥5 with original total weight W. Applying only the earlier high-only theorem would lose two on the desired D bound; however for sufficiently large W the same block method has extra margin, as follows.

Use complete blocks reaching weight 9/2, with overshoot at most 1/32 (strict block weight<145/32=4.53125). Each full block contains at least m(r)=binom(2r+5,2)+2 points of cost≤r for some r≥5, because otherwise its weight is at most
    sum_{r≥5}(2r²+9r+11)2^{−r−1}=141/32<9/2.
Baek forces a convex (2r+6)-gon therein. First block's singleton right endpoint contributes u−t≥r+4≥9. Subsequent blocks' two extremes contribute H−1 minus endpoint costs ≥5, and connector adds ≥1, for net increment six. Thus q≥1 complete blocks imply D'+1≥6q+4. Total W< (145/32)q+9/2. If q≥2, their difference exceeds (47/32)q−1/2≥39/16=2.4375>2. Therefore D+1=D'+1−2≥W. If W≥289/32=9.03125 there must be at least two full blocks (first weight<145/32 leaves >9/2). Hence under section 2's orientation/actual-rank conditions, mixed low-high tables with W≥289/32 satisfy the desired weighted bound even without original individual rank slack. No conclusion asserted here for smaller W without slack.

## 6. Native control

verify.js creates 2,400 integer GP stocks, filters actual no4cap, assigns fixed costs 4/5 for full-high and 3/4/5 for mixed, obtains minimum legal D,E,F via longest path, constructs all integer scaled high/low/mixed clusters, and checks GP, cap≤2, pair/rank legality and exact mass. It requires unchanged-D validity for every all-high table; for mixed it checks the D+2 repaired table and records unchanged-D failures rather than ignoring them. Results: 1,198 no4cap stocks and all-high controls (all unchanged-D legal), 720 mixed controls (259 with a mixed fourfold cluster; 563 unchanged-D failures, all D+2 legal). 57,082 new GP sign checks, 31,857 pair checks. Replay node verify.js, compare verified.json. This finite control is separate from the analytic weighted proof and does not assert arbitrary mixed cost cases.
