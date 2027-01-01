# Shallow-rich sphere contacts: a linear incidence/net bound even with interior blockers and arbitrary common circles

## Theorem

Let P be N distinct points in ordinary R³. Let E be the full boundary label set of an ordinary real sphere, with no assumption of emptiness: it may contain at most b other P labels in its strict ball interior. Consider ANY finite bank of such witnesses with |E|>=h, where

    h² >= 128 N (b+1).                                             (1)

Distinct witnesses with same boundary set may be deduplicated (choose any admissible witness). Define for each boundary E its dominant-circle size c(E)=max{|E intersect C|: C an ordinary circle}. Let d(E)=|E|−c(E). Since all labels in E lie on a sphere, no three are collinear; maximum attained by a circle through some three labels. Then:
- Total size of all boundary sets with c(E)<|E|/2, plus total residues d(E) of all remaining sets, is O(N), with absolute constant.
- Deduplicate the actual dominant-circle label sets for those with c(E)>=|E|/2. Their total size is O(N) as well.
- For any integer k>=h, there is a strong hitting set of size O(N/k) for ALL actual ordinary-ball queries containing >=k labels of at least one boundary parent in the bank. The query need not lie inside the boundary, need not be shallow itself, and can be open/closed with arbitrary radius or center. Just its actual overlap with such a parent is required.

In particular at threshold k~N^(2/3), an attempt to get full logarithmic net hardness entirely from rich-parent contacts must allow b=Omega(N^(1/3)) strict interior blockers per parent (or abandon the rich-contact explanation). Empty parents and sparse blockers cannot suffice. This is not an arbitrary-ball upper bound, and at h≈ln N it gives no nontrivial restriction; the free C1/C2/C3 problems remain open. The order N/k is natural (disjoint rich circles already require it).

This generalizes the square-root empty-contact architecture obstruction331 to nonempty, shallow contacts, including arbitrarily many spheres sharing one rich circle. Key new mechanism is sampling on true contact points with spread-dependent probability, separating common circle cores from off-circle residue rather than imposing generic-position.

## 1. Prior input: empty contact incidence bound

Use the exact elementary bound proved in331: for a finite sample Q of n distinct actual points, any family of distinct h'-rich FULL boundary sets of true empty spheres (no Q in open interiors) has sum of sizes <=8n/(1−2n/(h'^2)) if h'^2>2n. In particular if h'^2>=4n, total <=16n. It holds with degeneracies and both cyclic/noncyclic exposed contact faces. Its proof lifts points to paraboloid, counts pairwise cyclic overlaps<=2, and noncyclic ridge overlap budget <=6 times facet vertices, then Cauchy. We only need the noncyclic subfamily. Older ordinary empty-sphere incidence results (including Edelsbrunner–Sharir, 1991, discussed in332) are recognized antecedents; no priority claim for empty-sphere bounds.

## 2. Sample and preserve enough noncyclic contacts

Let p=1/[2(b+1)]<=1/2. From (1) and h<=N,

    p h² >=64 N,  p h>=64N/h>=64.                                 (2)

Sample independent Bernoulli p labels of P, giving actual Q. Fix a parent E of size m>=h and strict interior blocker set J disjoint E, |J|<=b. Write X=|Q intersect E|. By standard Chernoff (or variance bound with pm>=64), with absolute probability >=1/2,
       pm/2 <= X <=2pm.
No blocker retained with probability >=1−p b>=1/2 by union bound. Count labels from P\(E union J) as Y. It is independent of X, detailed E sample and blocker event, has expectation <=pN, so Y<=2pN with probability >=1/2 by Markov.

Conditional on X=t in the prescribed interval, sampled contacts form a uniform t-subset of E. Randomly order them (only for analysis). The first three determine their unique circle C_0; no three on a real sphere can be collinear. Since |E intersect C_0|<=c(E)=m−d, probability all remaining t−3 contacts lie on that circle is at most
    (1−d/m)^(t−3) <= exp(−d(t−3)/m).
Therefore probability sampled boundary is noncyclic (hence contains four affinely independent original points) is at least
    1−exp(−d(t−3)/m) >= c_0 min(1,p d),                            (3)
for absolute c_0>0, because t>=pm/2 and pm>=64 imply t−3>=pm/4. This also holds d=0 with zero RHS. No independence between sample count and cyclicity asserted; (3) is conditional on each allowed t. Noncollinear sphere contacts necessarily lie on a circle iff coplanar; thus noncyclic means four noncoplanar actual points, not merely different circles chosen by algorithm.

On simultaneous event count in interval, sampled boundary noncyclic, no interior blockers, Y<=2pN, the same actual parent sphere is an empty-sphere parent for Q with FULL contact set Q intersect E. It has at least pm/2>=ph/2 labels, and total sample n=|Q|=X+Y<=4pN. In particular its expected contribution counted only on this event is
    E[X 1_event] >= c p m min(1,p d(E)),                            (4)
by conditioning on X, (3), the independent blocker/outside events, and X>=pm/2.

