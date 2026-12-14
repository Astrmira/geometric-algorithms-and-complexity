module

public import EpsNetsAnalysis.Transversals.Navigation.Cost

@[expose] public section
namespace EpsNets3D.Transversals.Terminal
noncomputable section
open scoped Classical
open Finset Nav

variable {I J : Type} [Fintype I] {R : I → J → Prop}
  {w : I → ℝ} {q : ℝ}

-- 保留全部候选，仅把尚未命中的需求作为新列。
def missed (R : I → J → Prop) (S : Finset I) (j : J) : Prop :=
  ∀ i ∈ S, ¬ R i j

def subtable (R : I → J → Prop) (S : Finset I) (i : I) (j : {j // missed R S j}) : Prop :=
  R i j.1

def useful (R : I → J → Prop) (S : Finset I) : Finset I :=
  univ.filter (fun i => ∃ j, missed R S j ∧ R i j)

def mass (R : I → J → Prop) (w : I → ℝ) (S : Finset I) : ℝ :=
  ∑ i ∈ useful R S, w i

theorem terminal_cost (s : Solvable R) (cap : opt R ≤ 12)
    (nw : ∀ i, 0 ≤ w i) (hq : 0 < q) (heavy : ∀ j, q ≤ load R w j)
    (S : Finset I)
    (base : ∀ u : I → ℝ, (∀ i, 0 ≤ u i) → (∑ i, u i) = 1 →
      opt (subtable R S) ≤ 12 → ∀ t : ℝ, 0 < t →
      (∀ j, t ≤ load (subtable R S) u j) →
      (opt (subtable R S) : ℝ) * t < 49/10) :
    (opt R : ℝ) ≤ S.card + (49/10/q) * mass R w S := by
  have hcap : opt (subtable R S) ≤ 12 := by
    obtain ⟨A, hA, ha⟩ := s.attains
    have h : Cover (subtable R S) A := fun j => hA j.1
    exact h.opt_le.trans (ha.le.trans cap)
  have nr : 0 ≤ mass R w S := sum_nonneg fun i _ => nw i
  by_cases all : Cover R S
  · have h : (opt R : ℝ) ≤ S.card := by exact_mod_cast all.opt_le
    exact h.trans (le_add_of_nonneg_right (by positivity))
  have sub (j : {j // missed R S j}) :
      univ.filter (fun i => R i j.1) ⊆ useful R S := by
    intro i hi
    exact mem_filter.mpr ⟨mem_univ _, j.1, j.2, (mem_filter.mp hi).2⟩
  let r := mass R w S
  have pos : 0 < r := by
    unfold Cover at all
    push Not at all
    obtain ⟨j, hj⟩ := all
    exact hq.trans_le ((heavy j).trans
      (sum_le_sum_of_subset_of_nonneg (sub ⟨j,hj⟩) (fun i _ _ => nw i)))
  let u := fun i => if i ∈ useful R S then w i / r else 0
  have norm : (∑ i, u i) = 1 := by
    change (∑ i, if i ∈ useful R S then w i / r else 0) = _
    rw [← sum_filter, ← sum_div]
    simp only [filter_mem_eq_inter, univ_inter]
    exact div_self pos.ne'
  have hn (i) : 0 ≤ u i := by
    dsimp [u]
    split
    · exact div_nonneg (nw i) pos.le
    · exact le_rfl
  have rich (j : {j // missed R S j}) : q / r ≤ load (subtable R S) u j := by
    refine (div_le_div_of_nonneg_right (heavy j.1) pos.le).trans ?_
    unfold load
    rw [sum_div]
    exact le_of_eq (sum_congr rfl (fun i hi => by simp [u, sub j hi]))
  have old := base u hn norm hcap (q/r) (div_pos hq pos) rich
  rw [← mul_div_assoc, div_lt_iff₀ pos] at old
  have bound : (opt (subtable R S) : ℝ) ≤ (49/10/q) * r := by
    rw [div_mul_eq_mul_div, le_div_iff₀ hq]
    exact old.le
  have sol : Solvable (subtable R S) := fun j => s j.1
  obtain ⟨A, ha, ea⟩ := sol.attains
  have cov : Cover R (S ∪ A) := by
    intro j
    by_cases hj : missed R S j
    · obtain ⟨i,hi,hit⟩ := ha ⟨j,hj⟩
      exact ⟨i,mem_union.mpr (Or.inr hi),hit⟩
    · unfold missed at hj
      push Not at hj
      obtain ⟨i,hi,hit⟩ := hj
      exact ⟨i,mem_union.mpr (Or.inl hi),hit⟩
  have fin : opt R ≤ S.card + opt (subtable R S) := by
    rw [← ea]
    exact cov.opt_le.trans (card_union_le _ _)
  exact le_trans (by exact_mod_cast fin :
    (opt R : ℝ) ≤ (S.card : ℝ) + opt (subtable R S)) (add_le_add_right bound _)

-- 有限样本史上的加权求和，把末项换成实际有用质量的期望。
theorem average {Ω : Type} [Fintype Ω] (p : Ω → ℝ) (hp : ∀ x, 0 ≤ p x)
    (total : ∑ x, p x = 1) (S : Ω → Finset I)
    (step : ∀ x, (opt R : ℝ) ≤ (S x).card + (49/10/q) * mass R w (S x)) :
    (opt R : ℝ) ≤ (∑ x, p x * (S x).card) + (49/10/q) * ∑ x, p x * mass R w (S x) := by
  calc
    _ = ∑ x, p x * (opt R : ℝ) := by rw [← sum_mul, total, one_mul]
    _ ≤ ∑ x, p x * ((S x).card + (49/10/q)*mass R w (S x)) :=
      sum_le_sum fun x _ => mul_le_mul_of_nonneg_left (step x) (hp x)
    _ = _ := by
      simp only [mul_add, sum_add_distrib, mul_sum]
      congr 1
      exact sum_congr rfl fun x _ => by ring

end
end EpsNets3D.Transversals.Terminal
