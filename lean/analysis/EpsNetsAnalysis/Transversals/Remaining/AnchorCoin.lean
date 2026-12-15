module

public import EpsNetsAnalysis.Transversals.Remaining.AnchorTally
public import EpsNetsAnalysis.Transversals.Remaining.AnchorBind

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset Prob Nav Terminal FreeSites Filter Topology
open scoped Classical
noncomputable section

open scoped RealInnerProductSpace
variable {I A B : Type} {D : Trial I} {S T : Finset I} {u : E}

variable [Fintype A] [Fintype B]

theorem support_perm (y : A → I) (e : B ≃ A) : support (y ∘ e) = support y := by
  ext k
  rw [seen,seen]
  exact ⟨fun ⟨a,h⟩ => ⟨e a,h⟩,fun ⟨a,h⟩ => ⟨e.symm a,by simpa using h⟩⟩

variable [Fintype I] [DecidableEq A]

def Trial.fraction (D : Trial I) (p : Law I) (S : Finset I) :=
  p.pr (D.above (D.chosen S))

def Trial.term (D : Trial I) (p : Law I) (f : ℝ → ℝ) (S : Finset I) :=
  flag (D.binds S) * f (D.fraction p S)

def Trial.coin (D : Trial I) (p : Law I) (j : ℕ) (f : ℝ → ℝ) :=
  (iid p (Fin j)).avg fun y => D.term p f (support y)

theorem Trial.component (D : Trial I) (p : Law I) {j : ℕ} (P : Parts A j) :
    (iid p A).avg (fun y => flag (D.runs (support y) ∧ D.tight y = P.val)) =
    D.coin p j (fun z => z^(Fintype.card A-j)) := by
  let rem := ↥(P.valᶜ:Finset A)
  let F (y : P.val → I) (x : (P.valᶜ:Finset A) → I) :=
    flag (D.binds (support y) ∧ ∀ i, D.above (D.chosen (support y)) (x i))
  simp_rw [D.partition]
  refine (split_avg p P.val F).trans ?_
  refine Eq.trans ?_ (permute_avg p (listing P)
    (fun y => D.term p (fun z => z^(Fintype.card A-j)) (support y)))
  apply congrArg (iid p P.val).avg
  funext y
  simp only [F,flag_and,Law.avg_mul,term,support_perm,fraction]
  have h := pr_all p (D.above (D.chosen (support y))) rem
  unfold rem at h
  rw [Fintype.card_coe,card_compl,size_part] at h
  exact congrArg ((flag (D.binds (support y))) * ·) h

theorem Trial.block_mean (D : Trial I) (p : Law I) (A : Type) [Fintype A] [DecidableEq A] (j : ℕ) :
    (iid p A).avg (fun y => D.block y j) =
    ((Fintype.card A).choose j:ℝ) * D.coin p j (fun z => z^(Fintype.card A-j)) := by
  unfold block
  rw [Law.avg_sum]
  simp_rw [D.component p]
  rw [sum_const,card_univ,pieces,nsmul_eq_mul]

end
end EpsNets3D.Transversals.Records
