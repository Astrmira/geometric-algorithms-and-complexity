# Higher-rank proof packets: actual cheapest-response basis, exact bottleneck rank filtration, and factor-r support compression

NAV, 2026-12-27. Complements the exact rank-one packet two-response theorem. For higher normal cut rank, a small constant list of scalar responses cannot in general cover all exterior normal directions exactly. This is a controlled approximate compression of genuine direct field-proof support costs; it does not assume that ranks or local proof computations are small on all native instances.

## 1. Actual local response space and priced basis acquisition

The current proof bank has normal columns v_i, augmented scalars b_i, and nonnegative prices p_i in rational arithmetic; the coefficient field is F. A separator is c with sum c_i v_i=0 and sum c_i b_i !=0. Its current-bank price is sum_{i:c_i!=0} p_i. Initially each column is one actual physical owner. Every later option has a stored original coefficient expansion and bank price upper-bounding the physical support price.

Fix ANY packet S of the current bank, and its actual normal cut interface

    W=span(v_i:i in S) intersect span(v_i:i not in S).

An allowable local partial coefficient vector on S is any c_S whose normal sum u=sum_{i in S}c_i v_i lies in W. Set its actual response vector z(c_S)=(u, sum_{i in S}c_i b_i) in W direct-sum F. All such response vectors form a linear subspace L (image of a linear inverse-image subspace), of dimension r<=dim W+1. A local witness cost is its actual current-bank support price. For any z in L, let cost(z) be the minimum such local price attaining z, including cost(0)=0.

Greedily build independent response vectors z_1,...,z_r with actual witnesses c^(j) and prices q_j: at each step choose a minimum-price local partial coefficient vector whose response lies OUTSIDE the linear span of the previously chosen responses. If none, stop. Only response image independence is tested, not independence of an arbitrary hidden target. The prices are nondecreasing, since the feasible outside-span sets shrink. The minima exist whenever feasible: there are finitely many possible supports and hence possible prices, even over an infinite field. After r iterations the vectors form a basis of L.

There is a self-contained exact bounded-packet oracle. For each allowed subset T of S, compute by Gaussian elimination the solution space of coefficient vectors supported in T whose normal sum lies in W. Compute its response image in W direct-sum F. If that image is not contained in the currently chosen response span, at least one basis direction of this solution space has response outside; use that actual coefficient vector as witness. The best allowable subset by sum of its prices yields the minimum actual price of a local response outside the span: any true optimizing vector is considered at its own actual support, and any feasible allowed subset returns an actual vector supported inside, of no greater price. In particular the winning actual witness has the optimal price, regardless of zero coordinates or ties. This costs 2^{|S|} times polynomial field operations per greedy query, with at most r such queries. No field-cardinality enumeration, no extra nonlinear optimization, no hidden support. A supplied or independently certified oracle for the same local question can replace support enumeration for large packets. Unlike the rank-one theorem, no cheap local oracle on arbitrary large packets is asserted.

**Exact bottleneck filtration.** For every threshold C>=0 define L_C as the span of all local response vectors attainable with price <=C. Then

    span{z_j:q_j<=C} = L_C.

One inclusion is immediate from each stored actual witness. For the other, if some response of price <=C lies outside that chosen prefix span, the next greedy minimum outside the span would have price <=C, contradiction to stopping or the first price >C. In particular any actual response vector of price C is in the span of the selected basis directions costing <=C. In this fixed basis its required nonzero coordinates use only those directions; the minimum threshold at which the vector belongs to the span is exactly its maximum used basis price (zero response handled separately). This threshold is an exact mechanically compressed bottleneck lower bound on the original minimum support price of the response, not necessarily the same as that support price.

## 2. Higher-rank packet compression and exact approximation factor

Replace the entire packet S by the r new option columns z_j=(u_j,response_j), with exact stored local coefficient witnesses c^(j) and bank prices q_j. Keep the exterior bank unchanged. The local records are ACTUAL combinations of the removed columns, not freely invented normal directions. For r=0 the packet has no useful response and is removed.

For any original global separator, its partial normal sum on S is in W, since its exterior cancels that sum. Its actual local response z therefore belongs to L. If its packet support price is C, write z as a linear combination of the chosen basis vectors whose prices are <=C by the filtration theorem. When z=0 use the empty combination. Otherwise at most dim L_C<=r basis vectors are needed. The normal sum AND augmented response of the packet are preserved exactly, not merely its direction or nonzero status. Its option price is no greater than

    sum_{j:q_j<=C and used} q_j <= (dim L_C) C <= r C.

This replaces the packet with no change in any global normal or augmented equality. If a response is represented by multiple basis options, their coefficient witnesses may overlap; the bank pays each used option's price, which is conservative.

Conversely, ANY separator in the compressed bank expands by linear combination of its selected local witnesses and all exterior coefficients into an actual true original-bank separator. The actual old support is contained in the union of the selected option supports plus untouched support. Its old price is at most the new bank price, counting each old owner once; cancellations only help. Thus for the minima M_old and M_new (infinity allowed):

    M_old <= M_new <= max(1,r) M_old.

Existence is preserved exactly. For M_old=0, an actual zero-price separator expands from zero-price options and equality holds. The stronger additive inequality for any comparator proof of total old price C_total with local packet price C_S is

    new price <= C_total + (max(1,r)-1) C_S,

