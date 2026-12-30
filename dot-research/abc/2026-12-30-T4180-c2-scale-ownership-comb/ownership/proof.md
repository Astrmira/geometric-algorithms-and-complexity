# Precision-free code for a locally dispersed cube by global light-edge ownership

This directly removes the coordinate-scale bit budget from one part of main note 103. It applies whenever a row has already furnished a local set of sufficiently dispersed markers. It is not a proof that every arbitrary row can furnish such a local stock.

## 1. Exact nested adjacent grids

For \(\sigma\in\{0,1,2\}^3\), use the nested grid whose scale-j cells are
\[
2^j\left(k+(-1)^j\sigma/3+[0,1)^3\right),\quad k\in\mathbb Z^3,\quad j\in\mathbb Z.
\]
Nesting holds exactly because the difference of the scale-j and scale-(j+1) shifts is \(2^j(-1)^j\sigma\), an integer multiple of the finer scale. The three possible boundary positions modulo \(2^j\) in a coordinate are spaced \(2^j/3\). Thus every closed ordinary coordinate cube of side D>0 lies inside a cell C of one of these 27 grids with \(3D<2^j\le6D\): choose such a scale with strict lower inequality, and in each coordinate choose a boundary family disjoint from that closed interval. At most one family meets it, since its length is less than \(2^j/3\). This choice avoids half-open boundary issues, including negative coordinates. Nothing depends on bits, position or spread. A cell may be specified by grid ID, scale, and its usual index vector.

## 2. Local dispersion implies scale ownership

Let P be the entire N-label stock. Every nonempty dyadic cell has a fixed distinguished heavy child of largest population in the whole stock (ties fixed deterministically). Any other nonempty child is light and has at most half the parent population; if two children tied at the maximum, each is still at most half. Along the infinite grid ancestor chain of any fixed actual label p there can therefore be at most \(\lfloor\log_2 N\rfloor\) light down-edges. This follows solely by monotone integer population along the chain. It does not require a finite common root; different grid trees may remain disconnected at all coarse scales.

Suppose a row has K marked labels inside an ordinary cube of side D, and every coordinate cube of side at most \(D/F^A\) contains at most \(\beta K\) of these marks, for fixed A and \(0\le\beta<1\). Choose adjacent grid and cell C as above. Descend from C specifically along its global heavy-child path for
\[
L=\lceil\log_2(6 F^A)\rceil+1=O_A(1+\log F)
\]
levels. Its terminal fine cell has side at most \(D/F^A\), hence contains at most \(\beta K\) marked labels. Discard these marks. Every remaining marked label p is in a different depth-L descendant, so its path from C crosses at least one **global light edge** within these L levels. Choose any desired fixed number at most \(K-\lfloor\beta K\rfloor\) of the remaining labels for coding.

Now condition on any one such selected actual label p. For a fixed grid, a candidate C is an ancestor at most L levels above one of the at most \(\lfloor\log_2 N\rfloor\) light edges of p. Hence
\[
\tag{1}
\#\{\text{possible normalization cells C given selected p}\}
\le 27L\lfloor\log_2 N\rfloor .
\]
If N=1 and K nonzero with β<1, the dispersion condition cannot hold at all for the single marked point; one may also use \(27L(1+\log_2 N)\) uniformly. Once C and grid ID are known, its physical position and scale are recovered exactly, and translation by its corner/center and division by side length give a common normalization chart for all rows using C.

No precision bound on any coordinate or physical scale entered (1). The proof works even with weights interpreted as multiplicities whose total is finite, using equal label weights for the stated N. Dispersion is needed only for the row's marked stock, not the entire data population in the cell. Global heavy paths deliberately use the latter.

## 3. Compatibility with the remaining projected-order proof

