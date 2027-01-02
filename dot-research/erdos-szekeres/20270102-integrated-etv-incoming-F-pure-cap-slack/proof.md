# Exact incoming-rank-capped F via true convex layers on arbitrary positive parents with pure cap slack

This extends the integrated ETV mixed-flag theorem by retaining the exact incoming coordinate Z, and establishes the same analytic capacity F as in the low-binary recurrence on a substantially broader geometric class.

Let p≥0,b≥1,K≥p+b+1 and 0≤z≤K−1 be integers. Let P be a positive GP parent stock (both coordinates strictly increasing together) with pure cup A≤p and **pure cap B≤b−1**. Replace arbitrary parents by tiny negative strict-cap clusters of size m_i=e_i+1≥1. Assume actual convex size≤K and Z=max_i(u_i+e_i)≤z, where u_i is its pure incoming positive cup rank. Its actual rotated cup≤b and actual Xcup≤p+1 automatically. Whole ordinary Xcap is omitted. The pure cap bound B≤b−1 concerns the entire parent stock, not only cloned labels.

**Theorem.** Under the applicable exact ETV capacities for induced parent subsets, the exact maximum number of final labels is the low-tree F function

    F(p,b,K,z)=1                        if z=0,
              =z+1                      if p=0,
              =1+sum_{j=1}^b G(p−1,j,min(z−1,K−j−1))
                                         otherwise.       (1)

Here G is the universal prefix-code capacity already proved. The upper applies in particular to arbitrary mixed ordered binary low/high positive parents, to arbitrary positive parents with min(p,b−1)≤2 by the established Baek ETV cases (with trivial zero axes handled directly), and to decomposable parents in Baek–Balko's sense. General positive parent geometry is conditional on the corresponding ETV instances. Actual low parents already attain this exact answer while respecting pure B≤b−1. The general case with singleton parents at pure B=b is NOT claimed. Nor is equality claimed when imposing the additional ordinary Xcap restriction.

## 1. Suffix layers of actual multiplicities, with precise incoming cap

For each open index t=0,...,K−1 define the parent substock

    Q_t={i:m_i≥K−t}.

This assigns every actual parent to exactly m_i consecutive final layers and counts its actual weight without padding or assuming it is maximal. Every m_i≤K by the local intra-leaf convex limit. If t<K−1, every label in Q_t has m_i≥2, so is cloned. For any pair i<j there, the **actual** fixed-endpoint convex bound in the negative-clone stock is H_ij+1+e_j≤K, since i is cloned. Membership gives e_j≥K−t−1. Hence H_ij≤t. Every polygon in Q_t shares an extreme pair of its parent labels and therefore has true convex size≤t for t≥1. At t=0 at most one label is possible. The final layer Q_(K−1)=P contains singleton parents as well; its pure ranks imply true convex size≤p+b−1≤K−2, so its required bound also holds.

For every i∈Q_t, the Z constraint gives

    u_i≤z−e_i≤z−K+t+1.

Thus a layer is empty if this right side is negative; otherwise its pure incoming cup maximum is at most p_t=min(p,z−K+t+1). Its pure cap maximum is at most b−1, inherited even in the final layer by the assumption on the entire parent stock.

Let E(r,q,t) be the ETV capacity from the earlier packet: at t≥1 it counts binary words of length t−1 with H≤r,V≤q if t−1≤r+q, otherwise C(r+q,r). Set E(r,q,t)=0 for r<0, and E(r,q,0)=1 for r≥0. The preceding inequalities prove

    total ≤ S(p,b,K,z)=sum_{t=0}^{K−1} E(p_t,b−1,t).    (2)

As in the earlier mixed-flag theorem, we use actual convex polygons, not a claim that their original split ranks are equal. The ETV input and its prior sources are exactly those identified in sector-all-clone-integrated-etv-mixed-parents, including the direct binary-word injection for mixed ordered parents.

## 2. Exact evaluation of the sum

