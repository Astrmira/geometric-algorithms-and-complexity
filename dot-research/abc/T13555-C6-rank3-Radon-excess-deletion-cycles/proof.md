# C6 — exact vertexwise excess law and deletion-cycle structure at N=d+4

Let P be any actual GP m-neighborly even d=2m≥4 polytope with N=d+4=2m+4 vertices. (Its Gale rank is 3 and its local auxiliary-polytopes have dimension t=2.) Let H be the middle Radon incompatibility graph: vertices are the missing (m+1)-sets A, and edges are disjoint A,C whose convex hulls meet. Its degree c(A) is the number of projected positive circuits for A, and the common intersection of its neighboring label sets is R(A). Saturation means |R(A)|=m, or c(A)=3. Since the local auxiliary hull is a polygon, always

  c(A)+|R(A)|=m+3.

Write s for the number of degree-three vertices of H, equivalently the number of actual minimum-link m-faces of P. Define the nonnegative excess

  X=sum_A max(c(A)-4,0).

For each original label v, define X_v=sum_{A containing v} max(c(A)-4,0). Let a_v,r_v,e_v count saturated missing pairs A,R where respectively v∈A, v∈R, or v lies outside A∪R. Then

  s=N+X,
  a_v=m+1+X_v,
  r_v=m+(X-X_v)-(e_v-3).

These are EXACT identities for the original geometry, not average statements. In particular a_v≥m+1 always. If global s=N attains the sharp count, then for every v

  a_v=m+1,  r_v=m,  e_v=3.

Thus the stronger local minimum-link incidence conjecture is true for ALL global minimizers in this entire first nontrivial rank-three surplus class, without being cyclic. For general s>N the formula leaves the local inequality r_v≥m equivalent to the separate condition e_v-3≤X-X_v. Shannon gives e_v≥3 and a_v+r_v≥2m+1, so r_v≥m-X_v, not the general desired m. No unjustified local closure is asserted.

There is also an exact graph structure: for any original label v, the graph induced by missing sets NOT containing v is a disjoint union of one cycle of length N-1 and exactly m(m+1)/2 isolated vertices. The cycle nodes correspond to the nonfaces that survive deletion of v, and the isolated nodes are exactly the missing sets A repaired by deleting v. This describes the whole residual graph, not just cardinalities.

## 2. Barycentric/Gale and degree census proof

By neighborliness each affine Radon circuit on d+2 labels has exactly m+1 positive and m+1 negative labels. Its two sign parts are missing middle sets, and uniquely give an edge of H. Conversely every edge of H comes from its union of d+2 labels. Thus |E(H)|=binom(N,d+2)=binom(N,2). Every H vertex has at least three neighbors, by the t=2 positive circuit theorem.

The number M of missing middle sets is fixed by the neighborly f-vector (lower skeleton plus Dehn–Sommerville). Evaluating in the cyclic stock, they are exactly the independent (m+1)-sets of a cycle on N labels, so the standard gap count gives M=N(m+2)/2=(m+2)^2. Therefore

  sum_A c(A)=N(N-1)=4M-s+X,

by splitting c=3,4,≥5. Rearrangement gives s=N+X.

The number M_v of missing middle sets containing any given original label v is independent of v. Indeed A containing v is a missing (m+1)-set iff its m-label complement of v is absent from the vertex link of v. This link is an actual (m-1)-neighborly polytope boundary of dimension 2m-2 on N-1 labels. Its full f-vector is fixed by the complete lower skeleton and Dehn–Sommerville, independent of v. Thus the missing-incidence counts M_v agree, and counting incidences over all M gives

  M_v=(m+1)M/N=(m+1)(m+2)/2.

Each d+2-label vertex subset containing v has exactly ONE Radon side A that contains v, while the other side is disjoint. By exact edge support bijection,

  sum_{A containing v} c(A)=binom(N-1,d+1)=binom(2m+3,2)=(m+1)(2m+3).

Split this degree sum again into degree 3, degree 4, and excess: it equals 4 M_v - a_v + X_v. Therefore a_v=m+1+X_v exactly.

