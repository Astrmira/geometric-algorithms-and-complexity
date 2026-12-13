module

public import EpsNetsAnalysis.Transversals.Rank.Lagrange
public import EpsNetsAnalysis.Transversals.Rank.Extension

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav
variable {I J U : Type} {d k l t m B n : ℕ} {a b : ℝ}
  {S T V : Finset I} {i : I} {j : J}

variable {f g : Act I} {E : Exp I}

open Polynomial
variable {A : Finset ℕ} {s : ℕ → ℕ} {P : Polynomial ℝ}

variable [Fintype I]

theorem Low.extension (h : Low d f) (S : Finset I) :
    ∃ P : Polynomial ℝ,P.natDegree ≤ d ∧
    ∀ m : ℕ,S.card ≤ m → m ≤ Fintype.card I → P.eval (m:ℝ) = mean (fiber S m) f := by
  induction h with
  | monoX T g =>
    let q := choosePoly (T\S).card
    refine ⟨C (ways (Fintype.card I-S.card) (T\S).card)⁻¹ *
      q.comp (Polynomial.X-C (S.card:ℝ)),?_,?_⟩
    · apply (natDegree_C_mul_le ..).trans
      rw [natDegree_comp,natDegree_X_sub_C,mul_one]
      exact (choose_deg _).trans ((card_le_card sdiff_subset).trans g)
    intro m a b
    rw [eval_mul,eval_C,eval_comp,eval_sub,eval_X,eval_C,←Nat.cast_sub a,mean_X _ _ a b]
    unfold q
    rw [choose_eval,div_eq_inv_mul]
  | @add f g _ _ a b =>
    obtain ⟨P,l,t⟩ := a
    obtain ⟨Q,v,u⟩ := b
    refine ⟨P+Q,(natDegree_add_le _ _).trans (max_le l v),fun m i j => ?_⟩
    rw [eval_add,t m i j,u m i j,←mean_add];rfl
  | @smul a f _ b =>
    obtain ⟨P,l,t⟩ := b
    refine ⟨C a * P,(natDegree_C_mul_le ..).trans l,fun m i j => ?_⟩
    rw [eval_mul,eval_C,t m i j,←mean_mul];rfl

theorem Low.reconstruct (h : Low d f) (u : Set.InjOn s A) (l : d < A.card)
    (a : ∀ j ∈ A,S.card ≤ s j) (b : ∀ j ∈ A,s j ≤ Fintype.card I) :
    f S = ∑ j ∈ A,coeff A s S.card j * mean (fiber S (s j)) f := by
  obtain ⟨P,g,t⟩ := h.extension S
  have e := interpolate u (g.trans_lt l) S.card
  rw [t _ le_rfl (card_le_univ _),mean_first] at e
  refine e.trans (sum_congr rfl fun j m => ?_)
  rw [t _ (a _ m) (b _ m)]

end
end EpsNets3D.Transversals.Rank
