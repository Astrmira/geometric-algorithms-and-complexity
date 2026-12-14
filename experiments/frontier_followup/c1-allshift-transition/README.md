# One monotone width transition: polylogarithmic in the number of levels

In the full horizontal widening table, the rank-five condition yields
a much stronger restriction than a polynomial-band exclusion. Set
D=d+1, H=1+⌈log₂D⌉, total weight W. Then

* For a **single** shift a the k-heavy tests have a strong net
  of size O((W/k) H²).
* For the **union** of shifts, writing τ(k) for the minimum
  hitting set,
  $$
  \sum_{k\text{ positive dyadic}} k\,τ(k)=O(WD H³).
  $$
  Thus only O_c(H³) dyadic thresholds anywhere can have
  τ(k)≥cWD/k. In particular on N labels of unit weight with
  D=Θ(log N), a contiguous full-log bank cannot span more than
  O_c((loglog N)³) dyadic steps.

The hypothesis is essential: a **single common assignment** of
rows in dimension ≤5 admits strict homogeneous linear sign tests
for every shift a=0,…,d and every pair s,t of d-bit words on
the given weighted roster with **all levels included**. Even the
single-shift upper uses other shifts as auxiliary tests. The net
claims allow enlarging the query family by arbitrary contiguous
level intervals without requiring any additional signs. The rank
condition holds in particular for common 3D sites and arbitrary
open balls implementing the full table, using rows
(1,p₁,p₂,p₃,‖p‖²) after shrinking to avoid boundary ties.
It is not an upper bound for merely selected word/shift lists or
for arbitrary balls on other samples. No density, balance, entropy,
or precision hypothesis occurs.

## 1. Query paths

Each label has a level i∈[0,d], an i-bit Y and a (d−i)-bit X,
with arbitrary omissions, duplicates, and positive weights.
At shift a put l_i=max(0,d−i−a). A cell at i fixes the full y=Y
and x=X[:l_i]. A test (s,t) takes the cells
(x,y)=(s[:l_i],t[:i]) within the allowed interval. Use only
nonempty cells. A cell's representative is one actual label in it.

For fixed a,s,t define w(i) as the maximum number of pairwise
prefix-incomparable vertical words y' among all cells at levels
k>i with horizontal word s[:l_k] and vertical word extending t[:i].
The allowed level interval is **not** imposed in this definition.
The sets decrease with i, so w(i) is nonincreasing. Let r be the
last index with w(r)≥4, or −1 if none.

Let j be the first hit of the test, assuming one exists. Ignore
the hit at j and the possible hit at r+1. Partition the remaining
permitted levels with i>j into two parts:
* Wide: [j+1,r] clipped at the permitted right endpoint.
* Narrow: i≥max(j+1,r+2), through the permitted right endpoint.

Empty intervals cause no problem. Cover each by disjoint aligned
dyadic blocks [f,e], imposing also f−j≥e−f+1 in the wide part.
Here aligned means f divisible by the block length, a power of two.
At most 16H blocks suffice: take maximal eligible blocks. For any
length g, each parent of length 2g of a maximal block either
straddles a permitted part's endpoint, or in the wide part starts
before j+2g and ends at least at j+1. At most four parents arise
per length per part, each with at most two children. This argument
works in the infinite dyadic grid, so no power-of-two D is needed.
Every narrow block has f≥1 and w(f−1)≤3.

The following constructions are made in advance on **every**
aligned block, without knowing j,r or the query.

## 2. The wide blocks have seven online colours

Fix a block [f,e] of length g. Group cells by z=x[:l_e].
At a vertical node y of length i in the block call a cell
(x,y) eligible if:

1. Some cell at level j'≤f−g has vertical word y[:j'] and
   horizontal word extending x.
2. Four pairwise incomparable vertical words extending y occur
   on cells at levels k>e with horizontal word z[:l_k].

In an actual chosen wide block every hit is eligible: j witnesses
the first condition and w(e) witnesses the second.

**Claim.** Along any vertical path within a group, the horizontal
words of eligible cells have prefix-antichain size at most seven.

If eight are incomparable, at their first splitting bit p take
four of them on a common side, and a fifth on the opposite side.
Here p>l_e, and p exists within every one of the eight words,
since otherwise a shortest word would be a prefix of another.
For the four chosen words take earlier actual labels supplied
by condition 1. Their horizontal words are distinct already on
the first l_f positions: each extends its corresponding word,
the four words are incomparable, and all have length ≤l_f.
Their vertical words all lie on the same path before the block.
Use the opposite cell as a marker, choosing one actual label
in it, and let m be its level. Use condition 2 at the deepest
of the eight cells to take four actual later labels with
incomparable vertical words, all extending this path through
all eight cells.

