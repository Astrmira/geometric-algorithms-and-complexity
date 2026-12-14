module

public import EpsNetsAnalysis.Transversals.Polar16.Volume

@[expose] public section

namespace EpsNets3D.Transversals.Sphere16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Polar16
open MeasureTheory Metric
open scoped ENNReal
variable {d : ℕ} {A : Finset (Space d)} {x y u : Space d}

/-- 使用严格大于一的距离选择方向，最大族的闭帽仍覆盖整个单位球面。 -/
structure Strict (A : Finset (Space d)) : Prop where
  unit : ∀ u ∈ A, ‖u‖ = 1
  sep : ∀ u ∈ A, ∀ v ∈ A, u ≠ v → 1 < dist u v

theorem Strict.spherical (s : Strict A) : Spherical A :=
  ⟨s.unit,fun i a j b e => (s.sep i a j b e).le⟩

theorem maximal (d : ℕ) :
    ∃ A : Finset (Space d), Strict A ∧
      ∀ u : Space d, ‖u‖ = 1 → ∃ v ∈ A, 1/2 ≤ inner ℝ u v := by
  let S := {n : ℕ | ∃ B : Finset (Space d), Strict B ∧ B.card=n}
  have a : S.Nonempty := ⟨0,∅,⟨by simp,by simp⟩,rfl⟩
  have b : BddAbove S := by
    refine ⟨kiss (Space d),?_⟩
    rintro _ ⟨B,s,rfl⟩
    exact s.spherical.le
  obtain ⟨A,h,c⟩ := Nat.sSup_mem a b
  refine ⟨A,h,?_⟩
  intro u e
  by_contra! p
  have z (v) (g : v∈A) : 1 < dist u v := by
    rw [dist_eq_norm]
    have r := norm_sub_sq_real u v
    rw [e,h.unit v g] at r
    nlinarith [p v g,norm_nonneg (u-v)]
  have j : u ∉ A := by
    intro k
    have v := z u k
    norm_num at v
  have r : Strict (insert u A) := by
    constructor
    · intro v t
      rcases mem_insert.mp t with rfl|s
      · exact e
      exact h.unit v s
    intro v t w l g
    rcases mem_insert.mp t with rfl|t' <;> rcases mem_insert.mp l with rfl|l'
    · exact (g rfl).elim
    · exact z w l'
    · rw [dist_comm]
      exact z v t'
    exact h.sep v t' w l' g
  have m : (insert u A).card ≤ sSup S := le_csSup b ⟨_,r,rfl⟩
  rw [card_insert_of_notMem j,c] at m
  omega

def radius := √((3:ℝ)/4)
def center (u : Space d) := ((1:ℝ)/2) • u

theorem radius_pos : 0 < radius := sqrt_pos_of_pos (by norm_num)
theorem radius_sq : radius^2 = 3/4 := sq_sqrt (by norm_num)

theorem centered (h : ‖x‖ < 1) (e : ‖u‖=1) (g : ‖x‖/2 ≤ inner ℝ x u) :
    dist x (center u) < radius := by
  have v : ‖center u‖ = 1/2 := by rw [center,norm_smul,e,Real.norm_eq_abs];norm_num
  have z : inner ℝ x (center u) = (1/2)*inner ℝ x u := by
    rw [center,real_inner_smul_right]
  rw [dist_eq_norm]
  have a := norm_sub_sq_real x (center u)
  rw [z,v] at a
  nlinarith [norm_nonneg x,radius_pos,radius_sq]

end
end EpsNets3D.Transversals.Sphere16
