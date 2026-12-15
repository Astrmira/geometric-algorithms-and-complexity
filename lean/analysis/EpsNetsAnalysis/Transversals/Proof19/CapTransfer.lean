module

public import EpsNetsAnalysis.Transversals.Proof19.ParallelLines

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Affine
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid Guard
variable {m d : ℕ} {p : ℝ}

theorem load_split {A B C : Type} [Fintype A] [Fintype B]
    (f : A ⊕ B → C → Prop) (w : A ⊕ B → ℝ) (j : C) :
    load f w j = load (fun i => f (.inl i)) (fun i => w (.inl i)) j +
      load (fun i => f (.inr i)) (fun i => w (.inr i)) j := by
  simp only [load,sum_filter,Fintype.sum_sum_type]

theorem euclid_load (w : Core (Site m) (Line m) → ℝ) (j : Line m) :
    load (scheme through) w (.inr j) =
      load through (fun i => w (.inl i)) j + w (.inr j) := by
  rw [load_split]
  congr 1
  simp [load,scheme,sum_filter]

theorem hyper_load {f : Sites (Site m) (Line m) → ℝ × Space d}
    (e : Image through f) (w : Sites (Site m) (Line m) → ℝ) (j : Line m) :
    load (tests f) w (.inr j) = load through (fun i => w (orig i)) j + w (.inr j) := by
  rw [load_split,load_split]
  simp [load,tests,e.target,e.isolated,Hyp.addGuard,orig,Sum.elim,sum_filter]

theorem centered {f : Sites (Site m) (Line m) → ℝ × Space d}
    (e : Image through f) {E : Exp (Sites (Site m) (Line m))} {c : Bool}
    (a : Relax (tests f) 1 c E) : 1 ≤ E (bit center) := by
  have u := local_le a center
  let w := fun i => E (bit i)
  have l : univ.filter (fun i => tests f i center) ⊆ {center} := by
    intro i h
    exact mem_singleton.mpr (e.necessary i (mem_filter.mp h).2)
  exact u.trans ((sum_le_sum_of_subset_of_nonneg (f:=w) l
    (fun i _ _ => pos a.toState i)).trans_eq (sum_singleton w _))

theorem euclid_lower (h : 0 < m) {c : Bool} {E : Exp (Core (Site m) (Line m))}
    (a : Relax (scheme through) 1 c E) :
    (Fintype.card (Site m):ℝ)/3 ≤ E cost := by
  rw [cost_sum,map_sum,Fintype.sum_sum_type]
  apply estimate h _ _ (fun j => pos a.toState _)
  intro j
  exact (local_le a (.inr j)).trans_eq (euclid_load _ _)

theorem hyper_lower (h : 0 < m) {f : Sites (Site m) (Line m) → ℝ × Space d}
    (e : Image through f) {c : Bool} {E : Exp (Sites (Site m) (Line m))}
    (a : Relax (tests f) 1 c E) :
    (Fintype.card (Site m):ℝ)/3 + 1 ≤ E cost := by
  have u := estimate h (fun i => E (bit (orig i))) (fun j => E (bit (.inr j)))
    (fun j => pos a.toState _) (fun j => (local_le a (.inr j)).trans_eq (hyper_load e _ _))
  rw [cost_sum,map_sum]
  simp only [Sites,Hyp.Candidate,Fintype.sum_sum_type,Fintype.sum_unique]
  unfold orig at u
  have b := centered e a
  unfold center at b
  linarith!

end
end EpsNets3D.Transversals.Hard.Affine
