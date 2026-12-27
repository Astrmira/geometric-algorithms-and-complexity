# Selective native mask bank acquisition from small affine witness dimensions: quotient-coset rank branching and true N45 optimal rank-ten control

2026-12-27. C4. Complement to span-mask dual-witness halving by measured restriction RANK. On the actual coefficient space of true defect-span masks, each coverable physical row's witnesses form an affine subspace A_r. When restriction rank is huge, that affine witness space itself can have small dimension. To acquire a rank-k bank hitting every requested actual affine witness set, branch only on its distinct COSETS modulo the currently chosen mask span, adding one canonical true witness per coset. A comparator-preserving branch invariant yields exact complete depth-k acquisition with measured exponent k times relative affine witness dimension, not restriction rank. A simple exact common-annihilator bank shrink also preserves all witnesses. Strict actual N45 full raw chart from previous control, with independent root restriction-rank replay b=14,c=13/14, has genuine optimum full span-cover rank TEN before private filler elimination, and each cover-witness affine dimension at most one. No universal small comparator/witness dimension, no generic solver from high codim alone.

## 1. Actual mask coefficient affine witness spaces

Use the actual native odd chart and the already proved true mask span coverage mechanism. Every actual raw row defect delta_r is a genuine quadratic Boolean function; on its affine occupied slice S_r={delta_r=1} the statement P|S_r≡1 for a verified defect-span mask P is an exact linear coefficient condition. Let L'⊂span{delta_r} be any acquired genuine bank of binary dimension b (the full available span is permitted). For every nonempty actual row slice, compute the linear restriction map R_r on L' by coefficient substitution and its affine WITNESS set