Finally a_v+r_v+e_v=s, since each saturated basis has A∪R of size d+1 and its remaining labels are exactly the Gale tope facet labels. Subtract the two preceding equations to obtain r_v=m+(X-X_v)-(e_v-3). If s=N then X=0 and every X_v=0. By Shannon's incidence transfer, e_v≥3 and a_v+r_v≥2m+1. Together they sum to s=N=2m+4, hence both are equalities (e_v=3, a_v+r_v=2m+1), and a_v=m+1 gives r_v=m. The other stated general lower inequality follows from a_v+r_v≥2m+1.

This proof of the excess identities is purely original Radon-edge counting, with Shannon used only for the final equality-incidence and general lower implication.

## 3. Exact deletion graph and rank-two residual

Given original label v, remove from H every node A containing v. A remaining H edge has support A union C avoiding v and is therefore exactly the same affine Radon edge in the genuine deleted polytope P-v. Conversely every middle Radon edge of P-v is such an original edge; no change to the original coordinates is required. The remaining nodes A split into those still nonfaces of P-v and those now faces. The latter were repaired by deleting v; equivalently all their former neighbors contained v, so they are isolated in the induced graph. Every surviving middle nonface has at least one positive circuit in P-v, and exactly two because P-v has vertex count d+3 (one-extra saturation theorem). These vertices form exactly the middle Radon graph of P-v. This deletion identity actually holds in every allowed surplus size, and the current special N−1=d+3 makes the surviving graph a single explicit cycle, as follows.

The actual deleted polytope Q=P-v is still m-neighborly, even dimensional, and has N-1=d+3 vertices. Its global Gale rank is two, with distinct projective hyperplanes (points of RP^1). Their complement has N-1 projective interval chambers. Every chamber is simplicial, and the balanced simplicial-chamber theorem identifies them bijectively with all missing middle sets of Q (there are N-1). At an arrangement endpoint (one Gale row zero), the 2m+2 nonzeros split evenly into its actual Radon sign parts. The two adjacent projective intervals add the zero row first to one side then to the other; choosing each interval's canonical minority side (size m+1) yields precisely the two different cocircuit sign parts. Thus adjacency of projective intervals is exactly an edge of the middle Radon graph. All such edges arise from those cocircuits. Since the projective line is a circle, its interval adjacency graph is the single cycle of length N-1. No assumption that Q is combinatorially cyclic is needed for this argument, although that size is classically cyclic.

The number of noncontains-v original missing nodes is M-M_v=(m+2)(m+3)/2. Subtract the N-1 surviving nodes to get exactly m(m+1)/2 isolated repaired nodes. This proves the full graph statement.

For a geometric interpretation in the affine deconed rank-three arrangement (not needed for the proofs), the shallow chamber with v in the minority set is a bounded high cell; those with v among its Gale-facet labels are shallow unbounded low cells, and ones with v a repair anchor are bounded low cells. The last two counts are mutually distinguished by the cycle-versus-isolate structure. The excess X counts exactly the total polygon degree surplus above quadrilateral for all shallow cells, since c(A) is the polygon degree. The high excess X_v consequently accounts EXACTLY for a_v-(m+1). This makes the unresolved local bound a precise question about the low-side excess versus three or more unbounded triangular cells, not an inference from the global count.

## 4. Exact controls

check.js independently enumerates the full real middle Radon graph using every d+2-set's affine cofactor signs. It verifies all graph degrees and anchor intersections, every global and vertexwise excess identity, the exact numbers of removed/surviving/isolated vertices, and for every original vertex that the surviving 2-regular graph is connected (hence one cycle). Actual supporting facets of real coordinate stocks independently verify GP and complete m-skeleton neighborliness. It includes five cyclic stocks d=4,6,8,10,12 at N=d+4, the earlier real rational sphere stock N8 with s=9 and the distinct real noncyclic sharp N8 integer stock with s=N. Thus both positive excess and noncyclic equality are exercised. 406 actual Radon pairs, 222 missing graph nodes, 76 exact vertexwise identities and deletion cycles, 798 isolated repair-node incidences, and 68 local equality checks all match. The larger even dimensions are exact small-corank controls. No numerical inference supplies the general proof.

