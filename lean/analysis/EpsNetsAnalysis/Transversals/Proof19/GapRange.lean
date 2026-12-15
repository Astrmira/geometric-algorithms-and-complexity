module

public import EpsNetsAnalysis.Transversals.Proof19.GapSizes

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Rate
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid Tower Build
variable {I J K V : Type} [Fintype I] [Fintype J] [Fintype K] [Fintype V]
  {R : I → J → Prop} {N b k e m t n q r d : ℕ} {α β : ℝ}

theorem counts (p : 0 < k) (v : 0 < t) :
    32*k ≤ baseSize k t ∧ t ≤ total k t ∧ k ≤ total k t ∧ k ≤ bits (total k t) := by
  have b := base_big k t
  have y := Nat.le_mul_of_pos_right (32*k) v
  have x := Nat.le_mul_of_pos_left t (by omega : 0 < 32*k)
  have r : 2^k ≤ rows k t := by
    have h := Nat.pow_le_pow_left (by decide : 2 ≤ 2*2) k
    have w : 0 < baseSize k t := by omega
    apply le_trans _ (Nat.le_mul_of_pos_right (4*(2*2)^k) w)
    omega
  have f := above (total k t)
  have z : 2^k < 2^bits (total k t) := lt_of_le_of_lt (by unfold total;omega) f
  have u := (Nat.pow_lt_pow_iff_right (by decide : 1 < 2)).mp z
  refine ⟨by omega,?_,?_,u.le⟩ <;> unfold total <;> omega

theorem stock (p : 0 < k) (v : 0 < t) : 0 < rows k t ∧ 0 < clones k t := by
  have b : 0 < baseSize k t := Sample.size_pos (by decide) p v
  exact ⟨Sample.count_pos (by decide) p v,by unfold clones repeatCount;positivity⟩

end
end EpsNets3D.Transversals.Hard.Rate
