import Mathlib.Algebra.Field.ZMod
import Mathlib.Data.Nat.Prime.Infinite
import Mathlib.Basic.Real.Basic
import Mathlib.Data.Fintype.Prod
import Mathlib.Data.Fintype.Sum
import Mathlib.Algebra.BigOperators.Ring.Finset
import Mathlib.Algebra.BigOperators.Group.Finset.Indicator
import Mathlib.Algebra.Order.BigOperators.Group.Finset
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.Ring
import Mathlib.Tactic.FieldSimp
import Mathlib.Tactic.Positivity

/-!
# 手册第 47 章第 9 问的反例

与笔记 139 第 2 节对应。在同一个有限域上，先证全部限制的三次浅迹界，
再直接从平面与点的关联推出样本比例下界。末定理处理任意大的常数。
此文件只对应手册按地集大小归一化的定义，不包含直接计数版的上界。
-/

open scoped Classical
open Finset
noncomputable section
namespace EpsNets3D.Handbook47

variable {K α ι : Type} [Field K] [Fintype K] [DecidableEq K] [DecidableEq α] [Fintype ι]

/-- 每组参数在给定标签集上留下的不同零集。 -/
def zeroTraces (Y : Finset α) (f : ι → α → K) : Finset (Finset α) :=
  univ.image fun i => Y.filter (fun x => f i x = 0)

def addParam (f : ι → α → K) (g : α → K) (z : K × ι) (x : α) : K :=
  f z.2 x + z.1 * g x

def elimAt (f : ι → α → K) (g : α → K) (p : α) (i : ι) (x : α) : K :=
  f i x - f i p / g p * g x

/-- 用一个系数非零的命中标签消去最后的参数。若没有这种标签则限制地集。 -/
theorem step_bound (Y : Finset α) (f : ι → α → K) (g : α → K) (b : ℕ)
    (h₀ : (zeroTraces (Y.filter fun x => g x = 0) f).card ≤ b)
    (h₁ : ∀ p, (zeroTraces Y (elimAt f g p)).card ≤ b) :
    (zeroTraces Y (addParam f g)).card ≤ b * (Y.card + 1) := by
  let U := zeroTraces (Y.filter fun x => g x = 0) f
  let V := fun p => zeroTraces Y (elimAt f g p)
  have sub : zeroTraces Y (addParam f g) ⊆ U ∪ Y.biUnion V := by
    intro s hs
    obtain ⟨⟨a,i⟩, _, rfl⟩ := mem_image.mp hs
    by_cases h : ∃ p ∈ Y, g p ≠ 0 ∧ f i p + a * g p = 0
    · obtain ⟨p,hp,hg,hf⟩ := h
      have ha : f i p / g p = -a := by
        rw [div_eq_iff hg, neg_mul]
        exact eq_neg_of_add_eq_zero_left hf
      apply mem_union_right
      refine mem_biUnion.mpr ⟨p,hp,mem_image.mpr ⟨i,mem_univ _,?_⟩⟩
      apply Finset.ext
      intro x
      rw [mem_filter, mem_filter]
      simp [elimAt, addParam, ha, sub_eq_add_neg]
    · apply mem_union_left
      refine mem_image.mpr ⟨i,mem_univ _,?_⟩
      apply Finset.ext
      intro x
      rw [mem_filter, mem_filter, mem_filter]
      simp only [addParam]
      constructor
      · rintro ⟨⟨hx,hg⟩,hf⟩
        exact ⟨hx, by simp [hg,hf]⟩
      · rintro ⟨hx,hf⟩
        have hg : g x = 0 := by
          by_contra hne
          exact h ⟨x,hx,hne,hf⟩
        exact ⟨⟨hx,hg⟩, by simpa [hg] using hf⟩
  calc
    _ ≤ (U ∪ Y.biUnion V).card := card_le_card sub
    _ ≤ U.card + (Y.biUnion V).card := card_union_le _ _
    _ ≤ b + ∑ p ∈ Y, b := Nat.add_le_add h₀
      (card_biUnion_le.trans (sum_le_sum fun p _ => h₁ p))
    _ = _ := by simp [Nat.mul_add, Nat.mul_comm, Nat.add_comm]

