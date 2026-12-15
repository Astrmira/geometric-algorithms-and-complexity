module

public import EpsNetsAnalysis.Transversals.Addresses.Limit

@[expose] public section

namespace EpsNets3D.Transversals.Addresses
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology
variable {k m n a b : ℕ}

open LocalBall Lines.Lattice

def common := (1/2:ℝ) • pole

theorem common_dist : dist common pole = 1/2 := by
  rw [dist_eq_norm,show common-pole=((-1/2):ℝ) • pole by
    unfold common
    rw [show (-1/2:ℝ)=1/2-1 by norm_num,sub_smul,one_smul],
    norm_smul,Real.norm_eq_abs,norm_pole]
  norm_num

theorem norm_common : ‖common‖ = 1/2 := by
  rw [common,norm_smul,Real.norm_eq_abs,norm_pole]
  norm_num

theorem covers_all (x : Bits) : dist (point x) common < 1 := by
  linarith [dist_le_norm_add_norm (point x) common,norm_point x,norm_common]

def testCenter (x : Bits) (n : ℕ) (j : Test (size (tree x) n)) :=
  (family (walk x n) (tree x) n).ball j

theorem test_near (x : Bits) (n : ℕ) (j : Test (size (tree x) n)) :
    dist (testCenter x n j) (walk x n).q ≤ 2*scale (tree x) n :=
  (family _ _ _).centers _

theorem shared (x : Bits) (n : ℕ) (j : Test (size (tree x) n)) :
    dist common (testCenter x n j) < 1 := by
  linarith [test_near x n j,scale_small (tree x) n,pole_near x n,common_dist,
    dist_comm common (testCenter x n j),dist_comm common pole,
    dist_triangle (testCenter x n j) (walk x n).q pole,
    dist_triangle (testCenter x n j) pole common]

def Raw (x : Bits) (n : ℕ) (j : Test (size (tree x) n)) (y : Bits) :=
  Agree x y (offset (tree x) n) ∧
    hit (table (tree x) n) j (child (tree x) n y)

def StrictSign (P : Prop) (d : ℝ) := (P → d < 1) ∧ (¬P → 1 < d)

theorem signed (x : Bits) (n : ℕ) (j : Test (size (tree x) n)) (y : Bits) :
    StrictSign (Raw x n j y) (dist (point y) (testCenter x n j)) := by
  by_cases a : Agree x y (offset (tree x) n)
  · have w : Margin (hit (table (tree x) n) j (child (tree x) n y))
        (sep (size (tree x) n)) (walk y (n+1)).p (testCenter x n j) := by
      have e : walk y (n+1) = (family (walk x n) (tree x) n).child (child (tree x) n y) := by
        unfold walk
        rw [←tree_eq a,node,←node_eq a]
      rw [e]
      exact (family _ _ _).margin _ _
    have m := point_near y (n+1)
    rw [←tree_eq a] at m
    have c : dist (point y) (walk y (n+1)).p < sep (size (tree x) n) := by
      linarith [decay_next (tree x) n,scale_pos (tree x) (n+1)]
    constructor
    · intro u
      linarith [(w.1 u.2),dist_triangle (point y) (walk y (n+1)).p (testCenter x n j)]
    intro u
    rw [dist_comm] at c
    linarith [w.2 (fun v => u ⟨a,v⟩),
      dist_triangle (walk y (n+1)).p (point y) (testCenter x n j)]
  refine ⟨fun u => (a u.1).elim, fun _ => ?_⟩
  linarith [point_far x y a,scale_pos (tree x) n,test_near x n j,
    dist_triangle (point y) (testCenter x n j) (walk x n).q]

theorem over_tree (x : Bits) (t : Tree) (n : ℕ) (h : tree x = t)
    (j : Test (size t n)) :
    ∃ c, dist common c < 1 ∧ ∀ y, StrictSign
      (Agree x y (offset t n) ∧ hit (table t n) j (child t n y)) (dist (point y) c) := by
  subst t
  exact ⟨_,shared x n j,signed x n j⟩

namespace Resolution

variable (L : Resolution)

def row (j : L.Line) := line j ∩ table L.t L.n

def event (g : L.Group) (j : L.Line) (x : Bits) :=
  tree x = L.t ∧ L.group x = g ∧ L.siteNo x ∈ L.row j

theorem realizes (g : L.Group) (j : L.Line) :
    ∃ c, dist common c < 1 ∧ ∀ x, StrictSign (L.event g j x) (dist (point x) c) := by
  let f : L.Label := L.siteNo (digits 0)
  obtain ⟨x,v⟩ := L.blocks_surj (L.t,g,f)
  simp only [block,Prod.mk.injEq] at v
  have w : L.past x = g.1 := congrArg Prod.fst v.2.1
  obtain ⟨c,h,s⟩ := over_tree x L.t L.n v.1 (L.query g j)
  refine ⟨c,h,fun y => ?_⟩
  have e := s y
  rw [←L.past_eq,v.1,w,L.query_iff] at e
  have u : L.event g j y ↔ ((L.t = tree y ∧ g.1 = L.past y) ∧
      L.siteNo y ∈ line j ∩ table L.t L.n ∧ L.tailNo y = g.2) := by
    simp only [event,row,group,Prod.ext_iff]
    rw [@eq_comm _ (tree y) L.t,@eq_comm _ (L.past y) g.1]
    tauto
  rwa [u]

end Resolution

end
end EpsNets3D.Transversals.Addresses
