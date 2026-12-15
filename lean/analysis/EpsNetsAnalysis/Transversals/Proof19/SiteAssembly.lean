module

public import EpsNetsAnalysis.Transversals.Proof19.SiteBudget

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Build
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid Tower
variable {I J K D : Type} [Fintype I] [Fintype J] [Fintype K] [Fintype D]
  {R : I → J → Prop} {N b k f s e m t : ℕ}

/-- 同一套整数符号判据产生单源点集和多副本点集。 -/
def Models (R : I → J → Prop) (K : Type) (b e N : ℕ) : Prop :=
  (∃ d ≤ b, ∃ x : Core I J → Space d, Whole x (cap N e) ∧ Valid x ∧ Eucl x = scheme R) ∧
  (∃ d ≤ b, ∃ x : Node I J K → Space d, Whole x (cap N e) ∧ Rule R x)

theorem dimensions (D : Type) [Fintype D] (N : ℕ) :
    Fintype.card (Arena D (side N^2)) ≤ Fintype.card D + 7000 * bits N ∧
    Fintype.card (Tower.Total (Arena D (side N^2)) (side N)) ≤ Fintype.card D + 7000 * bits N := by
  have := short N
  have := bits_pos N
  simp [Tower.Total,Arena,Grid.Inner]
  omega

theorem assemble (p : 0 < N) (q : Fintype.card J ≤ N) (r : Fintype.card K ≤ N)
    (b : Room I D (cap N e)) (g : Frame R D (cap N e)) :
    Models R K (Fintype.card D + 7000*bits N) (6*e+1) N := by
  obtain ⟨w,c⟩ := Signs.words (large N) (pair q q)
  obtain ⟨z,u⟩ := Signs.words (large N) (pair r r)
  have l := side_pos N
  have h := clean b g c (by positivity)
  have y := bounded b g w
  have m := (bounds b.one).2.2.2
  have v := height p e
  constructor
  · refine ⟨_,(dimensions D N).1,_,whole h.distinct (fun i => (y i).mono ?_),?_,clean_eucl h⟩
    · exact le_trans (le_mul_of_one_le_left m.le (by omega)) v
    intro i t
    change Grid.real _ = 0 at t
    have a := product (sites g w i) (sites g w i)
    rw [t,inner_zero_right] at a
    exact (h.positive i).ne (by exact_mod_cast a)
  have f := point_inj h u l
  exact ⟨_,(dimensions D N).2,_,whole f (fun i =>
    (Tower.size _ y z l m i).mono v),rule h u l⟩

end
end EpsNets3D.Transversals.Hard.Build