This is why large common circles are not a fatal collision: we charge only the probability of four noncoplanar retained contacts and weight every rare off-circle residue accordingly. We do not assert all parent spheres survive as distinct empty sample contacts.

## 3. Sum via actual distinct empty sample spheres

For EACH realized Q, consider all original witnesses satisfying the event of §2. Their sampled parent contact sets are distinct: if two coincide and are noncyclic, they share four affinely independent original 3D points, which determine a unique sphere. Such witnesses would be the same actual sphere and hence same full original E, already deduplicated. Thus on |Q|<=4pN we can apply prior empty bound to their sampled noncyclic contacts. The common integer minimum sampled size h'=ceil(ph/2)>=3 satisfies
     h'^2 >= p² h²/4 >=16pN >=4|Q|,
so their total incidence is at most16|Q|<=64pN for each sample. On |Q|>4pN no selected event exists (it implied the sample bound). Take expectation, sum (4) over all original parents, and divide by p:

     sum_E |E| min(1,p d(E)) <= C N.                               (5)

This inequality quantifies spread and is slightly stronger than the claimed incidence decomposition. It is true for every selected bank, with number of witnesses unrestricted (only finite); all actual geometric constraints used only on realized sample. No assumption of pairwise low codegree among original shallow contacts.

If c(E)<m/2 then d(E)>m/2 and pd>=pm/2>=32, so its entire m is charged in (5). For all other E, d(E) itself is bounded by m min(1,pd): if pd>=1 use d<=m, else m p d>=d because pm>=64. Thus total of whole non-dominant parents plus off-circle residues of dominant parents is O(N). This proves first assertion, including d=0 cyclic parents.

## 4. Dominant circle dictionary

For each dominant E choose one maximizing circle C. Its FULL P-label set on C is exactly E intersect C, since C lies on witness sphere and any P label on it is therefore on the sphere. Its size >=m/2>=h/2; deduplicate identical circle label sets. Distinct geometric circles share at most two points, and a circle with >=3 points is determined uniquely by them. Let these circles have incidence I_c, count m_c<=2I_c/h, and label degrees t_p. Then
    I_c²/N <= sum_p t_p² <= I_c + 2m_c(m_c−1)
                          <= I_c +8I_c²/h².
With h²>=128N, we obtain I_c<=N/(1−8N/h²)=O(N) (zero trivial). This circle estimate does NOT require the circles to be empty or any condition on blockers. It permits many original shallow spheres sharing the same rich circle, exactly the case not controlled by counting original total boundary incidence.

## 5. True strong net of linear order

Form a finite dictionary of actual label sets:
- each whole non-dominant E;
- each off-circle residue E\C of dominant E (skip empty);
- each deduplicated dominant circle contact set.
Total of dictionary cardinalities O(N) by §§3–4. Each set lies on an actual ordinary sphere (for circles choose any corresponding sphere).

For any ordinary query ball, its signed power on a fixed sphere reduces to an affine halfspace of original 3D points: subtract the fixed sphere equation to cancel ||x||². Thus its restriction to each dictionary set is an affine-halfspace trace, including open/closed/all/empty. Purchase known strong R³ halfspace nets at threshold ceil(k/2) in every dictionary set large enough (Matoušek–Seidel–Welzl, as341/331; precise primary Har-Peled et al. arXiv:1410.3154 Theorem2.1). Degenerate labels/closed endpoints handled by finite strictification as331. Price O(total dictionary mass/k)=O(N/k); all selected labels in P.

Every actual ball whose overlap with some E has >=k labels either meets a whole non-dominant dictionary set in >=k, or in dominant case splits those contacts between circle and its residue, one at least ceil(k/2). It is hit. The ball can contain any additional interior/other-parent labels; no containment assumption for entire query. This proves last assertion.

If k grows and we consider bank of parents with >=k boundary labels and blocker cap b satisfying k²>=128N(b+1), linear bound. Conversely if this contact-based architecture admits superlinear strong-net requirement at k, it cannot satisfy such b cap; in particular at k~N^(2/3), b not o(N^(1/3)). This necessary condition is specific to queries having >=k actual contact overlap with some shallow parent, not ordinary ball lower bounds in general.

## 6. Controls and scope

Native controls build rational actual spheres with a common large circle and individual off-circle contact points (boundary sets overlap in H labels, many blockers permitted), plus separated non-dominant rich spheres with three true latitudes. They compute exact signed powers for all original points, exact sampled noncoplanarity, no blockers and sample-size condition. For each realized sample check selected contact parents remain distinct and empty, incidence bound, and dominant circle/residue dictionary counts. This tests the nontrivial duplicate-circle mechanism with actual physical coordinates. Proof independent of sample empirical frequencies.

The theorem does not constrain high interior-overlap arbitrary balls with no rich boundary parent. Nor does it settle C2's h≈log N rich-bank challenge. The new analytic tool is sampling-weighted off-circle spread (5), followed by circle dictionary compression; same contact retarget halfspace method as331 only AFTER original blocking issue has been removed.
