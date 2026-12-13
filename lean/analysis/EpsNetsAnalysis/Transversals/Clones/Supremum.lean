module

public import EpsNetsAnalysis.Transversals.Clones.Ribbon
public import EpsNetsAnalysis.Transversals.Moments.Order
public import EpsNetsAnalysis.Transversals.Halfplane.Upper

@[expose] public section

namespace EpsNets3D.Transversals.Clone
noncomputable section
open scoped Classical
open Finset


open Nav Moment
variable {I : Type} [Fintype I] {a b c p q d m : ℝ} {i j : I}

variable {x y z ρ : ℝ}
open Filter Topology

def ratios (ρ : ℝ) (s : Bool) : Set ℝ :=
  {y | ∃ (I : Type) (_ : Fintype I) (_ : Nonempty I) (x : I → Space 2),
    Function.Injective x ∧ Valid x ∧ (∀ i j, ‖x i‖ < ρ * ‖x j‖) ∧
      (if s then sGap (Eucl x) else gap (Eucl x)) = y}

theorem close_two (e : 2 ≤ m) : 2-4/m < 2/value m := by
  have d := positive e
  have h : 0 < m := by linarith
  have u : 0 < m^2 - 2 := by nlinarith
  rw [value,div_div_eq_mul_div,lt_div_iff₀ (by positivity)]
  field_simp
  unfold denom
  nlinarith

theorem plane_both (r : 1 < ρ) (s : Bool) : IsLUB (ratios ρ s) 2 := by
  constructor
  · rintro _ ⟨I,t,n,x,_,v,_,rfl⟩
    have g := Flat.flat_gap (by simp [Space]) v
    cases s
    · exact g
    exact (sGap_le v.solvable).trans g
  intro b u
  by_contra! e
  have a : 0 < 2-b := by linarith
  obtain ⟨n,h⟩ := exists_nat_gt (max (4/(2-b)) 2)
  rw [max_lt_iff] at h
  have k : 2 ≤ n := by exact_mod_cast h.2.le
  have : NeZero n := ⟨by omega⟩
  obtain ⟨x,g,c,_,_,w⟩ := thin_annulus r k
  have o : (if s then sGap (Eucl x) else gap (Eucl x)) ≤ b :=
    u ⟨V (Fin n),inferInstance,inferInstance,x,g.inj,g.valid,g.radius,rfl⟩
  have q : sGap (Eucl x) ≤ b := by
    cases s
    · exact (sGap_le g.valid.solvable).trans o
    exact o
  rw [sGap,c,w,Nat.cast_ofNat] at q
  have z : 4/(n:ℝ) < 2-b := (div_lt_iff₀ (by linarith [h.2])).mpr
    (by linarith [(div_lt_iff₀ a).mp h.1])
  linarith [close_two h.2.le]

end
end EpsNets3D.Transversals.Clone
