# Exact necessary-condition coverage on the D32772 double-insertion domain

This is a partial global exclusion for the fixed retained fourteen-site core obtained by deleting labels 2 and 15 (mask 32772) from the real thirteen-hole sixteen-site seed. It reuses the independently checkable single-position lifted LP/QP results and explicit near-coalescence box. It proves many Cartesian position regions cannot give a true sixteen-site stock with no safe five. **It does not exclude the whole core and does not settle H(16,3).**

## 1. Reduce to pairs of position boxes

Any no-safe-five sixteen-site stock P∪{x,y} would restrict to no-safe-five stocks P∪{x} and P∪{y}: an exact safe five in a restriction remains safe after adding other sites, since a triple trace on the larger set restricts to the same true triple on the smaller set. Thus both candidate new positions must satisfy the exact single-insertion OR formula.

The earlier exact tree and its lifted physical pruning yield 743 closed fine boxes covering all positions not interval-excluded, of which 354 are entirely impossible by the proved single-position tests (352 LP-infeasible, two additional physical-empty). Of the remaining 389 boxes, 388 have a real distinct GP no-safe-five fifteen-stock witness, and one is unknown, conservatively retained. Each candidate pair must therefore belong to some unordered product of the 389 retained boxes, permitting i=j; the order of the two new labels may be exchanged. There are 75855 such products. Fine boxes share closed faces; overlap does not invalidate coverage. This is a finite index count, not a volume or probabilistic statement.

The coarse 160 live boxes of width at most 500000000 contain every fine-live box by exact path prefix (verified). They are used only to accelerate pair proof. The exact fine tree is the authoritative cover of the full single-position domain, including its exterior pure-ball clause. All geometry and box endpoints use literal integer or rational comparisons.

## 2. Independent one-insertion upper catalogue

For each true old trace T of cardinality 1,2,3, let I(T,X) mean that at least one strict In literal is possible somewhere in box X, and O(T,X) similarly for an Out literal. Each literal is tested by exact extrema of its compatible sphere distance (minimum, maximum) or affine halfspace on X. This is an upper possibility test for an actual x that might satisfy the single-prefix condition; it does not assert all possible literals can co-occur.

For any true exact triple on P plus x∈X,y∈Y:
* An old triple T with zero new labels requires O(T,X) and O(T,Y).
* An old pair T plus x requires I(T,X) and O(T,Y); plus y is symmetric.
* An old singleton T plus both x,y requires I(T,X) and I(T,Y).

These statements follow by restricting the same actual strict ball witness to each one-insertion substock. In particular the two requirements are necessary but need not have one common center. Let E⁺ be the complete union of all allowed triples under these tests. If some five-set contains no triple of E⁺, it is safe in the actual augmented stock for **every** pair of admissible points in the product. We enumerate all five-sets and stop at the first such literal witness. No positive E⁺ trace is declared actually realizable.

The 160 coarse boxes have 12880 unordered products; 5276 products are excluded by this test. The remaining coarse products are expanded to their fine descendants, skipping those containing an already impossible single position box. At this step the direct fine tests exclude an additional 32292 products, and 41316 subproducts of previously unresolved coarse products are skipped using the single-position impossibility results. This leaves exactly 14762 unordered fine products. Combined with single-position exclusion, 61093 of the 75855 products between the retained 389 fine boxes are already eliminated (including those eliminated via their coarse parent). Every comparison is reproducible from the stored tree and the exact single-insertion machinery.

Use the independently proved explicit local cube centered at m=(-3097293241,-4929849221,6336661075) of radius 500000000 raw units. Among fine products still remaining, 630 have both component boxes wholly contained in that cube (integer rational containment checked); all are excluded by the earlier exact six-direction-face proof. The second earlier ordinary explicit cube in the same core is also included in the containment test but covers zero entire fine boxes at this scale. This leaves 14132 candidate products.

## 3. Physically conditioned literal possibilities

The preceding upper catalogue uses all positions in each box even if they cannot satisfy their single-prefix condition. We can strengthen it without any common-center assumption. For each fine box, enumerate its terminal strict affine-lift branches of the single-insertion formula, with the exact physical zero test of the previously frozen 4D lift/QP package. Keep only branches whose weak polytope contains a point on the physical paraboloid satisfying all relevant strict branch literals. For an additional candidate strict sphere/halfspace literal ℓ, insert its affine row into a retained branch, clip by the weak closure, test strict feasibility and the same exact physical zero criterion. If every such branch fails, ℓ is impossible at any admissible physical point in the box. If some branch succeeds, ℓ really is possible for a physical point satisfying the no-safe-five single-prefix formula. The zero extrema are tested against the strict selected rows exactly, as in the previous theorem. All physical branch sets lie inside the original box; no off-paraboloid affine point is called physical.

When a box's branch enumeration reaches its cap, use the original independent upper In/Out possibilities without asserting their exactness. All other boxes' conditioned literal tests are exact. This preserves an upper catalogue after joining two boxes, regardless of the unknown one-position box. The same three necessary restriction conditions remain valid with I and O strengthened by conditioning. In/out possibilities conditioned on each box remain independent: this still does not assert a common three-dimensional center for two new sites.

Across the 389 boxes the checker performs 862 nontrivial physicality branch calls when conditioning the literals; no KKT solve happened to be necessary in these cases (the convex extrema sign cases suffice). It then excludes another 4469 of the 14132 products by a safe five in the conditioned upper triple inventory. Exactly 9663 fine products remain at this frozen stage. The 389 admitted-box literal inventories and the complete remaining product list are saved in compact shards. These counts are independently reproducible from the explicit retained core and the earlier tree and physical proof. They are not a full-space exclusion.

## 4. Scope and replay

The product reduction needs only actual distinct sites; no coincidence is treated as an ordinary sixteen-distinct-site stock. Strict witness preservation would also allow a future complete global proof to restrict to full-stock GP pairs, with degenerate distinct candidates then excluded by an arbitrarily small generic perturbation of the two new sites while holding the GP old stock fixed. None of the current remaining pairs is assumed feasible or infeasible just because a conservative catalogue or relaxation did or did not cover it.

The master replay deliberately reuses three already archived source packages:
- exact joint two-insertion replay.js copied as joint-replay.js (its full-size1..3 old inventory is required here);
- single global insertion verifier copied as single-replay.js;
- D32772 single-lift tree/LP/QP package (root.json, coarse-live.json, lp-results.json, physical-chunk-0..11.json, lift-lp.js, physical-qp.js).
It also reuses the explicit-local-boxes package's normalized-root.json and ordinary-inputs.json as the actual two local cube inputs. Put the present pair source files, summaries, remaining-product shards and conditioned rows alongside those named files, and run `node replay.js`. The replay reconstructs the exact independent/conditioned possibility inventories and finite pair accounting; it checks the stored summary and remaining lists. It does not rely on a prior numerical sampling or on any unarchived search.
