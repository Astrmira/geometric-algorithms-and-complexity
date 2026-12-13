module

public import EpsNetsAnalysis.Transversals.Probability.Absent

@[expose] public section

namespace EpsNets3D.Transversals.Prob
noncomputable section
open scoped Classical
open Finset

variable {I : Type} [DecidableEq I]

def flipOne (i : I) (x : I → Bool) := Function.update x i (!x i)

theorem flip_other (i : I) (x : I → Bool) (j : I) (h : j ≠ i) :
    flipOne i x j = x j := Function.update_of_ne h _ _

@[simp] theorem flip_self (i : I) (x : I → Bool) : flipOne i x i = !x i :=
  Function.update_self ..

theorem flip_twice (i : I) (x : I → Bool) : flipOne i (flipOne i x) = x := by
  funext j
  by_cases h : j = i
  · subst j;simp
  rw [flip_other _ _ _ h,flip_other _ _ _ h]

variable [Fintype I]

theorem Bias.prior_pair (a : Bias) (i : I) (x : I → Bool) :
    (1-a.p)*((a.prior I).mass x + (a.prior I).mass (flipOne i x)) ≤ (a.prior I).mass x := by
  let f := fun j => a.law.mass (x j)
  let g := fun j => a.law.mass (flipOne i x j)
  have eq : ∏ j ∈ univ.erase i, g j = ∏ j ∈ univ.erase i, f j := by
    apply prod_congr rfl
    intro j hj
    simp [g,f,flip_other i x j (mem_erase.mp hj).1]
  have pos : 0 ≤ ∏ j ∈ univ.erase i, f j := prod_nonneg fun _ _ => a.law.nonneg _
  change (1-a.p)*((∏ j, f j) + (∏ j, g j)) ≤ ∏ j, f j
  rw [← mul_prod_erase _ f (mem_univ i),← mul_prod_erase _ g (mem_univ i),eq,← add_mul,← mul_assoc]
  apply mul_le_mul_of_nonneg_right _ pos
  cases e : x i <;> simp [f,g,law,bern,chance,e]; linarith [a.half]

/-- 给定其余符号后，若两个相反真值面对同一观测，最小错误概率是 1-p。 -/
theorem Bias.pair_lower (a : Bias) (i : I) (f : (I → Bool) → ℝ)
    (pos : ∀ x, 0 ≤ f x) (comp : ∀ x, f x + f (flipOne i x) = 1) :
    1-a.p ≤ (a.prior I).avg f := by
  let w := (a.prior I).mass
  let e : Equiv.Perm (I → Bool) := ⟨flipOne i,flipOne i, flip_twice i,flip_twice i⟩
  have h (x) : (1-a.p)*(w x+w (e x)) ≤ w x*f x + w (e x)*f (e x) := by
    have u : (1-a.p)*(w x+w (e x)) ≤ w (e x) := by
      simpa only [flip_twice,add_comm] using! a.prior_pair i (flipOne i x)
    have v := add_le_add (mul_le_mul_of_nonneg_right (a.prior_pair i x) (pos x))
      (mul_le_mul_of_nonneg_right u (pos (e x)))
    change (1-a.p)*(w x+w (e x))*f x + (1-a.p)*(w x+w (e x))*f (e x) ≤ _ at v
    rw [← mul_add,show f x + f (e x) = 1 from comp x,mul_one] at v
    exact v
  have s := sum_le_sum (s := univ) fun x _ => h x
  rw [← mul_sum,sum_add_distrib,sum_add_distrib,Equiv.sum_comp e w,
    Equiv.sum_comp e (fun x => w x*f x),show ∑ x, w x = 1 from (a.prior I).total] at s
  change 1-a.p ≤ ∑ x, w x*f x
  linarith

end
end EpsNets3D.Transversals.Prob