omit [Fintype K] [DecidableEq K] [DecidableEq α] [Fintype ι] in
/-- 消元保留剩余参数的仿射形式。 -/
theorem elim_add (f : ι → α → K) (g h : α → K) (p : α) :
    elimAt (addParam f h) g p =
    addParam (elimAt f g p) (fun x => h x - h p / g p * g x) := by
  funext z x
  simp only [elimAt, addParam, div_eq_mul_inv]
  ring

omit [Fintype K] in
theorem zero_bound (Y : Finset α) (f : Unit → α → K) :
    (zeroTraces Y f).card ≤ 1 := by
  exact card_image_le.trans (by simp)

theorem one_bound (Y : Finset α) (f : Unit → α → K) (h : α → K) :
    (zeroTraces Y (addParam f h)).card ≤ Y.card + 1 := by
  simpa using step_bound Y f h 1 (zero_bound _ _) (fun p => zero_bound _ _)

theorem two_bound (Y : Finset α) (f : Unit → α → K) (h g : α → K) :
    (zeroTraces Y (addParam (addParam f h) g)).card ≤ (Y.card + 1)^2 := by
  rw [sq]
  apply step_bound
  · exact (one_bound _ _ _).trans (Nat.add_le_add_right (card_filter_le _ _) _)
  · intro p
    rw [elim_add]
    exact one_bound _ _ _

theorem three_bound (Y : Finset α) (f : Unit → α → K) (h g k : α → K) :
    (zeroTraces Y (addParam (addParam (addParam f h) g) k)).card ≤ (Y.card + 1)^3 := by
  rw [show (Y.card + 1)^3 = (Y.card + 1)^2 * (Y.card + 1) by ring]
  apply step_bound
  · exact (two_bound _ _ _ _).trans (Nat.pow_le_pow_left
      (Nat.add_le_add_right (card_filter_le _ _) _) _)
  · intro p
    rw [elim_add, elim_add]
    exact two_bound _ _ _ _

abbrev Pt (K : Type) := K × K × K
abbrev Dir (K : Type) := (K × K) ⊕ (K ⊕ Unit)
abbrev Plane (K : Type) := Dir K × K

/-- 首个非零系数归一为一。 -/
def evalDir (d : Dir K) (x : Pt K) : K :=
  match d with
  | .inl (a,b) => x.1 + a * x.2.1 + b * x.2.2
  | .inr (.inl a) => x.2.1 + a * x.2.2
  | .inr (.inr _) => x.2.2

def trace (Y : Finset (Pt K)) (p : Plane K) :=
  Y.filter fun x => evalDir p.1 x = p.2

def shallow (Y : Finset (Pt K)) (k : ℕ) :=
  (univ.image (trace Y)).filter fun F => F.card ≤ k

/-- 一次限制上总迹数的三次上界，因而同时适用于全部浅层。 -/
theorem shallow_bound (Y : Finset (Pt K)) (hy : 1 ≤ Y.card) (k : ℕ) :
    (shallow Y k).card ≤ 24 * Y.card ^ 3 := by
  let u := fun x : Pt K => x.1
  let v := fun x : Pt K => x.2.1
  let w := fun x : Pt K => x.2.2
  let T := fun (c : Pt K → K) =>
    zeroTraces Y (addParam (addParam (addParam (fun _ : Unit => c) v) w) (fun _ => 1))
  have bound (c : Pt K → K) : (T c).card ≤ (Y.card + 1)^3 := three_bound _ _ _ _ _
  have sub : univ.image (trace Y) ⊆ (T u ∪ T v) ∪ T w := by
    intro s hs
    obtain ⟨⟨d,t⟩,_,rfl⟩ := mem_image.mp hs
    rcases d with ⟨a,b⟩ | (a | z)
    · apply mem_union_left
      apply mem_union_left
      refine mem_image.mpr ⟨(-t,b,a,()),mem_univ _,?_⟩
      apply Finset.ext
      intro x
      unfold trace
      rw [mem_filter, mem_filter]
      simp [evalDir, addParam, u, v, w, ← sub_eq_add_neg, sub_eq_zero]
    · apply mem_union_left
      apply mem_union_right
      refine mem_image.mpr ⟨(-t,a,0,()),mem_univ _,?_⟩
      apply Finset.ext
      intro x
      unfold trace
      rw [mem_filter, mem_filter]
      simp [evalDir, addParam, v, w, ← sub_eq_add_neg, sub_eq_zero]
    · apply mem_union_right
      refine mem_image.mpr ⟨(-t,0,0,()),mem_univ _,?_⟩
      apply Finset.ext
      intro x
      unfold trace
      rw [mem_filter, mem_filter]
      simp [evalDir, addParam, w, ← sub_eq_add_neg, sub_eq_zero]
  calc
    _ ≤ (univ.image (trace Y)).card := card_filter_le _ _
    _ ≤ ((T u ∪ T v) ∪ T w).card := card_le_card sub
    _ ≤ (T u ∪ T v).card + (T w).card := card_union_le _ _
    _ ≤ (T u).card + (T v).card + (T w).card := Nat.add_le_add_right (card_union_le _ _) _
    _ ≤ (Y.card + 1)^3 + (Y.card + 1)^3 + (Y.card + 1)^3 :=
      Nat.add_le_add (Nat.add_le_add (bound u) (bound v)) (bound w)
    _ = 3 * (Y.card + 1)^3 := by ring
    _ ≤ 3 * (2 * Y.card)^3 :=
      Nat.mul_le_mul_left _ (Nat.pow_le_pow_left (by omega) _)
    _ = _ := by ring