At fixed \(\beta\) sufficiently small (or even any fixed \(\beta<1\) with appropriately increased initial K) the selected subset retains a constant fraction of initial marks of each row. If the initial marks have at most \(\eta K\) in each reference overlap or thin projection strip, the selected bound worsens by at most a fixed factor \(K/K'\). One can first make the required η sufficiently small and choose K large. The fixed selected count preserves uniform-row sampling in the precision-free projected entropy theorem. If this downselection is made *before* the common projection/marker centers and robust heights are constructed, their full indicated assumptions simply apply to the new marked stock; do not assume an old centerpoint remains valid after removing arbitrary many colors.

For F a small positive power of n, (1) is polylogarithmic in n; even for unbounded physical spread the conditional entropy of this normalization part of the group code in note 103 is \(O(\log\log n)\). One may normalize a row's ball center/radius in that same cell, retaining the true geometry. Other group fields such as the selected direction, curvature code and thin-band slopes are separate problems.

The old local zoom procedure in note 103 was designed to find a cube with enough hits and no subcube at F smaller scale retaining too great a fraction. **Existence of that cube with enough marks without a bit-range bound is not automatic.** A lacunary comb row can peel one mark at a time across arbitrarily many nested scales. This theorem solves the coding of a found dispersed cube, not the existence of one for every row. A complete precision-free incidence theorem must separately handle rows failing dispersion or supply an alternative local model for them.

The previous exact shared-p lacunary ring example, where p occurs in arbitrarily many different scales, is not contradictory: ownership is required only for the lower bound on retained marks, not for every marked label. The common mark may lie on the global heavy path and be discarded; the surrounding exact ring marks give the dispersed local stock.

## 4. Independent exact controls

The replay uses actual rational point stocks containing dyadically rescaled rings around a shared center, with local scales many hundreds of bits apart, and independent multi-center clusters with arbitrary large/small rational coordinate scales. It implements the 27 explicit shifted nested grids, exact half-open containment and child indices for negative and positive coordinates, each whole-stock heavy path, retained marker light-edge certificates, and per-marker candidate counts. All operations are on actual rational coordinates. The replay covers six stocks, 438 actual labels, 51 dispersed cubes, 1,836 dispersion comparisons, 51 exact adjacent containments, 15,846 nested cells, 714 whole-stock heavy steps, 412 retained light-edge certificates, 438 per-marker candidate checks and 422 distinct light-edge checks, with scale exponent range up to 1,680. Its additional diameter-chain controls check 88 actual shrinks and 84 consecutive real radial ratios. The theorem follows from population halving and the adjacent-grid geometry, not from finite simulation.


## 5. A precision-free alternative when no large dispersed local stock exists

There is an elementary dichotomy for a row stock A of k distinct physical points, using diameter rather than an arbitrary grid origin. Fix a constant \(0<\beta<1\), an integer K≥2, and arbitrarily large F>2. Starting at \(A_0=A\), while \(|A_i|\ge K\), ask whether a subset \(A_{i+1}\subseteq A_i\) of at least \(\beta |A_i|\) labels has diameter at most \(\operatorname{diam}(A_i)/F\). If not, \(A_i\) is locally dispersed: it lies in a coordinate cube of side \(D_i=\operatorname{diam}(A_i)\), and any cube of side at most \(D_i/(\sqrt 3 F)\) contains fewer than \(\beta|A_i|\) of its labels. Thus the coding lemma applies after taking the required fixed marked subset (or its elementary uniform approximation for the cube family).

Otherwise repeat with such a subset. Its diameter strictly decreases and, since all points distinct and the previous stock size≥2, at least one point is removed. If the descent continues until its cardinality is less than K, then the number of shrink steps is greater than \(\ln(k/K)/\ln(1/\beta)\). This is from \(|A_l|\ge\beta^l k\), and does not require an upper bound on the physical shrink factor or a bound on the actual number of levels.

Choose as a common actual anchor p any point of the final nonempty subset (if necessary require cardinality at least one in selecting children). At every shrink step choose a discarded point \(q_i\in A_i\) at distance at least \(D_i/2\) from p: a diametral pair in A_i guarantees such a point, and the tiny child diameter excludes it from \(A_{i+1}\) since F>2. Its distance is at most \(D_i\). The resulting distinct radial labels have consecutive decreasing distance ratio at least \(F/2\). Consequently for k tending to infinity, either there exists a local subset of at least K labels with the above dispersion, or one can extract arbitrarily many (in particular any prescribed fixed marker count for sufficiently large k) **actual geometrically lacunary radial labels around another actual hit label**.

This identifies the remaining non-dispersed row case without pretending that gap alone supplies an angular window reduction: the companion C1 countercontrol T2405 demonstrates why arbitrary correlated direction precision prevents that deduction. Also this dichotomy by itself does not bound how many possible anchors different rows can choose at a shared marker. It is a structural reduction, not a low-codegree incidence count.
