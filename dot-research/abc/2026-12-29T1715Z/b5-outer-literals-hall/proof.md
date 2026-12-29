# Full Hall when the literal vertices have a common face

## Theorem

Let a family of nonempty pairwise incompatible old words have literal incompatibility graph F bipartite, with the usual pair-consistency property: each old word is independent in F and any two old words have at least one F edge between their required literals. Let q count the distinct direct literal vertices. Suppose their actual incidence graph (one vertex per old, one per direct literal, original contact edges) admits a plane embedding with **all literal vertices on one common face**. The old vertices themselves can be in arbitrary different faces.

Then for every old subset X,

    |X| <= q_X,

where q_X counts its actual contacts. Thus full Hall holds.

In particular this handles the B5 subclass where all contacted literals lie in one conflict-component tree and each literal's old contact spokes form one contiguous color block around that tree (e.g. every marked physical pole is a terminal leaf of the chosen route tree). Contracting that tree and splitting its contiguous color blocks along the boundary of its regular-neighborhood disk yields precisely this outer-literal incidence representation, without requiring the old vertices to be cofacial or atomized. This is substantially different from the previous cofacial-**old** Hall theorem. It also applies more generally whenever the literal incidence graph itself has such a common-face embedding, even if F is disconnected.

The proof below uses only bipartiteness of F, not its route structure or the full plane comparators. In the ordinary B5 conflict-tree case F has this bipartiteness by b5-forest-bdh. A general multicontact forest with several route-component hubs and inner literal vertices need not have the required outer-literal representation; no unrestricted Hall result is asserted.

## 1. Remove singleton old words and suppress degree two

It suffices to prove the inequality for every family in this outer-literal class, because deleting unwanted old vertices, their edges and subsequently uncontacted literal vertices preserves the common literal face and induced bipartite incompatibility.

If an old vertex has degree one, its sole required literal p is exclusive to that old: every other word containing p would be compatible with the singleton word. Delete that old and p, reducing n and q each by one. Induct on old count (families of size one or two satisfy Hall immediately). A nontrivial pairwise incompatible family has no empty word. We may therefore assume all old degrees are at least two.

Suppress each degree-two old vertex to one edge S between its two actual literal neighbors. Distinct such words have distinct edges (identical words are compatible), and the S edges are not in F. The incidence drawing is a disk with all q literal sites on its boundary and the old vertices in its interior (choose the common face to be external and expose each literal once). The suppressed S graph consists of noncrossing edges between boundary literals; the remaining old vertices have degree at least three.

Use m for the number of suppressed old vertices (=number of S edges), r for the remaining high olds, and write n=m+r, d'=3r+D for their degree sum, D>=0.

## 2. A bipartite incompatibility graph imposes a tiny S-component structure

If two S edges share a literal p, say {p,a},{p,b}, their pairwise word conflict forces a--b in F, since p is compatible with both. Thus the S-neighbors of p form a literal clique in F, and deg_S(p)<=2 because F is bipartite. The nontrivial S components are paths and cycles. Along either one, every distance-two literal pair is an F edge, hence their F-bipartition types are opposite.

Fix an arbitrary global bipartition type 0/1 of F (component orientations may be arbitrary). All words whose contacts are entirely of the same type are mutually compatible, so the old clique contains at most one homogeneous word of each type, in particular at most two homogeneous S edges.

Along an S path with vertex types t_i, the forced F edges give t_{i+2}=1−t_i. The pattern repeats every four vertices: its S edges alternate mixed and homogeneous, with successive homogeneous edges of opposite type. A path of six edges would already have three homogeneous edges, two of the same type, impossible. Thus an S path has length at most five. A cycle must have length divisible by four because of the type recurrence. The only possible S cycle is C4, which consumes both homogeneous S types and forbids any additional cycle or any path of length at least two (so other components can only be mixed single edges). We will only need the weaker consequence of no long path coexisting with C4.

Call a path long if its length is at least three. Each long path consumes at least one homogeneous S edge; those of length four or five consume both types. Therefore:
- there is at most one C4, and no long path if C4 occurs;
- there can be at most one long path unless there are exactly two paths of length three, each using precisely one homogeneous S edge, of opposite types. In this two-long case their two endpoint literals on each path have the same type, opposite to that path's homogeneous middle edge, so the endpoint types of the two paths are opposite.

A remaining high old word cannot contain both endpoints of any S edge, because its word would contain the whole feasible degree-two old word and intersect it. It cannot contain endpoints at distance two within an S path either, because they are F-incompatible. Consequently it contacts at most one literal of any S component of length at most two, and at most one of C4 (adjacent pairs are S edges and opposite pairs F-incompatible). In a long path of at most six vertices it may contact at most two literals, at distance at least three.

## 3. Contract the S components and control degree loss geometrically

Include isolated literal vertices as components of S. Contract each S path to one vertex and each C4, if present, to one vertex (contract a spanning tree and delete the last S edge loop). All the resulting literal vertices remain on a common face of the plane drawing: contraction of an edge between boundary vertices retains the outer face, possibly with repeated boundary vertices, and subsequent deletion of loops or duplicate edges only joins faces. There are

    q' = q−m+c

