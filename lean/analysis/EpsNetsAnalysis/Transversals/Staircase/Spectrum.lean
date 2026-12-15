module

public import EpsNetsAnalysis.Transversals.Staircase.Integrate
public import Mathlib.Analysis.InnerProductSpace.SingularValues

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

open Module
open scoped RealInnerProductSpace

variable {E ι : Type} [NormedAddCommGroup E] [InnerProductSpace ℝ E]
  [FiniteDimensional ℝ E] [Fintype ι] {m n : ℕ}
  (T : E →ₗ[ℝ] EuclideanSpace ℝ ι)

-- T 为未经缩放的求值映射。Mathlib 的奇异值从 0 编号。
def axes (hn : finrank ℝ E = n) : OrthonormalBasis (Fin n) ℝ E :=
  T.isSymmetric_adjoint_comp_self.eigenvectorBasis hn

theorem axis_energy (hn : finrank ℝ E = n) (i : Fin n) :
    ‖T (axes T hn i)‖^2 = (T.singularValues i.val)^2 := by
  rw [← real_inner_self_eq_norm_sq, ← LinearMap.adjoint_inner_left,
    ← LinearMap.comp_apply, axes,
    T.isSymmetric_adjoint_comp_self.apply_eigenvectorBasis hn i,
    real_inner_smul_left, OrthonormalBasis.inner_eq_one, mul_one, T.sq_singularValues_fin hn i]
  rfl

theorem diagonal_energy (hn : finrank ℝ E = n) (v : E) :
    ‖T v‖^2 = ∑ i : Fin n, T.singularValues i.val ^ 2 * ⟪v,axes T hn i⟫ ^ 2 := by
  let b := axes T hn
  rw [← real_inner_self_eq_norm_sq, ← LinearMap.adjoint_inner_right,
    ← b.sum_inner_mul_inner]
  apply sum_congr rfl
  intro i _
  have hi := T.isSymmetric_adjoint_comp_self.eigenvectorBasis_apply_self_apply hn v i
  change b.repr ((T.adjoint ∘ₗ T) v) i = _ * b.repr v i at hi
  rw [OrthonormalBasis.repr_apply_apply, OrthonormalBasis.repr_apply_apply] at hi
  rw [← LinearMap.comp_apply,hi,T.sq_singularValues_fin hn i, real_inner_comm (b i) v]
  change ⟪b i,v⟫ * (T.isSymmetric_adjoint_comp_self.eigenvalues hn i * ⟪b i,v⟫) = _
  ring

-- 取最后 m 个右奇异向量，所有方向的总能量至多是边界奇异值平方的 m 倍。
theorem right_tail (hn : finrank ℝ E = n) (hm : m ≤ n) :
    ∃ f : Fin m → E, Orthonormal ℝ f ∧
      (∑ i, ‖T (f i)‖^2) ≤ m * (T.singularValues (n-m))^2 := by
  let j : Fin m → Fin n := fun i => ⟨n-m+i.val, by omega⟩
  have hj : Function.Injective j := by
    intro x y he
    have hw := congrArg Fin.val he
    change n-m+x.val = n-m+y.val at hw
    exact Fin.ext (by omega)
  refine ⟨(axes T hn) ∘ j, (axes T hn).orthonormal.comp j hj, ?_⟩
  calc
    _ ≤ ∑ _i : Fin m, (T.singularValues (n-m))^2 := by
      refine sum_le_sum fun i _ => ?_
      rw [Function.comp_apply, axis_energy T hn]
      exact pow_le_pow_left₀ (T.singularValues_nonneg _)
        (T.singularValues_antitone (by simp [j])) 2
    _ = _ := by simp

-- 用贝塞尔不等式做逆向估计。前 n-m+1 个坐标必吸收至少一个单位的投影质量。
theorem lower_energy [NeZero m] (hn : finrank ℝ E = n) (hm : m ≤ n)
    {f : Fin m → E} (hf : Orthonormal ℝ f) :
    (T.singularValues (n-m))^2 ≤ ∑ j, ‖T (f j)‖^2 := by
  let b := axes T hn
  let L : Finset (Fin n) := univ.filter fun i => n-m < i.val
  let w : Fin n → ℝ := fun i => ∑ j, ⟪f j,b i⟫^2
  have hw : ∀ i, 0 ≤ w i := fun i => sum_nonneg fun _ _ => sq_nonneg _
  have hu : ∀ i, w i ≤ 1 := by
    intro i
    have ha := hf.sum_inner_products_le (x := b i) (s := univ)
    simpa [w, b.orthonormal.norm_eq_one] using ha
  have hsum : ∑ i, w i = (m:ℝ) := by
    unfold w
    rw [sum_comm]
    simp_rw [b.sum_sq_inner_left, hf.norm_eq_one]
    simp
  have hL : L.card + 1 ≤ m := by
    have hm' : 0 < m := NeZero.pos m
    have hu' : L.card ≤ (range (m-1)).card := by
      refine card_le_card_of_injOn (fun i : Fin n => i.val-(n-m+1)) ?_ ?_
      · intro i hi
        have hi' := (mem_filter.mp hi).2
        exact mem_range.mpr (by change i.val-(n-m+1) < m-1; omega)
      intro i hi j hj hab
      have hi' := (mem_filter.mp hi).2
      have hj' := (mem_filter.mp hj).2
      change i.val-(n-m+1) = j.val-(n-m+1) at hab
      exact Fin.ext (by omega)
    rw [card_range] at hu'
    omega
  have hW : 1 ≤ ∑ i ∈ univ \ L, w i := by
    have he : ∑ i ∈ L, w i ≤ (L.card:ℝ) := by
      calc
        _ ≤ ∑ _i ∈ L, (1:ℝ) := sum_le_sum fun i _ => hu i
        _ = _ := by simp
    have he' := sum_sdiff (subset_univ L) (f := w)
    have hL' : (L.card:ℝ)+1 ≤ m := by exact_mod_cast hL
    linarith
  simp_rw [diagonal_energy T hn]
  rw [sum_comm]
  calc
    _ ≤ (T.singularValues (n-m))^2 * ∑ i ∈ univ \ L, w i :=
      le_mul_of_one_le_right (sq_nonneg _) hW
    _ ≤ ∑ i ∈ univ \ L, (T.singularValues i.val)^2 * w i := by
      rw [mul_sum]
      refine sum_le_sum fun i hi => mul_le_mul_of_nonneg_right ?_ (hw i)
      have hne : ¬ n-m < i.val := fun h => (mem_sdiff.mp hi).2 (mem_filter.mpr ⟨mem_univ _,h⟩)
      exact pow_le_pow_left₀ (T.singularValues_nonneg _) (T.singularValues_antitone (le_of_not_gt hne)) 2
    _ ≤ ∑ i, (T.singularValues i.val)^2 * w i :=
      sum_le_sum_of_subset_of_nonneg sdiff_subset fun i _ _ => mul_nonneg (sq_nonneg _) (hw i)
    _ = _ := by simp only [b,w,mul_sum]

end
end EpsNets3D.Transversals.Staircase
