module

public import Mathlib.Analysis.Calculus.Deriv.MeanValue
public import Mathlib.Analysis.Calculus.Deriv.Pow
public import Mathlib.Analysis.Calculus.Deriv.Add
public import Mathlib.Analysis.Calculus.Deriv.Mul
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring

@[expose] public section

namespace EpsNets3D.Transversals
noncomputable section
open scoped Classical
open Finset

variable {α : Type}

/-- 按给定权重独立有放回抽样。只在计算末端收益时合并重复点。 -/
def draws (S : Finset α) (w : α → ℝ) : ℕ → (Finset α → ℝ) → ℝ
  | 0, F => F ∅
  | k + 1, F => ∑ x ∈ S, w x * draws S w k (fun T => F (insert x T))

theorem draws_nonneg (S : Finset α) (w : α → ℝ) (hw : ∀ y ∈ S, 0 ≤ w y)
    (k : ℕ) (F : Finset α → ℝ) (hF : ∀ T, 0 ≤ F T) : 0 ≤ draws S w k F := by
  induction k generalizing F with
  | zero => exact hF ∅
  | succ k ih =>
    rw [draws]
    exact sum_nonneg fun x hx => mul_nonneg (hw x hx) (ih _ fun T => hF _)

theorem draws_mass (S : Finset α) (w : α → ℝ) (k : ℕ) :
    draws S w k (fun _ => 1) = (∑ x ∈ S, w x) ^ k := by
  induction k with
  | zero => simp [draws]
  | succ k ih => rw [draws]; simp_rw [ih]; rw [← sum_mul, pow_succ']

private def vary (w : α → ℝ) (x : α) (t : ℝ) (y : α) := if x = y then t else w y

private theorem vary_zero (S : Finset α) (w : α → ℝ) (x : α) (hx : x ∈ S)
    (k : ℕ) (F : Finset α → ℝ) :
    draws S (vary w x 0) k F = draws (S.erase x) w k F := by
  induction k generalizing F with
  | zero => rfl
  | succ k ih =>
    rw [draws, draws, ← add_sum_erase _ _ hx]
    simp only [vary, ite_true, zero_mul, zero_add]
    refine sum_congr rfl fun y hy => ?_
    rw [ite_eq_right (Ne.symm (mem_erase.mp hy).1), ← ih]

/-- 对一个原子权重求导。每个可能的抽样位置都给出同一个余项。 -/
private theorem draw_deriv (S : Finset α) (w : α → ℝ) (x : α) (hx : x ∈ S)
    (k : ℕ) (F : Finset α → ℝ) (t : ℝ) :
    HasDerivAt (fun z => draws S (vary w x z) (k+1) F)
      (((k:ℝ)+1) * draws S (vary w x t) k (fun T => F (insert x T))) t := by
  have dw (y : α) : HasDerivAt (fun z => vary w x z y) (if x = y then (1:ℝ) else 0) t := by
    by_cases h : x = y
    · simpa [vary,h] using (hasDerivAt_id' t)
    · simpa [vary,h] using (hasDerivAt_const t (w y))
  induction k generalizing F with
  | zero =>
    have d := HasDerivAt.fun_sum (u := S) (fun y _ => (dw y).mul_const (F {y}))
    simpa only [draws, insert_empty_eq, Nat.cast_zero, zero_add, one_mul, ite_mul, zero_mul,
      sum_ite_eq, ite_eq_left hx] using d
  | succ k ih =>
    let G := fun y (T : Finset α) => F (insert y T)
    have d := HasDerivAt.fun_sum (u := S) fun y _ => (dw y).mul (ih (G y))
    rw [show (fun z => draws S (vary w x z) (k+1+1) F) =
      (fun z => ∑ y ∈ S, vary w x z y * draws S (vary w x z) (k+1) (G y)) from rfl]
    convert d using 1
    simp only [sum_add_distrib, ite_mul, zero_mul, one_mul, sum_ite_eq, ite_eq_left hx,
      Nat.cast_succ]
    change ((k:ℝ)+1+1) * draws S (vary w x t) (k+1) (G x) = _
    rw [add_mul, one_mul, add_comm]
    apply congrArg (_ + ·)
    rw [draws, mul_sum]
    refine sum_congr rfl fun y _ => ?_
    simp only [G, insert_comm x y, mul_left_comm]

/-- 给定有限个投影方向，截取不超过样本投影最大值的区域。 -/
def hull (fs : List (α → ℝ)) (T : Finset α) (y : α) : Prop :=
  ∀ f ∈ fs, ∃ x ∈ T, f y ≤ f x

/-- 有限加权版四次抽样引理的任意维推广。按投影个数归纳，
再按支持集大小归纳。只改变最大点的权重，因此并列和重复抽样都无需破平局。 -/
theorem trim_lower (fs : List (α → ℝ)) (S : Finset α) (w : α → ℝ)
    (θ : ℝ) (F : Finset α → ℝ) (ht : 0 < θ) (hw : ∀ y ∈ S, 0 ≤ w y)
    (hm : θ ≤ ∑ y ∈ S, w y) (hn : ∀ T, 0 ≤ F T)
    (hf : ∀ T, θ ≤ ∑ y ∈ S.filter (hull fs T), w y → 1 ≤ F T) :
    (∑ y ∈ S, w y - θ) ^ fs.length ≤ draws S w fs.length F := by
  induction fs generalizing S w F with
  | nil =>
    simp only [List.length_nil, pow_zero, draws]
    apply hf
    have h : S.filter (hull [] (∅ : Finset α)) = S :=
      filter_true_of_mem (fun _ _ _ ha => by simp at ha)
    rwa [h]
  | cons f fs ih =>
    simp only [List.length_cons]
    induction S using Finset.strongInductionOn generalizing w with
    | _ S recS =>
      have ne : S.Nonempty := by
        by_contra h
        simp [not_nonempty_iff_eq_empty.mp h] at hm
        exact ht.not_ge hm
      obtain ⟨x,hx,hmax⟩ := exists_max_image S f ne
      let B := S.erase x
      let b := ∑ y ∈ B, w y
      have hsum : b + w x = ∑ y ∈ S, w y := sum_erase_add S w hx
      let u := max 0 (θ-b)
      have hu : 0 ≤ u := le_max_left _ _
      have ux : u ≤ w x := max_le (hw x hx) (by linarith)
      let G := fun T : Finset α => F (insert x T)
      let k := fs.length
      let g := fun t => draws S (vary w x t) (k+1) F - (b+t-θ)^(k+1)
      let dg := fun t => ((k:ℝ)+1) * draws S (vary w x t) k G -
        ((k:ℝ)+1) * (b+t-θ)^k
      have deriv (t : ℝ) : HasDerivAt g (dg t) t := by
        have dh : HasDerivAt (fun z : ℝ => b+z-θ) 1 t :=
          ((hasDerivAt_id' t).const_add b).sub_const θ
        have dp : HasDerivAt (fun z : ℝ => (b+z-θ)^(k+1))
            (((k:ℝ)+1)*(b+t-θ)^k) t := by
          simpa only [Pi.pow_apply, Nat.cast_succ, Nat.add_sub_cancel, mul_one] using!
            dh.pow (k+1)
        exact (draw_deriv S w x hx k F t).sub dp
      have mono : MonotoneOn g (Set.Icc u (w x)) := by
        apply monotoneOn_of_hasDerivWithinAt_nonneg (convex_Icc _ _)
          (fun t _ => (deriv t).continuousAt.continuousWithinAt)
          (fun t _ => (deriv t).hasDerivWithinAt)
        intro t ht'
        obtain ⟨lo,hi⟩ := Set.mem_Icc.mp (interior_subset ht')
        have hvt : ∀ y ∈ S, 0 ≤ vary w x t y := by
          intro y hy
          unfold vary
          split
          · exact hu.trans lo
          · exact hw y hy
        have mass : ∑ y ∈ S, vary w x t y = b+t := by
          rw [← sum_erase_add _ _ hx]
          refine congrArg₂ (· + ·) (sum_congr rfl fun y hy => ?_) ?_
          · exact ite_eq_right (Ne.symm (mem_erase.mp hy).1)
          · simp [vary]
        unfold dg
        apply sub_nonneg.mpr
        apply mul_le_mul_of_nonneg_left _ (by positivity)
        rw [← mass]
        refine ih S (vary w x t) G hvt (by rw [mass]; linarith [show θ-b ≤ u from le_max_right _ _])
          (fun T => hn _) ?_
        intro T hT
        apply hf
        apply hT.trans
        apply le_trans (b := ∑ y ∈ S.filter (hull fs T), w y)
        · apply sum_le_sum
          intro y _
          unfold vary
          split
          · subst y; exact hi
          · exact le_rfl
        · apply sum_le_sum_of_subset_of_nonneg _ (fun y hy _ => hw y (mem_filter.mp hy).1)
          intro y hy
          obtain ⟨ys,yt⟩ := mem_filter.mp hy
          refine mem_filter.mpr ⟨ys,?_⟩
          intro a ha
          rcases List.mem_cons.mp ha with rfl|ha
          · exact ⟨x,mem_insert_self _ _,hmax y ys⟩
          obtain ⟨z,hz,h⟩ := yt a ha
          exact ⟨z, mem_insert_of_mem hz,h⟩
      have start : 0 ≤ g u := by
        unfold g
        apply sub_nonneg.mpr
        by_cases e : θ ≤ b
        · have u0 : u = 0 := max_eq_left (by linarith)
          rw [u0, add_zero, vary_zero S w x hx]
          apply recS B (erase_ssubset hx) w (fun y hy => hw y (mem_erase.mp hy).2) e
          intro T hT
          exact hf T (hT.trans (sum_le_sum_of_subset_of_nonneg
            (filter_subset_filter _ (erase_subset _ _))
            (fun y hy _ => hw y (mem_filter.mp hy).1)))
        · have eq : b+u-θ = 0 := by
            rw [show u = θ-b from max_eq_right (by linarith)]
            ring
          rw [eq,zero_pow (by omega)]
          apply draws_nonneg _ _ _ _ _ hn
          intro y hy
          unfold vary
          split
          · exact hu
          · exact hw y hy
      have last := start.trans (mono (Set.left_mem_Icc.mpr ux) (Set.right_mem_Icc.mpr ux) ux)
      have orig : vary w x (w x) = w := by
        funext y
        unfold vary
        split
        · subst y; rfl
        · rfl
      unfold g at last
      rw [orig, hsum] at last
      exact sub_nonneg.mp last

end
end EpsNets3D.Transversals
