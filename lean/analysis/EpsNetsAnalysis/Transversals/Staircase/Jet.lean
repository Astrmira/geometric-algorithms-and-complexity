module

public import EpsNetsAnalysis.Transversals.Vander.Matrix

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

variable {n : ℕ} {x c : Fin (n+1) → ℝ}

-- 删除任意一列后，低阶矩若全零，剩余的权重只能全零。
theorem all_weights (hx : Function.Injective x)
    (hlo : ∀ i : Fin n, (∑ j, c j * x j ^ i.val) = 0)
    (hhi : (∑ j, c j * x j ^ n) = 1) (k : Fin (n+1)) : c k ≠ 0 := by
  intro hk
  have hu : c ∘ k.succAbove = 0 := by
    apply Matrix.eq_zero_of_forall_pow_sum_mul_pow_eq_zero
      (hx.comp Fin.succAbove_right_injective)
    intro i
    have hz := hlo i
    rw [Fin.sum_univ_succAbove _ k,hk,zero_mul,zero_add] at hz
    exact hz
  have hb : ∀ j, c (k.succAbove j) = 0 := fun j => congrFun hu j
  rw [Fin.sum_univ_succAbove _ k,hk,zero_mul,zero_add] at hhi
  simp [hb] at hhi

-- 可变切平面法向行的每个插值系数都非零。参数 n=4 对应五列球面坐标。
theorem osculating (hx : Function.Injective x) :
    ∃ c : Fin (n+1) → ℝ, (∀ k, c k ≠ 0) ∧
      (∀ i : Fin n, (∑ j, c j * x j ^ i.val) = 0) ∧
      (∑ j, c j * x j ^ n) = 1 := by
  let V := Matrix.vandermonde x
  let c := fun j => V⁻¹ (Fin.last n) j
  have he : V⁻¹ * V = 1 :=
    Matrix.nonsing_inv_mul _ (isUnit_iff_ne_zero.mpr (Matrix.det_vandermonde_ne_zero_iff.mpr hx))
  have hs (i : Fin (n+1)) :
      ∑ j, c j * x j ^ i.val = if Fin.last n = i then 1 else 0 := by
    have hh := congrArg (fun m : Matrix (Fin (n+1)) (Fin (n+1)) ℝ => m (Fin.last n) i) he
    simpa only [Matrix.mul_apply,V,c, Matrix.vandermonde_apply,Matrix.one_apply] using hh
  have hl (i : Fin n) : ∑ j, c j * x j ^ i.val = 0 := by
    have hn : Fin.last n ≠ i.castSucc := (Fin.castSucc_ne_last i).symm
    simpa [hn] using hs i.castSucc
  have hh : ∑ j, c j * x j ^ n = 1 := by simpa using hs (Fin.last n)
  exact ⟨c,all_weights hx hl hh,hl,hh⟩

-- 主导项大于其余行范数的和时，取消不可能吞掉法向量。
theorem dominant {E : Type} [NormedAddCommGroup E] (f : Fin (n+1) → E)
    (k : Fin (n+1)) {L : ℝ}
    (h : L + (∑ j, ‖f (k.succAbove j)‖) ≤ ‖f k‖) :
    L ≤ ‖∑ j, f j‖ := by
  rw [Fin.sum_univ_succAbove _ k]
  have hh := norm_sum_le (s := univ) (f := fun j => f (k.succAbove j))
  have ht := norm_sub_norm_le (f k) (-(∑ j, f (k.succAbove j)))
  rw [norm_neg,sub_neg_eq_add] at ht
  linarith

end
end EpsNets3D.Transversals.Staircase
