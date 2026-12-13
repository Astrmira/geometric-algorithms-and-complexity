module

public import EpsNetsAnalysis.Transversals.QuadWeights

@[expose] public section

namespace EpsNets3D.Transversals
noncomputable section
open scoped Classical
open Finset

/-- 按矩形的整数重数计算深度。闭包围盒压缩后的矩形允许退化和重复。 -/
def Deep (A : Family) (b : ℕ) : Prop :=
  ∀ d : Set Point → ℕ, ∃ x : Point, (∑ R ∈ A, (d R : ℝ)) ≤
    (b:ℝ) * ∑ R ∈ A, if x ∈ R then (d R : ℝ) else 0

private def addPoint (S : Finset Point) (w : Point → ℝ) (x y : Point) :=
  (if y ∈ S then w y else 0) + if x = y then 1 else 0

private theorem add_point_sum (S : Finset Point) (w : Point → ℝ) (x : Point) (f : Point → ℝ) :
    (∑ y ∈ insert x S, addPoint S w x y * f y) = (∑ y ∈ S, w y * f y) + f x := by
  have h : (insert x S).filter (· ∈ S) = S := by ext y; simp
  simp only [addPoint,add_mul,ite_mul,zero_mul,one_mul,sum_add_distrib,sum_ite_eq,
    mem_insert_self,ite_true]
  rw [← sum_filter,h]

private theorem add_point_mass (S : Finset Point) (w : Point → ℝ) (x : Point) (R : Set Point) :
    mass (insert x S) (addPoint S w x) R = mass S w R + if x ∈ R then 1 else 0 := by
  simpa only [mass,sum_filter,mul_ite,mul_one,mul_zero] using
    add_point_sum S w x (fun y => if y ∈ R then 1 else 0)

private def next (b : ℕ) (x : Point) (d : Set Point → ℕ) (R : Set Point) :=
  d R + 1 - if x ∈ R then b else 0

private theorem next_sq (b : ℕ) (x : Point) (d : Set Point → ℕ) (R : Set Point) :
    (next b x d R : ℝ)^2 ≤ (d R : ℝ)^2 + (1+(b:ℝ)^2) +
      2*((d R : ℝ) - b*(if x ∈ R then (d R : ℝ) else 0)) := by
  unfold next
  split
  · by_cases e : b ≤ d R + 1
    · rw [Nat.cast_sub e]
      push_cast
      nlinarith [Nat.cast_nonneg (α := ℝ) b]
    · rw [Nat.sub_eq_zero_of_le (by omega : d R + 1 ≤ b),Nat.cast_zero]
      nlinarith [sq_nonneg ((d R:ℝ) - b),Nat.cast_nonneg (α := ℝ) (d R)]
  · rw [Nat.sub_zero]
    push_cast
    nlinarith [sq_nonneg (b:ℝ)]

/-- 用整数缺额作重数。每一步取一个深点，缺额平方和至多线性增长。 -/
theorem depth_steps {A : Family} {b : ℕ} (dep : Deep A b) (n : ℕ) :
    ∃ (S : Finset Point) (w : Point → ℝ) (d : Set Point → ℕ),
      (∀ y ∈ S, 0 ≤ w y) ∧ (∑ y ∈ S, w y) = n ∧
      (∀ R ∈ A, (n:ℝ) ≤ d R + b * mass S w R) ∧
      (∑ R ∈ A, (d R:ℝ)^2) ≤ n * ((A.card:ℝ)*(1+(b:ℝ)^2)) := by
  induction n with
  | zero => exact ⟨∅,fun _ => 0,fun _ => 0,by simp [mass]⟩
  | succ n ih =>
    obtain ⟨S,w,d,pos,total,lb,ub⟩ := ih
    obtain ⟨x,h⟩ := dep d
    refine ⟨insert x S,addPoint S w x,next b x d,?_,?_,?_,?_⟩
    · intro y _
      unfold addPoint
      apply add_nonneg
      · split
        · exact pos y (by assumption)
        · exact le_rfl
      · split <;> norm_num
    · simpa [total] using add_point_sum S w x (fun _ => 1)
    · intro R hR
      have le : (d R:ℝ) + 1 ≤ next b x d R + b * (if x ∈ R then (1:ℝ) else 0) := by
        unfold next
        split
        · rw [mul_one]
          exact_mod_cast (show d R + 1 ≤ d R + 1 - b + b by omega)
        · simp
      rw [Nat.cast_succ,add_point_mass]
      linarith [lb R hR]
    · apply le_trans (sum_le_sum (s := A) (fun R _ => next_sq b x d R))
      rw [sum_add_distrib,sum_add_distrib,← mul_sum,sum_sub_distrib,← mul_sum,
        sum_const,nsmul_eq_mul,Nat.cast_succ]
      linarith

