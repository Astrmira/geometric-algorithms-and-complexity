module

public import EpsNetsAnalysis.Transversals.Remaining.DrawFlags

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal FreeSites Filter Topology
variable {A B C I J : Type} [Fintype A] [Fintype B] [Fintype C] [Fintype I]
  {R : I → J → Prop} {p : Law I}

open IntervalCheck

variable [DecidableEq A]
def positives (P : I → Prop) (x : A → I) := univ.filter fun a => P (x a)

theorem labeled (p : Law I) (P : I → Prop) (S : Finset A) :
    (iid p A).pr (fun x => positives P x = S) =
      (p.pr P)^S.card * (1-p.pr P)^(Fintype.card A-S.card) := by
  have e (x : A → I) : positives P x = S ↔
      (∀ i : S, P (x i.val)) ∧ (∀ j : (Sᶜ:Finset A), ¬P (x j.val)) := by
    simp only [Subtype.forall,mem_compl]
    constructor
    · intro h
      constructor
      · intro i hi
        exact (mem_filter.mp (h.symm ▸ hi : i ∈ positives P x)).2
      · intro j hj t
        exact hj (h ▸ (mem_filter.mpr ⟨mem_univ _,t⟩ : j ∈ positives P x))
    · rintro ⟨l,r⟩
      ext i
      simp only [positives,mem_filter,mem_univ,true_and]
      exact ⟨fun t => Classical.byContradiction fun w => r i w t,l i⟩
  change (iid p A).avg (fun x => flag (positives P x = S)) = _
  simp_rw [e,flag_and]
  rw [split_avg p S (fun x y => flag (∀ i, P (x i)) * flag (∀ j, ¬P (y j)))]
  simp only [Law.avg_mul,Law.avg_right]
  change (iid p S).pr (fun x => ∀ i, P (x i)) *
    (iid p (Sᶜ:Finset A)).pr (fun y => ∀ j, ¬ P (y j)) = _
  rw [pr_all p P S,pr_all p (fun i => ¬ P i) (Sᶜ:Finset A),pr_neg,Fintype.card_coe,Fintype.card_coe,card_compl]

theorem binomial (p : Law I) (P : I → Prop) (A : Type) [Fintype A] [DecidableEq A] (r : ℕ) :
    (iid p A).pr (fun x => (positives P x).card = r) =
      basis (Fintype.card A) r (p.pr P) := by
  let F : Finset (Finset A) := univ.powersetCard r
  have e (x : A → I) : flag ((positives P x).card = r) =
      ∑ S ∈ F, flag (positives P x = S) := by
    have w (T : Finset A) : flag (positives P x = T) = if positives P x = T then (1:ℝ) else 0 := by
      unfold flag; split <;> simp_all
    simp only [w,sum_ite_eq]
    simp [F,flag,mem_powersetCard]
  change (iid p A).avg (fun x => flag ((positives P x).card = r)) = _
  simp_rw [e]
  rw [Law.avg_sum]
  refine (sum_congr (g:=fun _ => (p.pr P)^r*(1-p.pr P)^(Fintype.card A-r)) rfl ?_).trans ?_
  · intro S t
    exact (labeled p P S).trans (by rw [(mem_powersetCard.mp t).2])
  · rw [sum_const,nsmul_eq_mul,show F.card = (Fintype.card A).choose r by
      simp only [F,card_powersetCard,card_univ]]
    unfold basis
    ring

end
end EpsNets3D.Transversals.Records