or use dim L_{C_S} and the actual sum of basis prices for that response when known. For r=0 the response can be discarded and price cannot increase. The factor is an approximation in the true support objective; no approximation of normal equations or augmented response was made. The special exact rank-one two-response method is strictly stronger when applicable, and may be interleaved as a factor-one reduction.

## 3. Disjoint one-shot packets versus iterative overlapping expansion banks

For pairwise disjoint packets S_j in the ORIGINAL/current bank, compute their interfaces with respect to that same precompression bank. Each partial normal response of any original comparator separator lies in its own actual interface, so replace all of them preserving their precise response vectors. Let r_j be their response ranks and C_j their disjoint original support prices in this comparator. The total new bank price is bounded by

    C_total + sum_j (max(1,r_j)-1) C_j <= R C_total,
    R=max(1,max_j r_j).

Thus a disjoint compression pays the MAXIMUM factor, not a product and not the sum of ranks, because physical packet owner prices are disjoint. In particular a tiny high-dimensional region need not multiply the full cost if a separate comparator bound on its actual price is known (not assumed here). The converse expansion gives a true old proof of price at most the new bank price. For a one-stage disjoint compression, exact optimization of the final bank returns a physical proof of cost <=R times the original physical optimum, and the exact final optimal bank price divided by R is a certified lower bound on the original optimum.

For ITERATED replacement, each current column carries an actual expansion into the original physical rows and a bank price upper-bounding its distinct-physical-owner support price. Composition preserves this invariant:

    physical_cost(sum_i z_i expansion_i) <= sum_{i:z_i!=0} current_price_i.

Indeed the actual physical support is contained in the union of used expansions. No assumption that their underlying original row sets are disjoint is made. Within a stage, options of one packet may overlap; across later stages, different current packets may even split previous option lists and overlap in physical expansion support. The correct comparison is therefore at each stage's CURRENT-BANK support objective. An exact rank-one replacement preserves its minimum. A higher-rank compression stage with factor R_h as above has

    M_h <= M_{h+1} <= R_h M_h.

If the stage packets are disjoint CURRENT-BANK column sets, use the maximum factor within that stage, even if their expansion supports overlap in original physical rows. Across stages multiply the factors: after H stages,

    M_0 <= M_H <= (product_h R_h) M_0.

This product is a safe conservative bound, not an assertion that original owner support remains disjoint across compression history. If a comparator sequence with actual current packet price portions is available, the per-stage additive inequality can give smaller certified total amplification; otherwise no improved accumulation is claimed. On expansion of a final minimum bank proof, its actual original physical price lies between M_0 and M_H. The compressed optimal bank price divided by the accumulated factor is a certified original lower bound; the expanded verified original proof supplies an actual upper bound. All original physical row owners are counted exactly once in this latter check. Intermediate option prices may overcount physical owners and should NOT be passed off as exact physical support costs.

This is compatible with the earlier physical congestion dual LP as an approximate support-price oracle: for a specified price vector, if the packet computations and final bank optimum are complete, the expanded proof has price at most the certified factor times the true minimum individual physical proof price. A returned proof cheaper than a desired price threshold is an exact separating support. A compressed minimum at least the threshold times the factor certifies no original proof cheaper than that threshold. Intermediate cases give only the stated bounds, not exact LP separation; an unsolved residual remains UNKNOWN. One can use the earlier actual support mixture/MW framework with this explicitly bounded approximate best response, but no new global conjecture that the factors or local records are favorable on all rows, profiles, or dual prices.

## 4. A precise boundary for the factor and scope

The factor r can be attained by this greedy response-basis rule, even though a different tie choice could be better. An abstract rational/field normal-bank control (not claimed to be a direct proper cubic raw inventory) is as follows. For any r>=2, a packet has normal columns e_1,...,e_r and z=e_1+...+e_r, augmented scalars all zero, all packet prices 1. The exterior has (normal -z, augmented 1) of price zero, and columns (e_i,0) each of price M>r. Then the ACTUAL normal interface is the entire r-dimensional normal space, as both sides span it. The response space of the packet is r-dimensional, augmented coordinate zero. If the fixed greedy tie rule selects e_1,...,e_r before z, the stored basis prices are all 1 and the discarded cheap z response requires ALL r basis vectors with nonzero coefficients (in every field, since each coordinate of z is one). The original separator uses the original packet column z and the exterior -z column, price 1; it is optimal because the only zero-price column has nonzero normal, so cannot alone separate. In the compressed bank any separator must use the exterior augmented-1 column with nonzero coefficient. If it uses no high-price exterior column, it must use all r retained basis directions to cancel its normal, cost r. Using a high-price exterior column costs >r. Hence compressed optimal price exactly r. This demonstrates the possible factor for the allowed greedy rule, not an intrinsic lower bound on all choices or additional options, and not a claim of hard native feasibility. It also emphasizes that preserving only a basis of affordable response directions preserves their SPAN but not their exact additive support cost.

Over any explicitly represented field these are exact arithmetic statements. For bounded packets the support-subset enumeration and image computation are finite and mechanical. For repeated rational higher-rank compression, the special original-minor normalization previously proved for rank-one cuts is not being implicitly imported; rational intermediate bit sizes must be accounted for or separately proved controlled. Over finite fields, polynomial-bit field arithmetic suffices. No universal bound on response rank, packet width/size, number of reductions, accumulated approximation factor, final bank size, or actual global robust NO gap is claimed. No new raw stock run.
