# Compact exact covering disjunction from common metric-phase cells

The proof in theorem.md supplies a finite covering of every physically possible common reciprocal metric parameter by closed cells. The support cache records rigorous integer-millionth lower/upper intervals for each raw cut shift and every chosen joint normal of a direction's three angle coordinates, uniformly throughout each cell. This gives the following alternative to an exhaustive separate child for every parameter cell.

For a selected direction and normal, a single affine upper inequality W<=H covers every cell whose certified upper bound is <=H; a lower inequality W>=L covers every cell whose certified lower bound is >=L. The same holds for the two raw cut shifts. A package is one such inequality and the subset of cells it provably covers.

There is a cheap conditional package from angle-map monotonicity. Choose any rational relative direction w with counterclockwise angle a∈(0,pi) from (1,0), normalized by pi. It defines an exact threshold a with common outward rational enclosure [a_lo,a_hi], independent of the metric cell. In a cell reference u,r, rotate u by w using the rational complex product v=(u_x w_x-u_y w_y,u_x w_y+u_y w_x), so the exact rational angle calculations give T_r(phi,a) and T_{1/r}(phi,a). Pad by the uniform cell transfer error et of theorem.md. For either endpoint frame, an upper H covering its cell transfer value yields

    theta_0 >= a_lo OR theta_endpoint <= H,

because if the first inequality fails the actual middle aligned angle is smaller than a and the actual projective map is increasing. A lower L yields

    theta_0 <= a_hi OR theta_endpoint >= L.

These two-row packages cover precisely the collection of cells whose certified transfer bound is respectively <=H or >=L. All thresholds and transfer bounds are rounded outward with exact rational arithmetic.

Select any finite set of support and/or conditional packages. If their certified cell subsets cover **every parameter cell**, then the union of all their affine rows is a valid covering disjunction for every actual physical geometry in the complete angular chart. Indeed its actual cell belongs to some chosen package, and at least one row of that package holds. Repeated rows may be removed. The ordinary prefix partition of these rows remains exact. There is no need to remember which cell is actually occupied or to create one child per cell. This argument relies only on verified set coverage, not on how one selects packages.

The independent rows_cover routine validates package parameters, checks each exact cell subset and full union, and regenerates the sparse rational rows in listed order. data_exact regenerates all exact cell support/transfer bounds. A numerical candidate finder can select packages by greedy uncovered-cell gain; it only proposes violated rows and is not part of the proof. For reproducibility, checker must regenerate exact cell data (or compare its lossless cache) before using a package; no trust is placed in the numerical candidate scoring.

Our exploration with 64 cells,60 joint normals and65 relative thresholds found covering disjunctions for all 13 positive-margin open-leaf class2 LP points tested, using 4–9 rows. None scored higher than the existing branch heuristic on those same candidate points, so we made no performance or global-bound claim and did not replace existing proof trees. This is a standalone exact geometric all-cell-cover cut mechanism and an honest negative speed-heuristic pilot.