/-- 从整数深度性质直接逼近分数刺穿下确界，绕过线性规划最优解的有理化。 -/
theorem fractional_of_depth {A : Family} {b : ℕ} (dep : Deep A b) :
    fractional A ≤ (b:ℝ) := by
  by_contra! bad
  obtain ⟨u,bu,uf⟩ := exists_between bad
  have up : 0 < u := (Nat.cast_nonneg _).trans_lt bu
  have dp : 0 < u - b := sub_pos.mpr bu
  let C := (A.card:ℝ)*(1+(b:ℝ)^2)
  have c0 : 0 ≤ C := by unfold C; positivity
  obtain ⟨n,hn⟩ := exists_nat_gt (C*u^2 / (u-b)^2)
  have np : (0:ℝ) < n := lt_of_le_of_lt (by positivity) hn
  rw [div_lt_iff₀ (by positivity)] at hn
  obtain ⟨S,w,d,pos,total,lb,ub⟩ := depth_steps dep n
  have ok : u ∈ costs A := by
    refine ⟨S,fun y => w y * (u/n),⟨fun y hy => mul_nonneg (pos y hy) (by positivity),?_⟩,?_⟩
    · intro R hr
      have localSq : (d R : ℝ)^2 ≤ n*C :=
        (single_le_sum (f := fun Q => (d Q : ℝ)^2) (fun _ _ => sq_nonneg _) hr).trans ub
      have lt : (d R:ℝ)*u < (n:ℝ)*(u-b) := by
        have a := mul_le_mul_of_nonneg_right localSq (sq_nonneg u)
        have v := mul_lt_mul_of_pos_left hn np
        have sq : ((d R:ℝ)*u)^2 < ((n:ℝ)*(u-b))^2 := by linarith only [a,v]
        by_contra! e
        exact sq.not_ge (pow_le_pow_left₀ (mul_pos np dp).le e 2)
      have good : (n:ℝ) ≤ mass S w R * u := by
        by_contra! e
        have z := mul_le_mul_of_nonneg_left e.le (Nat.cast_nonneg (α := ℝ) b)
        have t := mul_le_mul_of_nonneg_right (lb R hr) up.le
        linarith only [z,t,lt]
      rw [mass,← sum_mul,← mul_div_assoc,le_div_iff₀ np,one_mul]
      exact good
    · rw [← sum_mul,total,mul_div_cancel₀ _ np.ne']
  have bounded : BddBelow (costs A) := by
    refine ⟨0,?_⟩
    rintro _ ⟨P,v,h,rfl⟩
    exact sum_nonneg h.1
  exact uf.not_ge (csInf_le bounded ok)

/-- 整数重数形式的矩形深度命题，每个矩形允许零个或多个副本。 -/
def DepthBound : Prop := ∀ A, Valid A → Deep A (8965 * packing A)

theorem fractional_bound_of_depth (h : DepthBound) : FractionalBound := by
  intro A v
  simpa only [Nat.cast_mul,Nat.cast_ofNat] using fractional_of_depth (h A v)

theorem costs_of_depth (h : DepthBound) {A : Family} (va : Valid A) :
    fractional A ≤ 8965 * (packing A : ℝ) ∧
    (piercing A : ℝ) ≤ 74 * fractional A ∧ (piercing A : ℝ) ≤ 663410 * packing A :=
  ⟨fractional_bound_of_depth h A va,piercing_bound (fractional_bound_of_depth h) sample_bound va⟩

theorem weak_upper_of_depth (h : DepthBound)
    (S : Finset Point) (w : Point → ℝ) (hw : ∀ x ∈ S, 0 ≤ w x)
    (hm : (∑ x ∈ S, w x) = 1) {ε : ℝ} (he : 0 < ε) :
    ∃ U, WeakNet S w ε U ∧ (U.card : ℝ) ≤ 74/ε :=
  weak_upper_of_fractional (fractional_bound_of_depth h) S w hw hm he

end
end EpsNets3D.Transversals
