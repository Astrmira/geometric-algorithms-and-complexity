module

public import EpsNetsAnalysis.Transversals.Variance.Lift

@[expose] public section

namespace EpsNets3D.Transversals.Variance
noncomputable section
open scoped Classical
open Finset

variable {H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {P C : Finset H} {v c : H} {r : ℝ}

variable [FiniteDimensional ℝ H]

theorem components (f : H × ℝ →L[ℝ] ℝ) :
    ∃ w : H, ∃ d : ℝ, ∀ (x : H) (t : ℝ), f (x,t) = inner ℝ w x + d*t := by
  let : CompleteSpace H := FiniteDimensional.completeSpace ℝ H
  obtain ⟨w,e⟩ := (InnerProductSpace.toDual ℝ H).surjective
    (f.comp (ContinuousLinearMap.inl ℝ H ℝ))
  refine ⟨w, f (0,1), fun x t => ?_⟩
  have d : inner ℝ w x = f (x,0) := DFunLike.congr_fun e x
  rw [show (x,t) = (x,(0:ℝ)) + t • ((0:H),(1:ℝ)) by simp,map_add,map_smul,d]
  exact congrArg (f (x,0) + ·) (mul_comm _ _)

-- 分离泛函的高度系数即使为零或负数也可以改成正数，且保留统一阈值。
theorem positive_height (hp : P.Nonempty) (h : ¬ Obstruction P C) :
    ∃ (w : H) (d t : ℝ), 0 < d ∧
      (∀ x ∈ P, inner ℝ w x + d*‖x‖^2 < t) ∧
      ∀ y ∈ C, t < inner ℝ w y + d*‖y‖^2 := by
  obtain ⟨p,_,bound⟩ := exists_max_image P (fun x => ‖x‖^2) hp
  obtain ⟨f,a,b,s,e,q⟩ := strict_linear (M := ‖p‖^2) h
  obtain ⟨w,d,u⟩ := components f
  have hx := sq_nonneg ‖p‖
  by_cases k : 0 < d
  · refine ⟨w,d,b,k,fun x h => ?_,fun y h => ?_⟩
    · rw [← u,← add_zero (‖x‖^2)]
      exact (s x h 0 ⟨by linarith,le_rfl⟩).trans e
    · rw [← u]
      exact q _ h
  let z := (b-a)/(‖p‖^2+1)
  have zz : 0 < z := div_pos (sub_pos.mpr e) (by positivity)
  have eq : z * (‖p‖^2+1) = b-a := div_mul_cancel₀ _ (by positivity)
  refine ⟨w,z,b,zz,fun x u₁ => ?_, fun y u₁ => ?_⟩
  · have i := s x u₁ (-(‖x‖^2)) ⟨neg_le_neg (bound x u₁),neg_nonpos.mpr (sq_nonneg _)⟩
    rw [u,add_neg_cancel,mul_zero,add_zero] at i
    linarith [mul_le_mul_of_nonneg_left (bound x u₁) zz.le]
  · have i := q y u₁
    rw [lift,u] at i
    exact i.trans_le (add_le_add_right (mul_le_mul_of_nonneg_right
      ((le_of_not_gt k).trans zz.le) (sq_nonneg _)) _)

theorem separate (hp : P.Nonempty) (h : ¬ Obstruction P C) : Splits P C := by
  obtain ⟨w,d,t,k,s,g⟩ := positive_height hp h
  let c := (-1/(2*d)) • w
  have id (x : H) : d*(‖x-c‖^2-(t/d+‖c‖^2)) = inner ℝ w x + d*‖x‖^2-t := by
    rw [norm_sub_sq_real,real_inner_comm x]
    unfold c
    rw [real_inner_smul_right]
    field_simp
    ring
  refine ⟨c,t/d+‖c‖^2,fun x h => ?_,fun y h => ?_⟩
  · apply lt_of_mul_lt_mul_left _ k.le
    linarith [id x,s x h]
  · apply lt_of_mul_lt_mul_left _ k.le
    linarith [id y,g y h]

theorem splits_iff (hp : P.Nonempty) : Splits P C ↔ ¬ Obstruction P C :=
  ⟨fun f o => o.reject f, separate hp⟩

theorem open_ball (hp : P.Nonempty) : (∃ (c : H) (r : ℝ), 0 < r ∧
    (∀ x ∈ P, ‖x-c‖ < r) ∧ ∀ y ∈ C, r < ‖y-c‖) ↔ ¬ Obstruction P C := by
  rw [← splits_iff hp]
  constructor
  · rintro ⟨c,r,s,m,n⟩
    exact ⟨c,r^2,fun x h => pow_lt_pow_left₀ (m x h) (norm_nonneg _) (by decide),
      fun y h => pow_lt_pow_left₀ (n y h) s.le (by decide)⟩
  · rintro ⟨c,r,m,n⟩
    obtain ⟨x,hx⟩ := hp
    have g := lt_of_le_of_lt (sq_nonneg _) (m x hx)
    exact ⟨c,√r,Real.sqrt_pos.mpr g,
      fun x h => (Real.lt_sqrt (norm_nonneg _)).mpr (m x h),
      fun y h => (Real.sqrt_lt (by exact g.le) (by
        nlinarith [norm_nonneg (y-c),n y h])).mpr (n y h)⟩

end
end EpsNets3D.Transversals.Variance
