module

public import EpsNetsAnalysis.Transversals.Exchange.Rare
public import EpsNetsAnalysis.Transversals.Exchange.Pairs

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}

theorem weak_prob (h : 64 ≤ H) (Z : Zone n (H*k)) (i : Pair H) :
    (product (fun _ : Layer H n => bits h)).pr (fun y => i ∈ weakCols Z y k) ≤
      exp (-31*k) := by
  have a : (H:ℝ) ≠ 0 := by exact_mod_cast (show H ≠ 0 by omega)
  refine le_trans (Law.pr_mono _ (fun y e => (weak_iff Z y i).mp e))
    ((lo_bern (beam i Z.mid) (density_ok h) k).trans_eq ?_)
  rw [beam_card,Z.mid_size,density]
  push_cast
  congr 1
  field_simp
  ring

theorem stock_prob (h : 64 ≤ H) (Z : Zone n (H*k)) (u : 0 < k)
    (v : log H ≤ k) :
    (product (fun _ : Layer H n => bits h)).pr (fun x => ¬stocked Z x k) ≤ exp (-2*H) := by
  have q : (Fintype.card (Pair H):ℝ) * exp (-15*k) ≤ 1 := by
    simp only [Pair,Fintype.card_prod,Fintype.card_fin,Nat.cast_mul]
    have e : (H:ℝ) ≤ exp k := (Real.log_le_iff_le_exp (by
      exact_mod_cast (show 0 < H by omega))).mp v
    apply (mul_le_mul_of_nonneg_right (mul_le_mul e e (by positivity) (exp_pos _).le)
      (exp_pos _).le).trans
    rw [←exp_add,←exp_add,exp_le_one_iff]
    linarith [Nat.cast_nonneg (α:=ℝ) k]
  have a := rare_many (fun _ : Layer H n => bits h) univ (fun i => beam i Z.mid)
    (fun i y => i ∈ weakCols Z y k) (beams H Z.mid) (weak_dep Z k)
    (weak_prob h Z) (Nat.cast_nonneg _) (by rw [card_univ];exact q)
    (show 1 ≤ H by omega) (by exact_mod_cast u)
  apply le_trans (Law.pr_mono _ ?_) a
  intro y l
  refine (show H ≤ (weakCols Z y k).card from le_of_not_gt l).trans (card_le_card ?_)
  intro i r
  rw [@mem_filter _ _ (fun _ => Classical.propDecidable _) _ _]
  exact ⟨mem_univ _,r⟩

theorem pairs_rich (h : 64 ≤ H) (e : m*(4*(H*k))=n) (u : 0 < k) (v : log H ≤ k) :
    (product (fun _ : Layer H n => bits h)).pr (fun x =>
      ¬((∀ i, rich x i) ∧ (∀ j,stocked (boxes e j) x k))) ≤
      (n + (m:ℝ)) * exp (-2*H) := by
  let P := product (fun _ : Layer H n => bits h)
  let F := fun x : Layer H n → Bool => ∃ i : Fin n, ¬rich x i
  let G := fun x : Layer H n → Bool => ∃ j : Fin m, ¬stocked (boxes e j) x k
  have a : P.pr F ≤ n * exp (-2*H) := by
    conv_rhs => rw [←Fintype.card_fin n,←card_univ]
    exact pr_many _ _ (fun i x => ¬rich x i) (fun i _ => rich_prob h i)
      (fun _ r => by obtain ⟨i,b⟩ := r;exact ⟨i,mem_univ _,b⟩)
  have b : P.pr G ≤ m * exp (-2*H) := by
    conv_rhs => rw [←Fintype.card_fin m,←card_univ]
    exact pr_many _ _ (fun j x => ¬stocked (boxes e j) x k) (fun j _ => stock_prob h _ u v)
      (fun _ r => by obtain ⟨i,b⟩ := r;exact ⟨i,mem_univ _,b⟩)
  rw [add_mul]
  refine le_trans (P.pr_mono ?_) ((or_union P F G).trans (add_le_add a b))
  intro x r
  by_cases z : ∀ i,rich x i
  · exact .inr (not_forall.mp (fun a => r ⟨z,a⟩))
  exact .inl (not_forall.mp z)

end
end EpsNets3D.Transversals.Exchange