local notation "Q" => (Fintype.card K : ℝ)

def hit (x : Pt K) (p : Plane K) : ℝ :=
  if evalDir p.1 x = p.2 then 1 else 0

def mass (S : Finset (Pt K)) (p : Plane K) : ℝ := (trace S p).card

omit [Fintype K] in
lemma mass_eq (S : Finset (Pt K)) (p : Plane K) : mass S p = ∑ x ∈ S, hit x p := by
  simp [mass, trace, hit]

lemma point_degree (x : Pt K) : ∑ p : Plane K, hit x p = Q ^ 2 + Q + 1 := by
  rw [Fintype.sum_prod_type]
  simp [hit, Dir, Fintype.card_sum, Fintype.card_prod]
  ring

/-- 每个平面恰有域阶的平方个点。 -/
lemma plane_mass (p : Plane K) : mass univ p = Q ^ 2 := by
  rcases p with ⟨(⟨a,b⟩ | (a | z)), t⟩
  · rw [mass_eq, Fintype.sum_prod_type, sum_comm]
    simp only [hit, evalDir]
    simp_rw [← eq_sub_iff_add_eq]
    simp [Fintype.card_prod, sq]
  · rw [mass_eq, Fintype.sum_prod_type]
    have h₂ (x : K) :
        (∑ y : K × K, hit (x,y) (.inr (.inl a),t)) = Q := by
      rw [Fintype.sum_prod_type, sum_comm]
      simp only [hit, evalDir]
      simp_rw [← eq_sub_iff_add_eq]
      simp
    simp [h₂, sq]
  · rw [mass_eq, Fintype.sum_prod_type]
    have h₂ (x : K) : (∑ y : K × K, hit (x,y) (.inr (.inr z),t)) = Q := by
      rw [Fintype.sum_prod_type]
      have h₁ (u : K) : (∑ v : K, hit (x,u,v) (.inr (.inr z),t)) = 1 := by
        rw [sum_eq_single t]
        · simp [hit, evalDir]
        · intro b _ hb
          simp [hit, evalDir, hb]
        · simp
      simp [h₁]
    simp [h₂, sq]

lemma lin_sum (A B C D : K) (h : B ≠ D) :
    (∑ u : K, if A + u * B = C + u * D then (1 : ℝ) else 0) = 1 := by
  have he (u : K) : A + u * B = C + u * D ↔ u = (C - A) / (B - D) := by
    rw [eq_div_iff (sub_ne_zero.mpr h)]
    constructor
    · intro hu
      calc
        _ = (A + u * B) - u * D - A := by ring
        _ = _ := by rw [hu]; ring
    · intro hu
      calc
        _ = u * (B - D) + A + u * D := by ring
        _ = _ := by rw [hu]; ring
  simp_rw [he]
  simp

