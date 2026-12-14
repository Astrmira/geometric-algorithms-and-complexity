module

public import EpsNetsAnalysis.Transversals.Cross.Ratio

@[expose] public section

namespace EpsNets3D.Transversals.Cross
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J α β γ ζ : Type} {X A B Y : Finset I} {x y : I}
  {f : I → α} {g : I → β} {c : I → γ} {t : I → ζ}
  {d i j k l a b p n D : ℕ} {K M w u v : ℝ}


/-- 父块内逐行对列大小取和。只出现过的行列对才计入，故无需独立性。 -/
theorem cross_cost (r : ∀ x ∈ X,∀ y ∈ X,f x = f y → t x = t y)
    (s : ∀ x ∈ X,∀ y ∈ X,g x = g y → t x = t y)
    (h : ∀ x ∈ X,part X c x = part X (pair f g) x) :
    ∑ x ∈ X,((part X f x).card:ℝ)*
      (((part X g x).card:ℝ)*((part X c x).card:ℝ)⁻¹*((part X t x).card:ℝ)⁻¹) ≤ X.card := by
  rw [distribute]
  apply (sum_le_sum (g:=fun _ => (1:ℝ)) ?_).trans_eq
  · rw [sum_const,nsmul_eq_mul,mul_one]
  intro y u
  have p := pos t u
  have q := average (part X f y) (part X t y) g
  apply le_trans _ ((mul_le_mul_of_nonneg_right q (inv_nonneg.mpr p.le)).trans_eq
    (mul_inv_cancel₀ p.ne'))
  rw [sum_mul]
  refine le_of_eq (sum_congr rfl fun x m => ?_)
  have z := Cross.refine r u m
  have a := (mem.mp m).2
  have b := (mem.mp z).2
  rw [localise s z,h x (sub f _ m),←nested,same X a,same X b]

theorem markov {z : I → ℝ} (h : ∀ x ∈ X,0 ≤ z x) (q : (∑ x ∈ X,z x) ≤ u)
    (m : A ⊆ X) (k : ∀ x ∈ A,v ≤ z x) :
    v*A.card ≤ u := by
  have p := (sum_le_sum k).trans (sum_le_sum_of_subset_of_nonneg m fun x y _ => h x y)
  rw [sum_const,nsmul_eq_mul,mul_comm] at p
  exact p.trans q

end
end EpsNets3D.Transversals.Cross
