# Arbitrary dense source rows: lowest origin arbitrarily mixed, all upper selected exacts truly locked

## Theorem

In an actual finite GP no-four-cap legal two-bit weak-anchor stock with saturated tail, regular e<=D, and no positive-offset Sfree/Egap neutral, choose any exact source subset Q with lowest origin row u. Assume all selected exacts of strictly higher origin rows are themselves genuinely locked. The lowest row u permits arbitrarily many selected locked and unlocked exacts, in arbitrary interleaving and at arbitrary offsets. Then every selected bonus is payable from actual credits without reuse, with **no condition at all on the density, multiplicity or spacing of origin rows**. In particular the actual weighted inequality W<=D+1 holds for this entire dense subfamily when all exacts are selected.

This theorem is independent of the sparse-origin condition (S); it genuinely covers arbitrarily many consecutive source rows with a mixed lowest row. The key is a different base partition together with the finite dyadic residual at the lowest origin.

## 1. Partition only at selected genuinely locked exacts

Every selected locked exact q in every row assigns its bonus beta_(e_q-lambda_q) to disjoint tail slots up to the next **selected genuinely locked exact** in that row (not the next arbitrary exact), or the full remaining tail. Real intermediate vacancies pay beta, real occupied intermediate slots create unit native beta, the next selected locked exact creates native endpoint debt 2 beta. The geometric sum is the source bonus. Thus a selected unlocked exact in the bottom row, if it occurs inside one of these reserved tails, receives at most an ordinary native unit debt from its preceding locked source. Its own separate exact bonus is paid by a direct path, not by a native-tail reservation. Unselected actual exacts do not create their own reserved tails.

Every selected unlocked exact lies in lowest origin u and follows the true bent-column direct path to an actual positive-offset first missing slot (s,c), with real predecessor z=(s-1,c). As before each actual step is genuine consecutive-row type1, absolute column nonincreasing; bend at a first gap if predecessor precedes its occupied low-prefix end. Unlocked excludes reaching a diagonal zero, so termination finite. Different original direct source columns are distinct; all sources at a given actual terminal gap grouped. Their mass

    g <= sum_(original j>=c) beta_(j-u) <= 2 beta_(c-u).

If s=u+1, direct group is a single exact in original column c, with mass beta_(c-u)=beta_(c-s)/2. Otherwise s>=u+2, total g<=2 beta_(c-u)<=beta_(c-s)/2. In particular every direct group, even with arbitrarily many original bent merges, is **at most half the actual target gap's baseline**.

## 2. Converting locked-tail conflicts and preserving genuine zero tails

If the requested gap (s,c) belongs to a selected locked base-tail interval of an upper origin row s, let p be its own preceding source lock. Then e_p<c. Its real predecessor z must follow p: if z<p, append the true consecutive-row type1 edge to p (nonincrease e), then p's true admissible weak expiry, to any original source's bent path. This gives a genuine admissible expiry at R<=e_p+1<=c<=original e and R>=s+2, contradicting that original source's no-lock property. Thus z>p; p's true lock supplies a real witness expiry to z with actual lambda=s-1. Convert the whole unchanged group to that witnessed debt, of **effective origin slot (s,c)**, actual witness z and coefficient at most 1/2. Its physical gap remains reserved for the original base assignment. Effective virtual slots are distinct real missing slots and cannot duplicate occupied native slots.

All terminal native/virtual debts satisfy the actual tight cup/witness cap reflection and advancing reroute rule. If a selected row's reserved interval would be reached, reroute through the actual corresponding selected genuine first lock, necessarily before the witness by the tight cup/cap contradiction at that E-saturated exact. Otherwise its terminal eligible sinks precede all selected reserved tails. Native/virtual effective origin y<=r-2, actual witness lambda<=y, every occupied eligible terminal credit is a true double. All first-gap virtual sink indices share one physical vacancy.

In each terminal table native coefficients are 1 or2, with mass2 endpoint always a **genuinely locked selected exact x** due to the new partition. Its chronological zero-tail A holds for both native and effective virtual entries: any later native/virtual slot of this origin belongs to the base interval anchored at x or a later selected genuinely locked exact. That anchor follows or equals x, which follows terminal h_r. Its own genuine expiry is later than r; subsequent routing advances. Thus every later cell in this origin is zero at this terminal row. This remains true even when many unlocked exacts are interspersed, since they do not create their own base intervals.

