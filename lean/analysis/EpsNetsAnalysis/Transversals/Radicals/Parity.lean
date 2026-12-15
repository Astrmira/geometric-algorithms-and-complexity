module

public import EpsNetsAnalysis.Transversals.Radicals.Field

@[expose] public section

namespace EpsNets3D.Transversals.Radicals
noncomputable section
open scoped Classical
open Finset

open Polynomial
variable {I J : Type} {K L : Subfield ℝ} {x y c r : ℝ}


variable {F : Type} [Field F] {a : I → F} {S : Finset I}

theorem one_root (h : Function.Injective a) {i : I} (e : i ∈ S) :
    rootMultiplicity (a i) (∏ j ∈ S,(X - C (a j))) = 1 := by
  let q := ∏ j ∈ S.erase i,(X - C (a j))
  have l : ¬q.IsRoot (a i) := by
    rw [IsRoot.def]
    unfold q
    rw [eval_prod]
    apply prod_ne_zero_iff.mpr
    intro j m
    rw [eval_sub,eval_X,eval_C]
    exact sub_ne_zero.mpr (h.ne (mem_erase.mp m).1.symm)
  have w : q ≠ 0 := prod_ne_zero_iff.mpr fun _ _ => X_sub_C_ne_zero _
  rw [← mul_prod_erase S _ e]
  change rootMultiplicity (a i) ((X-C (a i))*q) = 1
  rw [rootMultiplicity_mul (mul_ne_zero (X_sub_C_ne_zero _) w),
    rootMultiplicity_eq_zero l,rootMultiplicity_X_sub_C,ite_eq_left rfl,add_zero]

/-- 每个不同的一次因子出现一次，和有理函数平方的偶重数矛盾。 -/
theorem odd (h : Function.Injective a) (e : S.Nonempty) (p q : F[X]) (v : q ≠ 0) :
    p*p ≠ q*q * ∏ j ∈ S,(X - C (a j)) := by
  intro f
  obtain ⟨i,o⟩ := e
  have m : (∏ j ∈ S,(X - C (a j))) ≠ 0 :=
    prod_ne_zero_iff.mpr fun _ _ => X_sub_C_ne_zero _
  have b := mul_ne_zero (mul_ne_zero v v) m
  have z : p*p ≠ 0 := f ▸ b
  have g := congrArg (rootMultiplicity (a i)) f
  rw [rootMultiplicity_mul z,rootMultiplicity_mul b,rootMultiplicity_mul (mul_ne_zero v v),
    one_root h o] at g
  omega

end
end EpsNets3D.Transversals.Radicals