A_r={P∈L' : R_r(P)=1 on S_r}.

We use coordinates in L' so this is an actual affine subspace or empty. If empty it is not coverable by this bank. If nonempty let c_r=rank R_r and a_r=dim A_r=b-c_r. In the full bank, A_r is always nonempty by delta_r itself. It never contains the zero mask, since S_r nonempty. Any identically-good row is already covered with no witness.

Recall the actual cover condition for a chosen mask subspace U⊂L': row r is covered iff U intersects A_r. A witness way to see this is if some P∈U restricts to one on its real defect slice, vanishing of all actual basis masks of U forces that physical row good. Every exact target annihilates ANY U⊂L' because L' is in the true defect span. Thus a bank covering all requested rows is a true necessary mask representation and coverage certificate; uncovered rows must be separately retained/paid/handled. We are NOT searching for a mask whose support itself is a parity-safe group; the witness definition refers to actual slice restriction only. No outside-coefficient row accidentally assumed covered.

The preceding dual-halving method uses small c_r to cover many actual rows with few masks, without knowing a comparator bank. The following complementary method uses small a_r even when c_r is large, and a possibly small comparison optimum dimension k.

## 2. Exact quotient-coset branching to acquire a small hitting subspace

Fix an explicitly requested cover set R of actual live rows, or their polynomial-identical representatives with original physical weights. First test every A_r nonempty for r in R; otherwise no bank inside L' can cover all R (not a claim of original infeasibility). We seek some actual U⊂L' of dimension at most k intersecting every A_r, where k is a chosen rank cap. Start U=0.

At a search node, test every row's coverage by exact Gaussian of U∩A_r. If all covered, success with actual chosen U basis. If some uncovered and dim U=k, reject this branch (cannot add a new independent direction within cap). Otherwise choose any uncovered row r, preferably one of small measured relative branch dimension as below. Let pi:L'->L'/U be the quotient. Since A_r∩U is empty, ZERO does not belong to the affine projected witness set

A'_r=pi(A_r).

This is an actual affine subspace of the quotient, with dimension

a_rel = dim dir(A_r) - dim(dir(A_r) intersect U).

Compute a basis/offset and enumerate its 2^a_rel distinct actual cosets. For each coset choose one actual representative P∈A_r mapping to it, e.g. by Gaussian backfill with the chosen affine quotient coordinates. Branch to U'=U+span(P). The coset is nonzero, so rank increases by exactly one. Distinct P in the SAME coset yield exactly the same U', hence are redundant; no need to enumerate them again. At the next node recompute actual coverage/ranks.

The branching is COMPLETE with respect to any hidden comparator U* of dimension <=k. If the current U⊂U* and U* hits every A_r in R, choose an actual P*∈A_r∩U* for the selected uncovered row. Its quotient coset is among those enumerated. The chosen canonical P differs from P* by an element of U⊂U*, so P also belongs to U*, and the corresponding child still satisfies U'⊂U*. Induction from U=0 preserves such a branch until all rows covered; no target satisfiability assignment is used or needed. Conversely a successful branch explicitly gives a true bank hitting all actual A_r. Exhausting all branches proves no rank<=k cover bank within L' (not original exact NO).

The depth is at most k, and the per-node branching factor is exactly 2^a_rel, where a_rel decreases when the existing U intersects more direction space. If every encountered chosen row has a_rel<=a, worst-case time 2^(a k) poly(raw coefficient data) (a=0 gives one deterministic child per step, polynomial, with a factor k; if a>=1 geometric tree bound). More precisely the product of actual per-level factors gives a measured bound, and one can use smallest relative affine dimension next-row selection. A global easy sufficient bound is max requested a_r<=a, since relative dimensions cannot exceed them. If a*k=O(log N) this is polynomial acquisition; if O(log^2 N) strict quasipolynomial acquisition, with measured k also controlling subsequent quadratic mask solver cost 2^k poly. For a=0 all witnesses are unique; their actual span is the uniquely smallest bank containing them. In general we can search increasing k or use a cap; cut-off UNKNOWN for the cover search, not a false lack of a bank.

This is an exact measured subspace-hitting algorithm on TRUE actual coefficient affine flats. Large restriction rank c can make a small, even where the earlier c+log tolerance bound is not attractive. It does NOT establish generic favorable small comparator k. The previously proved actual triple-grid mask degree lower bound shows one real highgirth family with no such small k for stringent near coverage; other mechanisms solve that easy family. The present theorem only exploits actual measured spaces/comparators.

### 2.1 Cover set and physical near application

The requested R may omit a predetermined actual physical weight q of rows to be paid. If a rank-k bank covering it is acquired, every true mask-zero word is good on all of R, because some combination in U certifies each slice. Solve its exact quadratic basis masks by Walsh/Gauss count and actual coordinate self-reduction. True exact target (if in chart) necessarily has mask zero. Any found mask-zero odd word has at most Q<=q physical count-three rows. For N divisible by3, remove precisely 2Q/3 selected material bits from its true W=(N+2Q)/3; legal W=N/3, parity residual D<=2Q<=2q, all original physical checks. Under a fixed promise gap gamma and strict 2q<gamma N, this gives the same conditional promise solver when the cover bank is acquired. If no bank of the chosen cap found, no original NO conclusion. The algorithm does not claim to find an optimal paid subset of rows; the requested set is supplied/verified by actual acquisition.

## 3. Exact common-annihilator bank narrowing retaining ALL cover witnesses

There is a useful polynomial preliminary shrink independent of the small-rank search. For coverable requested rows write A_r=p_r+K_r where K_r=ker R_r in L' is its actual homogeneous direction space. Every A_r excludes zero. Let

L_all = span (union_(r in R) A_r).

This is mechanically computed by taking each verified anchor p_r and a basis of K_r, and Gaussian spanning their union (because K_r is precisely all differences of points of A_r). It is the smallest linear subspace containing EVERY possible requested-row witness, not the claimed smallest hitting subspace. Restricting the bank to L_all preserves all A_r exactly, so no requested cover witness lost. Every possible successful U inside L' can be replaced by the span of one chosen actual witness per requested row, contained in L_all and with dimension no larger. Thus the optimal hitting-bank dimension within L_all equals that within L' for those rows.

Let b'=dim L_all and h=b-b'. Since K_r⊂L_all for every requested row, restriction rank on the smaller bank is

c'_r = b'-dim K_r = c_r-h.

So the common shrink uniformly decreases each requested-row restriction rank by h without altering its actual affine witness dimension a_r or any coverage choice. This can aid the earlier dual-witness halving bound as well as reducing coefficient-space size. It may give h=0, and is not a general proof of small c. In dual terms this is annihilating the common space of functionals zero on every complete A_r.

For clarity a more local safe bank deletion test is also exact. Restrict current bank L' to the hyperplane ker phi for a nonzero linear functional phi. For a live coverable row, either:
* phi nonzero on K_r: every R_r image value can still be attained (adjust by K_r), so restriction rank and coverability unchanged;
* phi kills K_r and phi(p_r)=0: A_r entirely retained, restriction rank drops one;
* phi kills K_r and phi(p_r)=1: A_r entirely lost, restriction rank drops one but row no longer coverable.

These are actual Gaussian tests, useful for measured selective bank shrink with explicit paid lost-row accounting. They are not a promise of finding a hyperplane decreasing many ranks without losses. Arbitrary successive safe deletions keep witness tests current; no original exact targets excluded merely by reducing the candidate set of masks.

## 4. Strict actual N45 optimum rank-ten bank before private elimination

Reuse the independently verified full raw N45 grid inventory of three 3-by-3 copies and nine private equality-filler pairs, with 13-dimensional complete odd chart. Here we deliberately use the FULL raw chart before canonical private filler recourse to illustrate high codimension and small affine witness dimension.

As proved, core repeated odd grid uses four independent bits u,v,w,z; the nine independent private bits y_j with partner z_j=1+x_j+y_j form its remaining chart. There are six distinct core row/column defect functions (shared across three copies) and nine distinct filler type defect functions

F_j=x_j y_j,

because the actual filler row is (x_j,y_j,z_j) with odd count. Each F_j represents all three physical filler rows of its group. The six live core functions span dimension five, and the F_j are linearly independent modulo the core span: each depends nontrivially on a different private y_j, and core functions depend only on the four grid variables. Hence b=14 full actual defect-span dimension. This matches root's independent exhaustive actual coefficient replay over all8192 full odd chart points.

Root's independent exact restriction-rank replay also found c_r=13 for every one of the18 physical core rows and c_r=14 for every one of the27 physical filler rows (equivalently the six/nine distinct functions). All nonempty witness affine spaces of the full bank thus have dimension at most one: precisely a_r=1 for core, zero for filler. This is an actual high-restriction-rank and tiny-affine-witness control, not an assumed generic class. These finite rank values were measured by the independent actual truth-table restriction calculation; we rely on that verified finite control (not an asymptotic theorem). They also exceed the universal full-span lower previously proved.

For a filler row j, c=b implies its witness system has at most one solution. It is nonempty (F_j itself is a witness), so A_j={F_j}. Every full span-cover bank must contain each of those nine actual independent F_j. Moreover any actual core row-cover witness belongs solely to the core polynomial span. To see this write its unique decomposition as core polynomial plus a binary linear combination sum_j alpha_j F_j. The actual all-ones CORE grid lies in the occupied slice of every core row, and on that slice all nine private y_j are completely arbitrary (the full raw chart has those independent bits); every x_j=1 there, so F_j=y_j. If the restriction of this mask is identically one on the core occupied slice, its values in particular cannot vary with any of those private y_j at the allones core. Hence all alpha_j=0. The nonzero core witness is independent of the nine-dimensional filler span. Thus every bank covering the entire FULL raw N45 row list has dimension at least ten.

Conversely the nine F_j together with the actual rank-four parity polynomial

P_core=1+u+v+w+z+uz+wv

span a bank of dimension ten and cover every original row: F_j certifies its three filler rows, and P_core equals one on every occupied row or column core slice, by the previously proved exact grid parity indicator. Hence the exact optimum FULL span-cover bank dimension is TEN, with no enumeration of candidate subspaces needed for this analytical conclusion after the true measured restriction ranks. The low-a branch algorithm would acquire it completely with cap k=10 and at most binary branching per step (filler witnesses uniquely forced), even though c is 13 or14. This is a genuine parameter contrast, not a claim that solving N45 needs ten masks: the safe private filler recourse changes the chart and then one rank-four mask suffices, as previously proved. It illustrates both exact selective bank search and the importance of choosing the actual chart first.

All original physical word/row counts for this lowgirth control (N45, nullity13, 384 exact words) are the already independently verified data. No new optimization run or tuned stock. No inference that growing highgirth graphs have such tiny witness affine dimension or comparator rank.

## 5. Scope

The exact quotient-coset branching addresses actual acquisition of a selective subspace hitting required true mask-witness affine flats when their dimensions and a comparator rank are measured favorable. It complements dual halving using small restriction codimension. It is not a general algorithm proving either parameter small; high codimension alone says nothing about small comparator (and a large bank dimension could still make affine witness dimension large). Safe common-annihilator/delete tests preserve actual witness truth but make no generic simplification promise. All accepted words are verified original integer-row/native legal outputs. No general NP inclusion asserted.