It is useful to view E(r,q,t) as the number of downsets in the r-by-q rectangle whose bounding box has side sum≤t, with the empty downset included for t≥0. Indeed the number with exact nonempty box x,y is C(x+y−2,x−1): remove its mandatory first row and first column and identify the remaining ideal in (x−1)-by-(y−1). The cumulative box count equals the boundary-word formula for E by elementary hockey-stick (or Baek–Balko Lemma 9 in its nontrivial range, with the saturated/tiny cases immediate). For completeness, for t−1≤r+q the cumulative nonempty sum plus one satisfies the Pascal recurrence in r,q,t: split according to whether the final allowable boundary is hit, or equivalently sum rows to obtain 1+sum_{x=1}^{min(r,t−1)} C(x+min(q,t−x)−1,x). Separating x≤t−q and x>t−q and applying hockey-stick gives precisely the truncated binomial row; if t≥r+q all ideals are included. Cases r=0,q=0,t=0 follow directly.

In the sum (2) the empty ideal appears exactly z+1 times. A nonempty box x,y with 1≤x≤p,1≤y≤b−1 appears at those t satisfying both x+y≤t and K−1−z+x≤t. The number of such t in [0,K−1] is

    min(z+1−x,K−x−y)_+.

Consequently

    S=z+1+sum_{x=1}^p sum_{y=1}^{b−1}
                 C(x+y−2,x−1) min(z+1−x,K−x−y)_+.       (3)

Here a_+=max(a,0). For b=1 the sum is empty and S=z+1, as is F; p=0 also gives z+1. For z=0 every box term vanishes and S=1. For b≥2,p≥1,z≥1 put u=min(z−1,K−b−1)≥0. The increment in (3) from b−1 to b is

    sum_{r=0}^{p−1} C(r+b−2,r)(u+1−r)_+
      = sum_{s=0}^u sum_{r=0}^{min(p−1,s)} C(r+b−2,r)
      = sum_{s=0}^u C(min(p−1,s)+b−1,min(p−1,s))
      = G(p−1,b,u).

The equalities are integer double counting and hockey-stick, including u<p−1. This is exactly the recurrence of (1) in b; its base b=1 gives z+1 (also equal to 1+G(p−1,1,z−1)=z+1). Hence S=F.

## 3. Sharp rank-truncated physical construction

Take full ordinary low Pascal parents of pure A=p_0=min(p,z), B=q=b−1, with leaf paths stopping at an exhausted rank budget. For every leaf i write u_i for its number of R letters, and h_i its original maximum fixed-endpoint parent convex size from any earlier parent (zero for the first). The exact low-tree formula is h_i=q+u_i−k_i when its first R is preceded by k_i initial L letters. Choose

    m_i=min(z−u_i+1,K−h_i).

These are all at least one, since u_i≤z and h_i≤p_0+q≤K−2. They may include singleton flags. The Z constraint is immediate. For every i<j, H_ij+1[e_i>0]+e_j≤h_j+m_j≤K, and local cluster size≤K. The pure cap/cup budgets give the actual rotated and ordinary cup constraints. Thus this is a real feasible rational negative-clone stock.

For its suffix layers, membership is exactly u_i≤p_t and h_i≤t. To count them, let r=min(p_0,p_t) (if negative the layer is empty). If r=p_0, the full Pascal h histogram from the previous theorem gives E(r,q,t). If r<p_0, retain only the leaves with at most r R letters. The first leaf remains when r≥0. Group non-first leaves by d=q−k_i, 1≤d≤q, so their suffix has R budget p_0−1,L budget d. Since r<p_0, every retained suffix with r'≤r−1 must end at the L boundary; for each r' its count is C(r'+d−1,r'). Hence the number satisfying both r'≤r−1 and d+1+r'≤t is zero when either threshold is negative, otherwise C(min(r−1,t−d−1)+d,d) by hockey-stick. This is exactly the corresponding group count in the full Pascal tree of budgets r,q: when the r' cap is not exhausted its leaves end L and have that same count, and when the cap is included the total is C(r−1+d,d). Thus the retained h distribution agrees at every threshold with the smaller full Pascal bank. If r=0 only the first leaf remains, again exact. All layers attain E(r,q,t), and since p_t already incorporates z (p_t≤z), r=p_t when nonnegative. Therefore actual total is precisely S=F.

This proof provides a sharp nonrecursive-parent upper under the stated pure cap slack, without relying on the low-join state derivative optimization for the upper. It does not settle the general mixed join with B=b singleton sources, nor the unrestricted original sector. The independent native controls verify the geometric suffix layer identities, full rank-truncated histogram equalities, and the integer F evaluation.