/-- 两个点在同一方向上同层的次数。 -/
lemma common_dirs (x y : Pt K) :
    (∑ d : Dir K, if evalDir d x = evalDir d y then (1 : ℝ) else 0)
    = (if x = y then Q ^ 2 else 0) + (Q + 1) := by
  by_cases he : x = y
  · subst y
    simp [Dir, Fintype.card_sum, Fintype.card_prod]
    ring
  rw [ite_eq_right he]
  rcases x with ⟨u,v,w⟩
  rcases y with ⟨r,s,t⟩
  rw [Fintype.sum_sum_type, Fintype.sum_prod_type, Fintype.sum_sum_type]
  change (∑ a : K, ∑ b : K, if u + a*v + b*w = r + a*s + b*t then (1 : ℝ) else 0)
    + ((∑ a : K, if v + a*w = s + a*t then (1 : ℝ) else 0)
      + ∑ _ : Unit, if w = t then (1 : ℝ) else 0) = _
  by_cases hw : w = t
  · subst t
    by_cases hv : v = s
    · subst s
      have hu : u ≠ r := fun h => he (by rw [h])
      simp [hu]
    · simp only [add_left_inj, hv, ite_false, ite_true, sum_const_zero]
      rw [sum_comm]
      simp [lin_sum _ _ _ _ hv]
  · simp [hw, lin_sum _ _ _ _ hw]

lemma gram (x y : Pt K) :
    (∑ p : Plane K, hit x p * hit y p) =
    (if x = y then Q ^ 2 else 0) + (Q + 1) := by
  rw [Fintype.sum_prod_type, ← common_dirs]
  apply sum_congr rfl
  intro d _
  rw [sum_eq_single (evalDir d x)]
  · simp [hit, eq_comm]
  · intro b _ hb
    simp [hit, Ne.symm hb]
  · simp

lemma first_moment (S : Finset (Pt K)) :
    ∑ p : Plane K, mass S p = S.card * (Q ^ 2 + Q + 1) := by
  simp_rw [mass_eq]
  rw [sum_comm]
  simp [point_degree]
  ring

lemma second_moment (S : Finset (Pt K)) :
    ∑ p : Plane K, mass S p ^ 2 = S.card * Q ^ 2 + (S.card : ℝ) ^ 2 * (Q + 1) := by
  have h₀ (p : Plane K) : mass S p ^ 2 = ∑ x ∈ S, ∑ y ∈ S, hit x p * hit y p := by
    rw [mass_eq, sq, sum_mul_sum]
  simp_rw [h₀]
  rw [sum_comm]
  calc
    _ = ∑ x ∈ S, (Q ^ 2 + S.card * (Q + 1)) := by
      apply sum_congr rfl
      intro x hx
      rw [sum_comm]
      simp [gram, sum_add_distrib, hx]
      ring
    _ = _ := by simp; ring

/-- 未归一化误差的精确二次矩。 -/
theorem energy (S : Finset (Pt K)) :
    ∑ p : Plane K, (Q * mass S p - S.card)^2 =
      Q * S.card * (Q ^ 3 - S.card) := by
  have h (p : Plane K) : (Q * mass S p - S.card)^2 =
      Q^2 * mass S p ^ 2 - (2 * Q * S.card) * mass S p + (S.card : ℝ) ^ 2 := by
    ring
  simp_rw [h]
  rw [sum_add_distrib, sum_sub_distrib, ← mul_sum, ← mul_sum, first_moment, second_moment]
  simp [Plane, Dir, Fintype.card_prod, Fintype.card_sum]
  ring

/-- 相对误差以总体频率与域阶倒数中的较大者为基准，样本是无重复的非空子集。 -/
def IsRelative (S : Finset (Pt K)) : Prop :=
  0 < S.card ∧ ∀ p : Plane K,
    |mass S p / S.card - mass univ p / Fintype.card (Pt K)| ≤
      1 / (4 * Q) * max (1 / Q) (mass univ p / Fintype.card (Pt K))

omit [DecidableEq K] in
lemma order_ge_two (K : Type) [Field K] [Fintype K] : 2 ≤ (Fintype.card K : ℝ) := by
  exact_mod_cast Fintype.one_lt_card (α := K)

lemma density (p : Plane K) : mass univ p / Fintype.card (Pt K) = 1 / Q := by
  have hq : 0 < Q := by linarith [order_ge_two K]
  rw [plane_mass]
  simp only [Pt, Fintype.card_prod, Nat.cast_mul]
  field_simp

lemma row_error {S : Finset (Pt K)} (h : IsRelative S) (p : Plane K) :
    16 * Q^2 * (Q * mass S p - S.card)^2 ≤ (S.card : ℝ)^2 := by
  have hq : 0 < Q := by linarith [order_ge_two K]
  have hs : (0 : ℝ) < S.card := by exact_mod_cast h.1
  have h₁ := h.2 p
  rw [density, max_self] at h₁
  have h₂ : 4 * Q * |Q * mass S p - S.card| ≤ S.card := by
    rw [show mass S p / S.card - 1 / Q = (Q * mass S p - S.card) / (Q * S.card)
      by field_simp, abs_div, abs_of_pos (by positivity : 0 < Q * S.card)] at h₁
    field_simp at h₁
    linarith
  have h₃ := pow_le_pow_left₀ (by positivity) h₂ 2
  rw [mul_pow, sq_abs] at h₃
  linarith