When a native2 at a higher row has complete actual native prefix throughout the selected Hall interval, the genuine geometric exclusion B applies to all lower same-e entries (including virtual with actual witness lambda<=their effective origin). Equal-e order places the lower actual witness before the higher actual exact; actual cap detour and true tight cup via real contiguous prefix contradict E=e at that exact. Virtual entries never count as genuine native prefix vertices.

## 3. Half-virtual weighted interval Hall, for arbitrary dense origins

For clarity reproduce the needed pure table bound. Fix a Hall interval [a,b], with highest represented effective row weight p=2^(ymax-r)<=1/4. Lower weights sum at most p and largest lower at most p/2. Entries comprise native 0,1,2 and actual virtual missing-slot coefficients at most1/2. Each native2 has all-zero later tail (A); if a native2 is preceded by full genuine native occupied prefix from a, lower same-column entries zero (B).

Induct on row count for bound 2p sum_(a..b) beta_k. If no native2 appears in the highest row before its first zero/virtual, its total is at most its baseline p sum beta: previous entries genuine1, first zero/virtual saves at least p beta_m/2. After that special slot the only possible excess above baseline is one native2 (then all subsequent zero), whose extra is at most p beta_(m+1)=p beta_m/2. All other entries <=1. If no zero/virtual and no2, baseline equality. Lower rows by the induction contribute <=p sum beta.

Otherwise the first native2 k precedes any zero/virtual. Before k highest entries all1, lower induction on shortened prefix gives bound2p sum there. At k all lower cells zero by B, highest2 spends bound exactly. After k highest row all zero by A. Every lower per-column coefficient <=2 and total lower weight<=p, hence suffix cost <=2p sum_(k+1..b) beta. Therefore whole bound follows. The empty-row case trivial. Restricting a table to a prefix or subset preserves the needed properties. Since p<=1/4 the final bound is actual terminal interval capacity (1/2)sum beta. Ordinary interval Hall thus covers every witnessed job without any origin-spacing hypothesis.

## 4. True first-gap direct groups and the exact finite residual

Nonconverted direct groups pay their real vacancies; if nonfirst gaps those do not compete with terminal credit. Only one group can target the actual first gap (r,c), a=c-r. All original direct sources are in lowest u. There are no selected origins below u.

If r=u+1, the direct group is the one adjacent source. No native/virtual terminal job can occur there: every effective origin y>=u requires r>=y+2. Hence no competition.

Otherwise r>=u+2. All terminal witnessed jobs of absolute e>=c are eligible for the real first gap. In each represented effective origin y their total suffix mass is at most2 beta_(c-y): this is a priori true for an A-zero-tail row, because unit or virtual entries before its possible final native2 contribute at most preceding baseline, and the final2 uses no more than the remaining infinite baseline tail. It also holds when there is no native2. All effective origins are in the finite interval u,...,r-2. Consequently total witnessed suffix mass is at most

    2 beta_a sum_(y=u)^(r-2) 2^(y-r)
       = (1 - 2^(u-r+1)) beta_a.

The omitted bottom geometric tail is the crucial residual. The whole genuine direct group has mass <=2 beta_(c-u)=2^(u-r+1) beta_a, fitting exactly in that residual. Thus all e>=c witnessed debts plus the bottom direct group pay from this one actual gap, and all e<c debts are paid independently by ordinary prefix interval Hall. This proof of competing first-gap capacity does **not** require predecessor Efree, a special double repair, or a mixed-source homogeneous-row assumption. Unselected missing origin rows only increase available residual.

## 5. Conservation and boundary

Every selected genuinely locked exact bonus is allocated once through disjoint native-tail intervals (partition only at selected locked exacts). Every selected unlocked bonus of lowest row travels once along its terminating bent direct path, and then pays a real nonreserved vacancy or becomes one half-bounded actual-witness virtual debt. All native and converted debts advance finitely and are covered by the exact interval and first-gap bounds; physical gap and double capacities are unique. Therefore every selected bonus is paid. If all exacts selected, the row mass identity plus saturated tail proves W<=D+1.

The new conclusion is for arbitrary mixed **lowest** source row and arbitrarily many dense fully locked upper rows. It does not assume every locked row is homogeneous at the level of unselected points. It does not establish arbitrary additional unlocked sources in higher origin rows: their direct mass cannot simply use the same finite omitted-bottom residual. It also excludes positive Sfree/Egap neutrals as stated. The previously frozen true 17-point six-consecutive-source-row mixed-lowest control lies within this theorem, though the earlier broad replay happened to inherit its one unlocked endpoint rather than use this strict partition; a separate exact replay can use the actual present proof strategy.
