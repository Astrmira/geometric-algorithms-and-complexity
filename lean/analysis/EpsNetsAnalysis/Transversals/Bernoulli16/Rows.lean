module

public import EpsNetsAnalysis.Transversals.Bernoulli16.Projection

@[expose] public section

namespace EpsNets3D.Transversals.Bernoulli16
noncomputable section
open scoped Classical
open Finset

open Nav Rank
variable {I J : Type} {d m t k : ℕ} {R : I → J → Prop}
    {i : I} {S T U V : Finset I} {f g : Act I} {x y : ℝ}

variable [Fintype I] (C : Coins I)

/-- 每条约束在同一指定变量集上都有至少 m 个选择。 -/
def thick (R : I → J → Prop) (V : Finset I) (m : ℕ) :=
  ∀ j,m ≤ (req R j ∩ V).card

def constant (V : Finset I) (a : 0 ≤ x) (b : x ≤ 1) : Coins I where
  p i := if i∈V then x else 0
  lo _ := by split; exact a;exact le_rfl
  hi _ := by split; exact b;exact zero_le_one

omit [Fintype I] in
theorem restricted_sum (S V : Finset I) (a : 0 ≤ x) (b : x ≤ 1) :
    (∑ i ∈ S,(constant V a b).p i) = ((S ∩ V).card:ℝ)*x := by
  change (∑ i ∈ S,if i∈V then x else 0) = _
  rw [←sum_filter,sum_const,nsmul_eq_mul,filter_mem_eq_inter]

theorem constant_cost (V : Finset I) (a : 0 ≤ x) (b : x ≤ 1) :
    expectation (constant V a b) cost = V.card*x := by
  rw [total,restricted_sum,univ_inter]

theorem remaining (l : thick R V m) (j : J) (U : Finset I) :
    m ≤ ((req R j \ U) ∩ V).card + U.card := by
  have h : req R j ∩ V ⊆ ((req R j \ U) ∩ V) ∪ U := by
    intro i v
    by_cases e : i∈U
    · exact mem_union_right _ e
    obtain ⟨a,b⟩ := mem_inter.mp v
    exact mem_union_left _ (mem_inter.mpr ⟨mem_sdiff.mpr ⟨a,e⟩,b⟩)
  exact (l j).trans ((card_le_card h).trans (card_union_le ..))

theorem thick_sa (l : thick R V m) (a : k ≤ m) :
    ∃ E : Exp I,Law E ∧ conditional R k E ∧ E cost=V.card/((m:ℝ)-k+1) := by
  have t : (k:ℝ) ≤ m := Nat.cast_le.mpr a
  have q : 1 ≤ (m:ℝ)-k+1 := by linarith
  have p : 0 < (m:ℝ)-k+1 := zero_lt_one.trans_le q
  have u := (one_div_pos.mpr p).le
  have z := (div_le_iff₀ p).mpr (show (1:ℝ) ≤ 1*(m-k+1:ℝ) by linarith)
  refine ⟨_,law (constant V u z),conditioning _ ?_,?_⟩
  · intro j T e
    right
    rw [restricted_sum,←mul_div_assoc,mul_one,le_div_iff₀ p,one_mul]
    have b : (m:ℝ) ≤ ((req R j \ T) ∩ V).card+(T.card:ℝ) := by exact_mod_cast remaining l j T
    have g : (T.card:ℝ)+1 ≤ k := by exact_mod_cast e
    linarith
  rw [constant_cost,←mul_div_assoc,mul_one]

theorem thick_sos (l : thick R V m) (a : 0 < m) (b : 2*(t:ℝ) ≤ x) (c : x ≤ m) :
    ∃ E : Exp I,Law E ∧ Relax R t false E ∧ E cost=V.card*x/m := by
  have p : (0:ℝ)<m := Nat.cast_pos.mpr a
  have r : 0 ≤ x := by linarith
  have u := div_nonneg r p.le
  have z := (div_le_one p).mpr c
  refine ⟨_,law (constant V u z),real_state _ ?_,?_⟩
  · intro j
    right
    rw [restricted_sum]
    refine b.trans ?_
    apply le_trans _ (mul_le_mul_of_nonneg_right (Nat.cast_le.mpr (l j)) u)
    rw [mul_div_cancel₀ _ p.ne']
  rw [constant_cost,mul_div_assoc]

end
end EpsNets3D.Transversals.Bernoulli16
