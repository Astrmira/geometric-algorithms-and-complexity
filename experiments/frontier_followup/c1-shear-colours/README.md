# Even finitely many independently inverted pencils cannot realize the shear

Fix any number r of colours. In the [correlated shear](../c1-deterministic-shear/README.md)
take $d$ sufficiently large depending on r. Put
$n=\lfloor d/100\rfloor$ and take any one block Z at depth
$50n-1$. Give each (label,group) identity **any** one of r
colours. For each colour independently allow one fixed invertible
Möbius transformation (a composition of similarities and sphere
inversions), finite on that colour's chosen sites in Z. Suppose
after the transformation each identity lies on its own line,
these lines within a colour all parallel or all through one
common point. One representative per leaf suffices. There is
no relation between different palettes, positions or orders.

**Impossible** for 3D balls giving the prescribed heavy tests.
In particular any bounded number of pencil families of this type
fails, even though the fibres may be curved and different
families may use different poles. This does not exclude arbitrary
skew lines, arbitrary circles or unrestricted embeddings.

## 1. A monochromatic walk grid

Use the [line-pencil proof](../c1-shear-pencil/README.md), with
the following selection replacing its first two sections.
By the finite Gallai–Witt theorem choose a constant B such that
every r-colouring of $[0,B]^2\cap\mathbb Z^2$ has a monochromatic
copy
$$
 (i,j)+w\big(\{0,1\}\times\{-60,\ldots,110\}\big)
$$
with integer $w\ge1$. For the lattice theorem see
[Alm, Theorem 1.1](https://arxiv.org/abs/1304.3154);
the finite box follows by compactness (take a stabilizing
subsequence on each centred box and translate boxes to the
positive quadrant). Negative dilations can be reversed here by
central symmetry.

Choose a constant $L>4r(B+1)^3+4$, and let
$$
 h_i=\lfloor d/2\rfloor+Li,\qquad g_j=\lfloor D_0/2\rfloor+nLj
 \quad(0\le i,j\le B).
$$
On the horizontal word put a single 1 at a uniform interior
position in each gap $(h_i,h_{i+1})$, independently between gaps;
all other bits are zero. On the vertical word do the same in
the reversed gaps $(d-h_{i+1},d-h_i)$ independently. Both full
words satisfy the prefix walk condition of the line-pencil proof:
the first possible 1 is at depth $d/2-O_{r}(1)$ and there are at
most B ones in each. Every displayed label at these levels
is eligible and survives. In fact every completion of this form
has at least $d-1-2B$ surviving matched levels.

For each such word pair colour the grid by the identity hit
at height $h_i$ and group $g_j$. Some fixed grid copy and colour
work on at least $1/(r(B+1)^3)$ of the word pairs: record only
i,j,w and colour. Fix all digits except the two private choices
in the gap immediately after $h_i$ and its reversed partner,
retaining at least this fraction. At the lower height the
identity in each required group depends only on the private
vertical choice; at the upper height only on the private
horizontal choice. The successful pairs have at least four
distinct choices on each side by the size of L. Recombine them
freely: all listed groups on the respective sides keep the same
colour. The available tests still have at least $d-1-2B$
matched levels. Mark three labels on each side and keep a spare.

The two physical heights differ by $Lw$, and one grid unit
in the second coordinate of the copy means $nLw$ physical
group units. Use coarse group offsets 0 and 50 respectively
and slope $50n$. The walk from either side to the other uses
the signed slopes below multiplied by n:
$$
 (+51,-52,-53),\qquad (+54,-55,-59)
$$
for the first and, if needed, second coarse jump. On an upward
jump these give group offsets $0,51,103,50$ or
$0,54,109,50$. On a downward jump the lists are
$50,-1,-53,0$ or $50,-4,-59,0$. All lie in the copy. In
particular the two endpoints in each step have the same
colour, including all intermediate identities. Every required
intercept is $g_j-\sigma h_i$ for some point of the box.
All intermediate groups along a test over all levels are in
range since the offset from $D_0/2$ is at most
$O_r(d)+59nd$, and all intercepts are legal. The actual
depths $an-1$, $a\in\{50,51,52,53,54,55,59\}$, are separated
by at least five and lie in the requested band: for each use
$k_{\rm mass}=q b 2^{3d-(an-1)}/2$ with q the minimum clone
count, as in the line-pencil proof. Its base-two logarithm is
between $2.41d+O(\log d)$ and $2.50d+O(\log d)$, strictly
between the band boundaries.

## 2. Passing through inversions

Transform just this monochromatic witness by its one common
map. Each strict test is now a signed spherical or planar
inequality with common quadratic coefficient across sites:
inversion $p\mapsto p/|p|^2$ exchanges the constant and
quadratic coefficients after multiplying the score by a
positive denominator. Equivalently apply an invertible linear
map on homogeneous lifted coordinates; the final normalization
denominator is positive at finite transformed images.
Strictify all original finite tests first. No conclusion about
the other colours is used.

At each step of [interval transmission](../c1-shear-pencil/README.md)
there are at least 32 nonempty disjoint selected groups on each
line. A test that is not a bounded ball on a line can only
select a nonempty proper set meeting an end of its ordered list
(a half-line or the outside of an interval). Remove the at most
two groups containing an end on **either one specified line**.
The other groups are consecutive interior groups and their tests
are genuine bounded balls, hence bounded on both lines. Perform
the removal on both lines, costing at most four groups in total.
The at most two removed groups on a given line can wrap around
the ends, but cannot separate two points of any remaining
consecutive group. For the remaining groups, enlargements by
one neighbouring **site** on each side still have depth at most
three in signed coordinates: in order, any two groups three or
more positions apart have disjoint enlargements. Thus at most
three more groups per line have enlargements through the common
origin, and height depth is at most six. The original budget
$4+6+12<32$ still suffices. The interval-transmission proof
therefore gives a common height on the six marked identities.

Lastly the signed coarse tests are still affine on all lifted
sites in this colour. Interpolation to the common height and the
$K_{3,3}$ contradiction are unchanged. This establishes the
claim for arbitrary fixed finite r.

Run `python3 -B check.py` for the signed walks and inversion
algebra. The finite lattice theorem, not a search over colours,
is the combinatorial input.
