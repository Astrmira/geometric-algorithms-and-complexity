module

public import EpsNetsAnalysis.Transversals.Circle.Geometry

@[expose] public section

namespace EpsNets3D.Transversals.Circle
noncomputable section
open scoped Classical
open Finset


open Nav
variable {I : Type} {a b c u v w : ℝ} {p : I → ℝ} {S : Finset I} {i j k : I}

open Real

theorem cosine {z : ℝ} (a : 0 ≤ z) (b : z ≤ 3) :
    (1 < 2*cos (π/3*z) ↔ z < 1) ∧ (cos (π/3*z)=1 → z=0) := by
  have q := pi_pos
  have h : 0 ≤ π/3*z := by positivity
  have g : π/3*z ≤ π := by nlinarith
  refine ⟨⟨fun w => ?_,fun w => ?_⟩,fun w => ?_⟩
  · by_contra! e
    have r := strictAntiOn_cos.antitoneOn (show π/3 ∈ Set.Icc (0:ℝ) π by
      constructor <;> linarith) ⟨h,g⟩ (by nlinarith : π/3 ≤ π/3*z)
    linarith [cos_pi_div_three]
  · have r := cos_lt_cos_of_nonneg_of_le_pi h (show π/3 ≤ π by linarith) (by nlinarith)
    linarith [cos_pi_div_three]
  · by_contra n
    have r := cos_lt_cos_of_nonneg_of_le_pi le_rfl g (show 0 < π/3*z from
      mul_pos (by positivity) (lt_of_le_of_ne a (Ne.symm n)))
    linarith [cos_zero]

theorem rotate (a : ℝ) : cos (π/3*(6-a)) = cos (π/3*a) := by
  rw [show π/3*(6-a) = 2*π-π/3*a by ring,cos_two_pi_sub]

theorem edge_arc (a : Fits u v) : edge (unit u) (unit v) ↔ Near u v := by
  rw [edge,unit_norm,one_pow,unit_inner,gt_iff_lt,Near]
  rcases le_total (arc u v) 3 with h|h
  · rw [(cosine a.le h).1]
    rw [or_iff_left (by linarith : ¬ arc u v > 5)]
  rw [←rotate,(cosine (by linarith [a.lt] : 0 ≤ 6-arc u v) (by linarith)).1]
  rw [or_iff_right (by linarith)]
  constructor <;> intro t <;> linarith

theorem coincide (a : Fits u v) (h : unit u = unit v) : u=v := by
  have t : cos (π/3*arc u v)=1 := by
    rw [←unit_inner,h,real_inner_self_eq_norm_sq,unit_norm,one_pow]
  have l : arc u v = 0 := by
    rcases le_total (arc u v) 3 with g|g
    · exact (cosine a.le g).2 t
    have b := (cosine (by linarith [a.lt] : 0 ≤ 6-arc u v)
      (by linarith)).2 ((rotate _).trans t)
    linarith [a.lt]
  unfold arc at l
  split at l <;> linarith [a.1]

theorem unit_eq (h : Chart p) : Eucl (unit ∘ p) = ringCover p :=
  funext fun i => funext fun j => propext (edge_arc (h i j))

theorem unit_inj (h : Chart p) (v : Function.Injective p) : Function.Injective (unit ∘ p) :=
  fun i j a => v (coincide (h i j) a)

end
end EpsNets3D.Transversals.Circle
