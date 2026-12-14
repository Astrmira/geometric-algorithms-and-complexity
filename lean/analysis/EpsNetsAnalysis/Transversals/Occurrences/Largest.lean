module

public import EpsNetsAnalysis.Transversals.Occurrences.Charge
public import EpsNetsAnalysis.Transversals.Cross.Part

@[expose] public section

namespace EpsNets3D.Transversals.Occurrences
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J α β : Type} {X : Finset I} {A : Finset J} {Z : Finset α}
  {U : α → Finset I} {F : α → ℝ} {k : J → α} {w : ℝ}


variable [DecidableEq α] {f : I → α} {q r : ℝ}

theorem largest (p : 0 < q) (t : 0 < r) (u : 0 < w)
    (c : ((X.image f).card:ℝ) ≤ w) (b : r/q ≤ (X.card:ℝ)) :
    ∃ x ∈ X,r/(q*w) ≤ (Cross.part X f x).card := by
  have a := card_pos.mp (Nat.cast_pos.mp ((div_pos t p).trans_le b))
  obtain ⟨x,m,h⟩ := exists_max_image X (fun x => (Cross.part X f x).card) a
  have y : (X.card:ℝ) = ∑ i ∈ X.image f,∑ _x ∈ X.filter (fun x => f x=i),(1:ℝ) := by
    rw [sum_fiberwise_of_maps_to (show ∀ x ∈ X,f x ∈ X.image f from
      fun _ s => mem_image_of_mem _ s),sum_const,nsmul_eq_mul,mul_one]
  have e (i) (d : i ∈ X.image f) :
      (∑ _x ∈ X.filter (fun x => f x=i),(1:ℝ)) ≤ (Cross.part X f x).card := by
    obtain ⟨z,k,rfl⟩ := mem_image.mp d
    rw [sum_const,nsmul_eq_mul,mul_one]
    apply Nat.cast_le.mpr
    convert h z k using 2
    ext v
    rw [mem_filter,Cross.mem]
  refine ⟨x,m,?_⟩
  have s := (b.trans_eq y).trans (sum_le_sum e)
  rw [sum_const,nsmul_eq_mul] at s
  rw [←div_div,div_le_iff₀' u]
  exact s.trans (mul_le_mul_of_nonneg_right c (Nat.cast_nonneg _))

end
end EpsNets3D.Transversals.Occurrences
