module

public import Mathlib.Analysis.SpecialFunctions.Log.Basic
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.LinearCombination
public import Mathlib.Tactic.GCongr
public import Mathlib.Tactic.Ring
public import Mathlib.Tactic.NormNum
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Positivity
public import Mathlib.Data.Fintype.BigOperators
public import Mathlib.Data.Finset.Sort

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset


/-- 实际分数是三次式除以横标平方，所有测试横标均严格为正。 -/
structure Curve where
  b : ℝ
  a : ℝ
  c : ℝ

def Curve.raw (v : Curve) (x : ℝ) : ℝ := v.b / x - v.a - v.c * x
def Curve.score (v : Curve) (κ x : ℝ) : ℝ := v.raw x - κ * (v.b / x)^2

/-- 活动时刻的系数约束。 -/
structure Close (v : Curve) (t u ε : ℝ) : Prop where
  b : |v.b / t - u| ≤ ε
  a : |v.a - u| ≤ ε
  c0 : 0 ≤ v.c
  c : v.c * t ≤ ε

theorem Close.raw_bound {v : Curve} {t u ε : ℝ} (h : Close v t u ε) (ht : 0 < t) :
    |v.raw t| ≤ 3 * ε := by
  have b := abs_le.mp h.b
  have a := abs_le.mp h.a
  have c := mul_nonneg h.c0 ht.le
  unfold Curve.raw
  exact abs_le.mpr ⟨by linarith [h.c], by linarith⟩

/-- 每个秩的比例以及正的共同下界。 -/
structure Spaced {J : Type} (L : J → ℝ) (l : ℝ) : Prop where
  pos : 0 < l
  lo : ∀ j, l ≤ L j
  hi : ∀ j, L j ≤ 1
  top : ∃ j, L j = 1
  apart : ∀ i j, i ≠ j → 100 * L i ≤ L j ∨ 100 * L j ≤ L i

variable {J : Type}

theorem Spaced.le_one {L : J → ℝ} {l : ℝ} (h : Spaced L l) : l ≤ 1 := by
  obtain ⟨j, rfl'⟩ := h.top
  exact (h.lo j).trans (le_of_eq rfl')

theorem Spaced.injective {L : J → ℝ} {l : ℝ} (h : Spaced L l) :
    Function.Injective L := by
  intro i j hEq
  by_contra hu
  rcases h.apart i j hu with ha | ha <;> linarith [h.pos, h.lo i]

/-- 仅将冻结行计为超图顶点。每列由所在端口和该端口内的秩唯一确定。 -/
structure Layout (J : Type) where
  Port : Type
  Item : Type
  Row : Type
  [fp : Fintype Port]
  [fv : Fintype Item]
  [fr : Fintype Row]
  owner : Item ≃ Port × J
  hit : Row → Item → Prop

attribute [instance] Layout.fp Layout.fv Layout.fr

abbrev Layout.home (D : Layout J) (v : D.Item) := (D.owner v).1
abbrev Layout.rank (D : Layout J) (v : D.Item) := (D.owner v).2

def bit (p : Prop) : ℕ := if p then 1 else 0

theorem bit_congr {p q : Prop} (e : p ↔ q) : bit p = bit q := by rw [e]

@[simp] theorem bit_true : bit True = 1 := by simp [bit]
@[simp] theorem bit_false : bit False = 0 := by simp [bit]

theorem bit_and (p q : Prop) : bit (p ∧ q) = bit p * bit q := by
  by_cases h : p <;> simp [bit, h]

theorem bit_le (p : Prop) : bit p ≤ 1 := by unfold bit; split <;> omega

/-- 计数势中每个端口预付 2r 个末段，省下一枚端口的费用供下一层使用。 -/
structure Counts (D : Layout J) (r M : ℕ) : Prop where
  two : 2 ≤ Fintype.card D.Port
  uniform : ∀ v, ∑ x, bit (D.hit x v) = r
  cap : ∀ x, ∑ v, bit (D.hit x v) ≤ M
  linear : ∀ v w, v ≠ w →
    (∑ x, bit (D.hit x v ∧ D.hit x w)) + bit (D.home v = D.home w) ≤ 1
  size : M * Fintype.card D.Row + M * (2*r) ≤
    r * Fintype.card D.Item + M * (2*r) * Fintype.card D.Port

def Far (G x t : ℝ) : Prop := G*x ≤ t ∨ G*t ≤ x

theorem Far.symm {G x t : ℝ} (h : Far G x t) : Far G t x := Or.symm h

/-- 递归只需要端口等高和冻结行的全部严格比较。允许两个冻结行使用同一横标。 -/
structure Chart (D : Layout J) (L : J → ℝ) (κ ε G : ℝ) where
  t : D.Port → ℝ
  x : D.Row → ℝ
  v : D.Item → Curve
  level : D.Port → ℝ
  ht : ∀ i, 0 < t i ∧ t i ≤ 1
  hx : ∀ j, 0 < x j ∧ x j ≤ 1
  pp : ∀ i j, i ≠ j → Far G (t i) (t j)
  rp : ∀ j i, Far G (x j) (t i)
  close : ∀ i, Close (v i) (t (D.home i)) (L (D.rank i)) ε
  common : ∀ i, (v i).raw (t (D.home i)) = level (D.home i)
  member : ∀ j i, D.hit j i → -2 ≤ (v i).score κ (x j)
  strict : ∀ j i k, D.hit j i → ¬ D.hit j k →
    (v k).score κ (x j) < (v i).score κ (x j)

/-- 有限多条点态正余量可同时取正下界，空指标也适用。 -/
theorem small_bound {ι : Type} [Finite ι] (f : ι → ℝ) (hf : ∀ i, 0 < f i) :
    ∃ u : ℝ, 0 < u ∧ ∀ i, u ≤ f i := by
  let _ := Fintype.ofFinite ι
  by_cases h : Nonempty ι
  · obtain ⟨j, _, minj⟩ := exists_min_image univ f univ_nonempty
    exact ⟨_, hf j, fun i => minj i (mem_univ _)⟩
  · exact ⟨1, by norm_num, fun i => (h ⟨i⟩).elim⟩

theorem Chart.margin {D : Layout J} {L : J → ℝ} {κ ε G : ℝ} (T : Chart D L κ ε G) :
    ∃ ρ : ℝ, 0 < ρ ∧ ∀ j i k, D.hit j i → ¬ D.hit j k →
      (T.v k).score κ (T.x j) + ρ ≤ (T.v i).score κ (T.x j) := by
  let f := fun p : D.Row × D.Item × D.Item =>
    if D.hit p.1 p.2.1 ∧ ¬D.hit p.1 p.2.2 then
      (T.v p.2.1).score κ (T.x p.1) - (T.v p.2.2).score κ (T.x p.1) else 1
  obtain ⟨ρ,hρ,h⟩ := small_bound f (by
    intro p
    dsimp only [f]
    split
    · next e => exact sub_pos.mpr (T.strict _ _ _ e.1 e.2)
    · norm_num)
  refine ⟨ρ,hρ,fun j i k hi hk => ?_⟩
  have e := h (j,i,k)
  simp [f,hi,hk] at e
  linarith

end
end EpsNets3D.TwoB