/-- 在原题误差参数下，样本占比严格大于八分之九。 -/
theorem sample_lower {S : Finset (Pt K)} (h : IsRelative S) :
    8 * (Fintype.card K)^3 < 9 * S.card := by
  have hq : 2 ≤ Q := order_ge_two K
  have hq' : 0 < Q := by linarith
  have hs : (0 : ℝ) < S.card := by exact_mod_cast h.1
  have h₁ := sum_le_sum (s := univ) fun (p : Plane K) _ => row_error h p
  rw [← mul_sum, energy, sum_const, nsmul_eq_mul, card_univ] at h₁
  simp only [Plane, Dir, Fintype.card_prod, Fintype.card_sum, Fintype.card_unit,
    Nat.cast_mul, Nat.cast_add, Nat.cast_one] at h₁
  have h₂ : 16 * Q^2 * (Q^3 - S.card) ≤ (Q^2 + Q + 1) * S.card := by
    apply (mul_le_mul_iff_right₀ (by positivity : 0 < Q * S.card)).mp
    linarith only [h₁]
  have h₃ : Q^2 + Q + 1 < 2 * Q^2 := by nlinarith
  have h₄ := lt_of_le_of_lt h₂ (mul_lt_mul_of_pos_right h₃ hs)
  have h₅ : 8 * Q^3 < 9 * (S.card : ℝ) := by
    apply (mul_lt_mul_iff_right₀ (by positivity : 0 < Q^2)).mp
    linarith only [h₄]
  exact_mod_cast h₅

/-- 全集总是合法样本，最小样本问题有解。 -/
theorem full_relative (K : Type) [Field K] [Fintype K] [DecidableEq K] :
    IsRelative (univ : Finset (Pt K)) := by
  refine ⟨by rw [card_univ]; exact Fintype.card_pos, ?_⟩
  intro p
  rw [card_univ, sub_self, abs_zero, density, max_self]
  positivity

/-- 两种指数分别清掉三次、四次根式后的反例，常数和域阶下限可任意指定。 -/
theorem handbook_counterexample (C L : ℕ) :
    ∃ q : ℕ, ∃ hq : q.Prime, letI : Fact q.Prime := ⟨hq⟩
      L ≤ q ∧ IsRelative (univ : Finset (Pt (ZMod q))) ∧
      (∀ (Y : Finset (Pt (ZMod q))) (k : ℕ), 1 ≤ Y.card →
        (shallow Y k).card ≤ 24 * Y.card ^ 3) ∧
      ∀ S : Finset (Pt (ZMod q)), IsRelative S →
        8 * q ^ 3 < 9 * S.card ∧
        C * (4 * q ^ 2) ^ 4 < S.card ^ 3 ∧
        C * q ^ 5 * (4 * q) ^ 6 < S.card ^ 4 := by
  obtain ⟨q,hb,hq⟩ := Nat.exists_infinite_primes (65536 * C + L + 2)
  let _ : Fact q.Prime := ⟨hq⟩
  refine ⟨q,hq,by omega,full_relative _,fun Y k hy => shallow_bound Y hy k,?_⟩
  intro S h
  have h₁ := sample_lower h
  rw [ZMod.card] at h₁
  have h₂ : q ^ 3 < 2 * S.card := by omega
  have h₃ : 2048 * C < q := by omega
  have h₄ : 65536 * C < q := by omega
  have hp : 0 < q := hq.pos
  refine ⟨h₁, ?_, ?_⟩
  · have h₅ := Nat.pow_lt_pow_left h₂ (by decide : 3 ≠ 0)
    have h₆ := Nat.mul_lt_mul_of_pos_right h₃ (by positivity : 0 < q ^ 8)
    nlinarith only [h₅, h₆]
  · have h₅ := Nat.pow_lt_pow_left h₂ (by decide : 4 ≠ 0)
    have h₆ := Nat.mul_lt_mul_of_pos_right h₄ (by positivity : 0 < q ^ 11)
    nlinarith only [h₅, h₆]

end EpsNets3D.Handbook47

end