such literal-component vertices, where c=0 or 1 is the number of S cycles. If r=0 then n=m<=q already, because deg_S<=2. Otherwise keep all incidences from the remaining old vertices to these contracted literal vertices, deleting repeated spokes to the same contracted vertex.

The only degree loss arises when a high old contacts two different vertices of a long S path. Let ell_U be the number of long paths doubled by old U, and ell=sum_U ell_U. Its remaining degree is exactly d_U−ell_U, since no other S component can hold two of its contacts. The contracted simple bipartite incidence graph has total degree sum at its old vertices

    E' = 3r + D − ell.

All q' contracted literals lie on a common face. For any nontrivial connected component of this graph with r_i old vertices and q_i literal vertices, the outer face has length at least 2q_i (each literal lies on it, and the boundary walk alternates old and literal). Every internal face has length at least four, with the one-edge component handled by the same inequality directly. Euler gives E_i<=2r_i+q_i−2. Components consisting of isolated literal vertices contribute no edges. Summing over nontrivial components (at least one if r>=1) yields

    3r+D−ell <= 2r+q'−2,
    n=m+r <= q+c−2+ell−D.

We now bound ell−D by a small constant.

**At most two high olds can double a particular long path.** Suppose a high old U contacts distinct vertices a,b of that path, at distance at least three. Its two actual contact spokes together with the unique S subpath from a to b form a simple Jordan cycle within the disk. All literal vertices are on the disk's outer boundary, hence there is no literal vertex strictly inside this Jordan cycle: any point of the outer disk boundary not on the cycle has a path to the exterior of that disk avoiding the cycle. Its literal boundary vertices are exactly the S subpath vertices. No other high old can lie inside the cycle, because then its at-least-three contact literals would all have to be among those path vertices, whereas at most two such contacts are possible. There can be no extra S edge within the cycle (all its boundary literals belong to the same S path, which has no chord), nor another contact from U to a literal in it (U itself has at most two contacts in that component). No edge from an exterior old can enter the cycle interior without crossing it or passing through a nonincident boundary vertex. We already removed singleton old leaves, and suppressed all degree-two olds. Thus the bounded interior is an empty face of the plane S+high-spoke graph.

Every subpath of length at least three in an S path of length three, four or five contains a fixed middle S edge. These facial cycles for different high olds have different spoke vertices, hence give distinct faces, and all use that fixed middle edge. An edge has only two facial sides. Consequently at most two high old words can double a given long S path.

## 4. Finish the budget by homogeneous types

If there is a C4, there is no long path, hence ell=0 and c=1; the inequality proves n<=q−1 for r>=1. If there is no cycle and at most one long path, then c=0 and ell<=2, so n<=q.

The only remaining case is two long paths, necessarily P3 paths A,B each with exactly one homogeneous S edge and of opposite homogeneous types. Both homogeneous budgets are thus exhausted by suppressed olds, so every high old word is mixed. A high old doubling path A must contain its two endpoint literals a0,a3, both of one type, say 0. If its degree is three, its third literal has type 1. There can be at most one such degree-three old doubling A: two such words share a0,a3, and their distinct third literals of the same type are compatible. All cross pairs involving the shared requirements are feasible in one of the respective old words, hence the two words would be compatible by pair consistency. The same holds for path B, whose endpoint literals b0,b3 have type 1.

An old doubling exactly one of the paths contributes ell_U=1 to the degree loss. If it has degree at least four, its degree excess d_U−3>=1 offsets this loss; if degree three it contributes at most one positively to ell−D, with at most one such old per path as just proved.

An old doubling both paths contains all four distinct endpoints a0,a3,b0,b3. If its degree is at least five, its excess d_U−3>=2 offsets both losses. If its degree is exactly four, its word is the unique four-endpoint set, so there is at most one such old. It contributes 2−1=1 positively. Moreover it cannot coexist with any degree-three old doubling A or B: for a degree-three doubler of A, the two words share a0,a3; its third literal and the four-word's remaining b0,b3 are all type 1, mutually compatible, and all other requirement pairs are feasible within one respective word. The two words would be compatible, contradiction. The argument for a B doubler is symmetric.

Thus in all two-long-path cases

    ell−D <= 2.

Since c=0, the contracted outer Euler bound again gives n<=q. This completes the proof, including the singleton deletion and the no-high-old case above.

## 5. Independent finite controls and scope

The companion replay independently enumerates the forced S-path/cycle type recurrences (80 path patterns, 152 cycle patterns), confirms exactly the permitted short paths and C4 types, examines 435 small homogeneous-budget component banks, and checks 30 feasible contact patterns on short paths plus all ten double-contact patterns' required common middle edges. It tests the two-P3 opposite-endpoint compatibility cases and degree-loss budgets independently, and verifies 6,745 outer Euler inequalities. The above unbounded proof uses the actual simple plane disk cycles and homogeneous budget; these bounded checks only confirm its elementary combinatorial and arithmetic mechanisms.

**Scope.** This is a genuine Hall theorem for bipartite literal incompatibility and outer-literal planar incidence, not a requirement that the old vertices themselves be cofacial. In the single literal route tree with leaf color blocks it handles even the unique common nonatomized rotations. With multiple conflict components their regular-neighborhood disks may produce different literal faces; the contraction/topology for that setting is not asserted here.
