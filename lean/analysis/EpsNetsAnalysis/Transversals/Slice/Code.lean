module

public import EpsNetsAnalysis.Transversals.Slice.Short

@[expose] public section

namespace EpsNets3D.Transversals.Slice
noncomputable section
open scoped Classical
open Finset

open Polynomial Real Precision
variable {I J : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {b d m n : ℕ} {x y z u v w a r l t : ℝ} {P Q : ℝ[X]}


def alphabet (b : ℕ) : Finset ℝ :=
  (Icc (-(2:ℤ)^b) (2^b) ×ˢ range (2^b)).image (fun z => (z.1:ℝ)/z.2)

theorem letters (h : Short b x) : x ∈ alphabet b := by
  obtain ⟨z,c,a,_,u,rfl⟩ := h
  exact mem_image.mpr ⟨(z,c),mem_product.mpr
    ⟨mem_Icc.mpr ⟨(abs_lt.mp a).1.le,(abs_lt.mp a).2.le⟩,mem_range.mpr u⟩,rfl⟩

theorem letter_bound (h : 1 ≤ b) : (alphabet b).card ≤ 2^(4*b) := by
  apply card_image_le.trans
  rw [card_product,card_range,Int.card_Icc,show 4*b=2*b+b+b by omega,pow_add,pow_add]
  apply Nat.mul_le_mul_right
  have g : (3:ℕ) ≤ 2^(2*b) := (show (3:ℕ) ≤ 2^2 by decide).trans
    (pow_le_pow_right₀ (by decide) (by omega))
  apply le_trans _ (Nat.mul_le_mul_right _ g)
  have eq : (2:ℤ)^b=↑((2:ℕ)^b) := by norm_cast
  rw [eq]
  have p : 0 < (2:ℕ)^b := by positivity
  omega

abbrev Code := (ℝ × ℝ) × (ℝ × ℝ)
def paid (b : ℕ) (q : Code) := ShortPair b q.1 ∧ ShortPair b q.2

omit [DecidableEq I] in
theorem card_code (h : 1 ≤ b) (f : I → Code) (m : ∀ i,paid b (f i)) (p : Function.Injective f) :
    Fintype.card I ≤ 2^(16*b) := by
  let V := alphabet b ×ˢ alphabet b
  have q : univ.image f ⊆ V ×ˢ V := by
    intro x r
    obtain ⟨i,_,rfl⟩ := mem_image.mp r
    exact mem_product.mpr ⟨mem_product.mpr ⟨letters (m i).1.1,letters (m i).1.2⟩,
      mem_product.mpr ⟨letters (m i).2.1,letters (m i).2.2⟩⟩
  have w := card_le_card q
  rw [card_image_of_injective _ p,card_univ,card_product] at w
  have y : V.card ≤ 2^(8*b) := by
    unfold V
    rw [card_product,show 8*b=4*b+4*b by omega,pow_add]
    exact Nat.mul_le_mul (letter_bound h) (letter_bound h)
  rw [show 16*b=8*b+8*b by omega,pow_add]
  exact w.trans (Nat.mul_le_mul y y)


end
end EpsNets3D.Transversals.Slice
