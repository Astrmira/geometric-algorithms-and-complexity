# Four strictly convex sites: global Delaunay pruning has unbounded residual length cost

The main monograph proves a finite coefficient for strict-convex unrestricted-to-plane residual Euclidean length (19-length.tex), and that C=U for at most five sites (19-length-cases.tex). This note does not contradict or improve that coefficient. It identifies a distinct obstruction: insisting on the edges of the **global Delaunay graph of the whole stock** can make the residual optimum arbitrarily worse even on four strictly convex sites with all distances distinct, despite C=U. In particular a simple universal “short improving Delaunay helper” lemma cannot replace the existing multiscale insertion.

## Exact family

For real H≥8 put x=2/3, y=3/4 and

    a=(0,0),
    h=(H/(H²+1), 1/(H²+1)),
    b=(1,0),
    t=(x,−yH).

All four cyclically ordered triples (a,h,b), (a,h,t), (a,b,t), (h,b,t) have negative orientation. The signs follow respectively from −h_y, −yH h_x−x h_y, −yH, and −yH(1−h_x)−h_y(1−x). Thus the cyclic order a,h,b,t is strictly convex.

The six distances are strictly increasing in the following order:

    |ah| < |hb| < |ab|=1 < |bt| < |at| < |ht|.

The first three follow from h_x=H/(H²+1), |h|²=1/(H²+1); in fact |hb|²=1−(2H−1)/(H²+1). The next comparisons use |bt|²=(1−x)²+y²H²>1, x>1/2, and |ht|²−|at|²=|h|²−2h·t>0 because h·t=H(x−y)/(H²+1)<0.

Consequently the unique nearest labels to a,h,b,t are respectively h,a,h,b. The exact forced-edge set is F={ah,hb,bt}, all on the convex rim. Let W0 be its total Euclidean length. Every ordered row except a→t is already served by F:

- At a, h directly serves h and improves the target b; it fails on t since |ht|>|at|.
- At h, a and b serve themselves; b improves t because it is t's nearest label.
- At b, h improves a, while h and t are direct purchases.
- At t, b improves both a and h and serves itself, since its distances to a,h are ≤1 while t's distances to a,h exceed 1.

For a→t, precisely b and t are possible improving helpers (besides the source's already-failing h). Thus one extra edge ab or at is necessary. The edge ab has length 1, whereas at has length sqrt(4/9+9H²/16)>1. The set F+ab has no crossing. In the usual all-ordered strict navigation residual-cost model,

    U−W0=C−W0=1.

## No weak Delaunay edge ab

Invert about a=0, writing z*=z/||z||². We have

    h*=(H,1), b*=(1,0), t*=(x,−yH)/(x²+y²H²).

The following positive coefficients express b* in the strict interior of the triangle with vertices 0,h*,t*:

    b*=α h* + β t*,
    α = yH/(yH²+x),
    β = (x²+y²H²)/(yH²+x),
    1−α−β >0,

because y(1−y)H²−yH+x(1−x)>0 for H≥8 (indeed H≥4 suffices for this last inequality). A disk through a and b with center c must satisfy c·b*=1/2; if its interior were empty, c·h*≤1/2 and c·t*≤1/2. The displayed strict convex combination would give c·b*≤(α+β)/2<1/2, contradiction. Hence ab is not even a weak Delaunay edge. The nondegenerate convex quadrilateral has the other diagonal ht as its unique Delaunay diagonal. In particular its only Delaunay neighbors of a are h,t.

If all chosen edges are restricted to this full-stock Delaunay graph, the still-unpaid a→t row must be serviced by buying at. F+at is the rim, hence legal. The exact Delaunay-restricted optimum D therefore satisfies

    (D−W0)/(U−W0) = sqrt(4/9+9H²/16) → ∞.

The ratio is unbounded already with four labels, the smallest possible number since a three-point noncollinear convex stock has all pair edges on its Delaunay rim. The family also obstructs any edge pruning to a subgraph of the full Delaunay graph (if that subgraph has a feasible solution at all), or any universal constant bounding the length of an improving Delaunay neighbor by that of an improving arbitrary neighbor.

The **total** cost ratio D/U for this family instead tends to 2: W0 is dominated by the long forced bt edge; no unbounded total-cost claim is made. The main monograph uses Delaunay triangulations of local groups, not this global-only candidate restriction. All strict inequalities persist on an open neighborhood of each member.

## Independent exact replay

The supplied BigInt replay scales the four rational points by 12(H²+1) into integers, checks all six distances distinct and all four orientations, derives the exact nearest edges, tests all 12 ordered rows, replays all 64 edge masks, checks the inversion coefficients by exact integer cross multiplication, and independently checks both triangulations via signed incircle determinants. Nine H values include 8, 9, 10, 16, 100, 10000, 2^32, 2^128, and 2^512; all have exactly six feasible unrestricted masks, four feasible plane masks and two feasible Delaunay-restricted masks. There are 6,912 direct row-mask checks and no floating distance comparisons. The analytic formula holds for every real H≥8, not only the integer replay banks.