Set b=d−m−p. Since p≤l_m, b≥a; also b+1≤d. At auxiliary
shifts b and b+1 the marker uses p and p−1 bits. For any
earlier label at level j' the shorter tested length is
$$
 m+p-j'-1≥g+p-1≥g+l_e≥l_f.
$$
Choose s among the four **full earlier horizontal words**
extended arbitrarily to d bits. Both shifts select exactly
the corresponding one of the four earlier labels horizontally,
and the marker misses at b and hits at b+1. At a later label
the auxiliary length is at most l_k≤l_e, so all four later
labels pass horizontally. Vary t through the four incomparable
vertical words: it selects exactly the chosen later label and
admits every earlier label and the marker. Dropping the fourth
label from each endpoint list, we have obtained all 32 optional
endpoint/marker signs forbidden by the
[seven-label lemma](../c1-head-obstruction/README.md).
This proves the claim.

Colour the eligible cells along the vertical tree, in increasing
level order with any fixed order within a node. At a cell use
an existing colour if its **first** word on this path extends
the current x (choose the first possible colour), else open a
new colour. Since lengths are nonincreasing, the first words
of opened colours are pairwise incomparable. At most seven are
used; each colour is a nested chain of horizontal words in path
order. The procedure depends only on the ancestors and current
node, so every cell gets a single colour, shared by all
continuations. In a chosen wide block, the hits of each colour
are a consecutive segment in its path list: once x is matched,
all later words of that colour on the path are matched too.

## 3. The narrow blocks have three online colours

At a block [f,e] with f≥1 group cells by y[:f−1]. Process in
**decreasing** level order along the horizontal prefix tree; if
l_i repeats, process repeated positions in that order. A cell
(x,y) at i has as its history all cells in the group at
k∈[i,e] with horizontal word x[:l_k], including all cells
at the current position. Call it eligible when the vertical
words in this history have prefix-antichain size ≤3.

For a chosen narrow block all hit cells are eligible by w(f−1)≤3.
The history is a function of the current x, not of any unknown
extension. Along a horizontal path these histories grow, so
the eligible portion has vertical antichain size at most three.
Apply the same greedy colouring with the roles reversed, using a
fixed order among ties. At most three colours suffice, and the
vertical words in each colour are nested, again giving consecutive
hit segments. Equal tested lengths cause no problem: one can
form a tree of pairs (position, prefix), with the preceding
position's truncated prefix as parent, even when the truncation
does not shorten the word.

## 4. Weighted hitting and the joint bill

For a given k first buy a representative of every cell of weight
≥k/8 **across all shifts collectively**, by buying just the
inclusion-minimal such cells. This costs ≤8W/k since cells at a
fixed vertical word are nested or disjoint and different vertical
words are disjoint. In a still missed heavy query, the two ignored
levels lose at most k/4. At most 16H blocks with at most seven
colours each remain, so some consecutive hit segment has weight
≥k/(160H).

Put B=k/(512H). On each block, type, group and colour assign to
a cell of weight w the length
$$
 u(w)=0\text{ if }w<B/D,\qquad u(w)=\min(w,B)\text{ otherwise}.
$$
Give it a half-open interval of that length starting at the sum
of assigned lengths of its strict predecessors of the same colour
on its path (including earlier ties). All these predecessors are
determined by the cell. Choose one offset modulo B and buy every
cell whose interval meets the lattice of this offset. Every
required segment has length ≥B after truncation: it contains at
most D hits, one per level, and dropping loses ≤B before clipping.
Its intervals concatenate, so every offset works.

For a uniform offset the purchase probability is ≤w/B. Across
all blocks and both types at a fixed shift, a label contributes
to at most 2H cells, since there is at most one aligned block
of each length containing its level. This gives the single-shift
bound. For the whole union take the union of these clock nets.
For each individual cell the integrated expected payment is at
most O(H² w): for k≤512Hw sum k geometrically; for larger k
there are ≤1+log₂D relevant dyadic values up to 512HDw,
each costing ≤512Hw. Summing over the 2H occurrences and D
shifts gives O(WDH³). The initial large-cell bill costs O(WD)
integrated by buying all distinct complete labels for
k≤W/(D2^d) and summing 8W over the O(D) remaining thresholds.
This proves both bounds.

Run python3 -B check.py for finite controls of the transition,
block cover, and both online colourings. The rank implication
uses the exact signs argument, not an inference from sampling.
