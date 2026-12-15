module

public import EpsNetsAnalysis.Transversals.Proof17.Embedding

@[expose] public section
namespace EpsNets3D.Transversals.Records.Prefix
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Polynomial Stair Gale
variable {A : Type} [DecidableEq A] {S T D L U : Finset A} {m r k : ℕ}
variable [Fintype A] {v : A → Space 3} {p : A}

theorem aligned (b : Selector v) (D : Parts S 3) :
    rim (align b S) D = rim b (embed D) ∧ baseVal (align b S) D = baseVal b (embed D) := by
  have h : ∃ T : Parts S 3, triple D = triple T := ⟨D,rfl⟩
  simp only [rim,baseVal,align,dite_eq_left h,← triple_unique h.choose_spec,and_self]

omit [Fintype A] [DecidableEq A] in
theorem empty_here (H S : Finset A) (R : Finset S) (t : ∀ x : S, x ∈ R ↔ x.val ∈ H) :
    R.card = 0 ↔ Disjoint H S := by
  rw [card_eq_zero,disjoint_left]
  refine ⟨fun e x m n => ?_,fun u => eq_empty_of_forall_notMem fun x h =>
    u ((t _).mp h) x.property⟩
  have a := (t ⟨x,n⟩).mpr m
  rw [e] at a
  contradiction

theorem matched (b : Selector v) (D : Parts S 3) :
    onLayer (align b S) D 0 =
    event (embed D).val (high b (embed D)) S + event (embed D).val (low b (embed D)) S := by
  obtain ⟨h,l⟩ := aligned b D
  have u : (embed D).val ⊆ S := project_sub D.val
  have p := empty_here (high b (embed D)) S (high (align b S) D)
    (fun x => by simp [high,h,l])
  have q := empty_here (low b (embed D)) S (low (align b S) D)
    (fun x => by simp [low,h,l])
  simp only [onLayer,event,p,q,u,true_and]

theorem aligned_sum (b : Selector v) (S : Finset A) :
    (∑ D : Parts S 3, onLayer (align b S) D 0) = boundary b S := by
  let f (T : Parts A 3) := event T.val (high b T) S + event T.val (low b T) S
  have sub (T) (n : f T ≠ 0) : T.val ⊆ S := by
    by_contra t
    exact n (by simp [f,event,flag,t])
  refine sum_bij_ne_zero (fun D _ _ => embed D) (fun _ _ _ => mem_univ _) ?_ ?_ ?_
  · intro D _ _ E _ _ e
    exact Subtype.ext (image_injective Subtype.val_injective (congrArg Subtype.val e))
  · intro T _ n
    obtain ⟨D,rfl⟩ := part_surj T (sub T n)
    exact ⟨D,mem_univ _,by rw [matched];exact n,rfl⟩
  exact fun D _ _ => matched b D

end
end EpsNets3D.Transversals.Records.Prefix
