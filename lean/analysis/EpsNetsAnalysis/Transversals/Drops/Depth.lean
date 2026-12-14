module

public import EpsNetsAnalysis.Transversals.Occurrences.Charge

@[expose] public section

namespace EpsNets3D.Transversals.Drops
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J α β γ : Type} {X : Finset I} {A : Finset J}
  {i j D m N : ℕ} {v w u K : ℝ} {t : J → ℤ} {r : J → ℝ}


def allowance (m : ℕ) (v K : ℝ) := m*(1+v/K)

theorem short {B : Finset J} (h : Set.InjOn t B) (g : ∀ x ∈ B,∀ y ∈ B,t y < t x+m) :
    B.card ≤ m := by
  rcases B.eq_empty_or_nonempty with e|e
  · simp [e]
  obtain ⟨x,p,l⟩ := exists_min_image B t e
  have q : B.image t ⊆ Ico (t x) (t x+m) := by
    intro z b
    obtain ⟨y,c,rfl⟩ := mem_image.mp b
    exact mem_Ico.mpr ⟨l y c,g x p y c⟩
  rw [←card_image_of_injOn h]
  exact (card_le_card q).trans_eq (by simp [Int.card_Ico])

/-- 每个对数桶内的有效深度严格落在不足 m 步的范围内。 -/
theorem count (h : Set.InjOn t A) (e : 0 < K) (u : 0 ≤ v)
    (b : ∀ x ∈ A,0 ≤ r x ∧ r x ≤ v)
    (g : ∀ x ∈ A,∀ y ∈ A,t x+m ≤ t y → r y+K ≤ r x) :
    (A.card:ℝ) ≤ allowance m v K := by
  let f := fun x => ⌊r x/K⌋₊
  let Y := range (⌊v/K⌋₊+1)
  have a : ∀ x ∈ A,f x ∈ Y := fun x p =>
    mem_range.mpr (Nat.lt_succ_of_le (Nat.floor_mono
      (div_le_div_of_nonneg_right (b x p).2 e.le)))
  have c (y : ℕ) (_ : y ∈ Y) : (A.filter fun x => f x=y).card ≤ m := by
    apply short (h.mono (filter_subset _ A))
    intro j l k z
    obtain ⟨d,l₀⟩ := mem_filter.mp l
    obtain ⟨q,p⟩ := mem_filter.mp z
    by_contra! s
    have r₀ := g j d k q s
    have r₁ : r k/K+1 ≤ r j/K := by
      rw [le_div_iff₀ e,add_mul,div_mul_cancel₀ _ e.ne',one_mul]
      exact r₀
    have w := Nat.floor_mono r₁
    rw [Nat.floor_add_one (div_nonneg (b k q).1 e.le)] at w
    change f k + 1 ≤ f j at w
    omega
  have z := Occurrences.charge (g:=f) (n:=fun _ => m) (u:=fun _ => 1)
    a c (by intros;norm_num) (w:=m) (by intros;simp)
  simp only [sum_const,nsmul_eq_mul,mul_one,Y,card_range,Nat.cast_add,Nat.cast_one] at z
  apply z.trans
  unfold allowance
  rw [mul_comm,add_comm]
  exact mul_le_mul_of_nonneg_left (add_le_add_right (Nat.floor_le (div_nonneg u e.le)) _)
    (Nat.cast_nonneg _)

end
end EpsNets3D.Transversals.Drops
