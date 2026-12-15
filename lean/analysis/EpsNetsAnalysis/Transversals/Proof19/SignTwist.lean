module

public import EpsNetsAnalysis.Transversals.Proof19.SignMarkov

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Signs
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Code Real
variable {A I J P : Type} [Fintype A] [Fintype I] [Fintype J] [Fintype P] {L k h : ℕ}

abbrev Matrix (I : Type) (L : ℕ) := I × Fin L → Bool

def entry (w : Matrix I L) (i : I) (r : Fin L) := sgn (w (i,r))

def corr (w : Matrix I L) (i j : I) := ∑ r, entry w i r * entry w j r

def mirror (b a c : Bool) := if b then decide (a=c) else decide (a≠c)

theorem mirror_value (b a c : Bool) : sgn (mirror b a c) = sgn b * (sgn a * sgn c) := by
  cases b <;> cases a <;> cases c <;> norm_num [sgn,mirror]

def twist (i : I) (b : Bool) (w : Matrix I L) : Matrix I L := fun p =>
  if p.1 = i then w p else mirror b (w (i,p.2)) (w p)

omit [Fintype I] in
theorem involutive (i : I) (b : Bool) : Function.Involutive (twist (L:=L) i b) := by
  intro w
  funext ⟨j,r⟩
  by_cases h : j = i
  · simp [twist,h]
  simp only [twist,h,ite_false,ite_true]
  cases b <;> cases w (i,r) <;> cases w (j,r) <;> rfl

omit [Fintype I] in
theorem convert (w : Matrix I L) (i : I) (b : Bool) (s : Finset I) (h : i ∉ s) :
    total (s ×ˢ univ) (twist i b w) = sgn b * ∑ j ∈ s, corr w i j := by
  rw [total,sum_product,mul_sum]
  refine sum_congr rfl fun j a => ?_
  rw [corr,mul_sum]
  have r : j ≠ i := by rintro rfl;contradiction
  simp [twist,r,mirror_value,entry]

end
end EpsNets3D.Transversals.Hard.Signs
