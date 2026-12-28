# Partial Cartan good root coordinates: local bad-incidence extension and fragmented-payment Moore obstruction

2026-12-28. Proof-only strengthening of all-Cartan highgirth dimension boundary. No new stock. Works for any verified metric, not only canonical diagonal frames. Its conclusions are necessary conditions on the metric certificate and its measured bad-material set, not actual target defect or general solver lower bounds.

Let A be the actual N×N proper square cubic incidence matrix, physical Berge girth g≥3, M=1+3(2^floor((g−2)/2)−1). As in the preceding proof, every nonzero real homogeneous physical kernel vector has support at least M: all supported materials have degree three, every touched row has at least two supported neighbors, and their incidence tree ball has the stated count.

Use the full real chart V=ker A or a verified homogeneous subspace V of dimension d. Let G be the actual material IDs selected good for a fixed SPD Cartan metric; B denotes the complementary IDs, and G0=|G|, B0=|B|. The finite good-root closure and classical reduced classification from the preceding proof give m nonzero coordinate functionals on the good normal span, m≥t=rank of good readouts on V, such that every good readout is supported on at most c coordinates, c=8 always or c=2 when every irreducible good component is classical. The actual good evaluation vectors g_1,…,g_m on G are therefore nonzero, and arise as restrictions to G of vectors of V (extend the coordinate functional to the entire normal space).

## 1. Partition actual bad labels by shared physical row

Consider the incidence graph induced on bad materials and all actual rows touching at least one bad material, retaining bad-to-row incidences. Its connected components partition bad materials into sets B_C and their touched rows into disjoint sets R_C. Let b_C=|B_C| and let H_C⊆G be the good material IDs appearing in any row of R_C, h_C=|H_C|. For each component, b_C bad materials provide 3b_C incidences, hence |R_C|≤3b_C. Each touched row contains at most two good labels, so h_C≤6b_C. Also
 Σ_C h_C ≤ 3G0.
Indeed each good material can be adjacent to a component only through one of its three actual rows; a row is in exactly one bad component. These counts are of distinct actual IDs, not quotient labels.

## 2. Replace unrestricted extension by a componentwise sparse extension

For any of the good evaluation vectors g_j, the equation on bad coordinates of component C is
 A[R_C,B_C] z_C = − A[R_C,G] g_j.
It is consistent because g_j is the restriction of a genuine vector in V⊆ker A. Fix a rational linear right inverse on the column image of each actual component matrix, by ordinary Gaussian elimination, so that it returns zero on right-hand side zero. Select the associated solution z_C. This selection is linear; if g_j vanishes on H_C it gives z_C=0. Assemble the original g_j on G and these selected z_C on B. All rows in each R_C satisfy the homogeneous equation. Rows touching only good labels continue to do so, as the good values have not changed. The assembled vector is thus in the actual full real kernel and nonzero because g_j is. For a restricted V it is not necessary that this new vector lie in V: the physical Moore bound applies to the full kernel.

Each good material occurs in at most c coordinate supports, so each H_C meets the support of at most c h_C of the m vectors. Only these vectors can be nonzero in B_C, and each can contribute at most b_C there. Sum physical support sizes and invoke Moore for each nonzero assembled vector:
 m M ≤ c G0 + c Σ_C b_C h_C.
Consequences, with b_max=max_C b_C (zero if no bad components):
 m M ≤ c G0 + 6c Σ_C b_C²,
 m M ≤ c G0(1+3 b_max).
These can be informative even when total B0≫M, unlike the earlier bound m(M−B0)≤cG0.

## 3. Exact rank loss localized to large bad components

The kernel of restricting the chart V to good labels consists of vectors in V supported only on B. In the full kernel such vectors split into the disjoint bad components, since actual row sets R_C are disjoint. Their space is the direct sum of homogeneous kernels of A[R_C,B_C], extended by zero. Write ν_C=dim ker A[R_C,B_C], mechanically computable. Consequently
 d−t = Σ_C ν_C for the full chart,
 d−t ≤ Σ_C ν_C for any restricted chart.
If b_C<M, a nonzero such vector extended by zero would violate the actual Moore support bound, so ν_C=0. In particular if ALL bad components have b_C<M, then t=d even if there are linearly many bad materials across many components. Combining m≥t and §2 gives the sharper necessary conditions
 (d−Σ_C ν_C) M ≤ cG0 + cΣ_C b_C h_C,
 (d−Σ_C ν_C) M ≤ cG0(1+3 b_max).
In the all-small-component case these have d, not d−B0, on the left. The previous full Cartan all-good bound is recovered when no bad sets occur (c=2 for connected full nonzero rank>8). For arbitrary components the ν_C term correctly retains localized private homogeneous directions. All incidence and rank quantities are actual and mechanically checkable. No small component distribution, metric existence, or universal rank bound follows.

This argument uses the classical root coordinate classification only for the verified good span and the independent physical Moore bound for arbitrary real homogeneous vectors. It extends the metric obstruction to fragmented errors, rather than making an unjustified assumption that total bad count itself is small.
