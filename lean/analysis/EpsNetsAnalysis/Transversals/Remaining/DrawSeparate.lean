module

public import EpsNetsAnalysis.Transversals.Remaining.DrawCut

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal FreeSites Filter Topology
variable {A B C I J : Type} [Fintype A] [Fintype B] [Fintype C] [Fintype I]
  {R : I → J → Prop} {p : Law I}

variable [DecidableEq A] [DecidableEq B]

omit [Fintype C] [Fintype A] [Fintype B] [DecidableEq A] [DecidableEq B] in
theorem sep_permute {D : Type} (x : A → Space 3) (y : B → Space 3) (u : C ≃ A) (w : D ≃ B) :
    Separates x y ↔ Separates (x ∘ u) (y ∘ w) := by
  constructor
  · rintro ⟨a,h⟩
    exact ⟨a,fun i j => h _ _⟩
  · rintro ⟨a,h⟩
    exact ⟨a,fun i j => by simpa using h (u.symm i) (w.symm j)⟩

def separation (p : Law I) (w : I → Space 3) (t s : ℕ) :=
  (iid p (Fin s)).avg fun y =>
    (iid p (Fin t)).avg fun x => flag (Separates (w ∘ x) (w ∘ y))

theorem want_cut (p : Law I) (w : I → Space 3) {s t : ℕ} (e : Fintype.card A = s+t)
    (S : Parts A s) :
    (iid p A).avg (fun x => flag (cut (w ∘ x) S.val)) = separation p w t s := by
  let F := fun (y : S.val → I) (x : (S.valᶜ:Finset A) → I) =>
    flag (Separates (w ∘ x) (w ∘ y))
  refine (split_avg p S.val F).trans ?_
  refine Eq.trans ?_ (permute_avg p (listing S) (fun y =>
    (iid p (Fin t)).avg fun x => flag (Separates (w ∘ x) (w ∘ y))))
  apply congrArg (iid p S.val).avg
  funext y
  refine Eq.trans ?_ (permute_avg p (outside S e) (fun x =>
    flag (Separates (w ∘ x) (w ∘ (y ∘ listing S)))))
  apply congrArg (iid p (↥(S.valᶜ:Finset A))).avg
  funext x
  exact congrArg flag (propext (sep_permute (w ∘ x) (w ∘ y) (outside S e) (listing S)))

theorem cut_mean (p : Law I) (w : I → Space 3) {s t : ℕ} (e : Fintype.card A = s+t) :
    (iid p A).avg (fun x => countCuts (w ∘ x) s) =
    ((s+t).choose s:ℝ) * separation p w t s := by
  unfold countCuts
  rw [Law.avg_sum]
  simp_rw [want_cut p w e]
  rw [sum_const,card_univ,pieces,e,nsmul_eq_mul]

end
end EpsNets3D.Transversals.Records
