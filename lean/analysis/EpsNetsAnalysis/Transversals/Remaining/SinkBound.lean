module

public import EpsNetsAnalysis.Transversals.Remaining.PairTotal

@[expose] public section
namespace EpsNets3D.Transversals.Choice
open Finset Stars
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {S : Graph I} {P : I → Graph I → Graph I} {d : Stars.Task I}
  {F : Finset I → Oracle I} {D : I → I → ℝ} {G Z : NetGraph.Graph I}

def trials (I : Type) [Fintype I] (d : Stars.Task I) :=
  insert (major d) (univ.image (team (words I)))

theorem trials_size (d : Stars.Task I) : (trials I d).card ≤ 4*Fintype.card I + 3 := by
  have a : (univ.image (team (words I))).card ≤ Fintype.card (Masks (Length I)) :=
    card_image_le.trans (card_univ.le)
  exact (card_insert_le _ _).trans (Nat.succ_le_succ (a.trans (menu_number I)))

def Answers (d : Stars.Task I) (F : Finset I → Oracle I) :=
  ∀ C ∈ trials I d, Reply d C (F C)

theorem trial_min (d : Stars.Task I) (P : I → Graph I → Graph I) (F : Finset I → Oracle I) :
    ∃ C ∈ trials I d, ∀ J ∈ trials I d, (centers d P C (F C)).card ≤ (centers d P J (F J)).card :=
  exists_min_image _ (fun C => (centers d P C (F C)).card) (insert_nonempty _ _)

def outcome (d : Stars.Task I) (P : I → Graph I → Graph I) (F : Finset I → Oracle I) :=
  let C := Classical.choose (trial_min d P F)
  centers d P C (F C)

theorem Answers.result (f : Answers d F) (p : Pins d P) :
    d.serve (outcome d P F) ∧ ∀ S, d.serve S → ∀ C ∈ trials I d, Gain d S (outcome d P F).card C := by
  obtain ⟨m,q⟩ := Classical.choose_spec (trial_min d P F)
  exact ⟨((f _ m).centers p).1,fun _ s _ u => ((f _ u).centers p).2 _ s _ (q _ u)⟩

theorem five_thirds {M R n L H J B k : ℕ}
    (size : 3 ≤ n) (mand : n ≤ 2*M) (tree : n ≤ M + R + 1)
    (active : n+k ≤ M+J+L+H ∨ 2*R ≤ L)
    (cross : 40*B+20*J+6*L+9*H ≤ 80*R)
    (split : 5*B+3*L ≤ 10*R+J+6*k) : 5*B + 3*n ≤ 5*M + 10*R := by
  rcases active with a|a
  · omega
  rcases lt_trichotomy R 1 with t|t|t <;> omega

theorem answer_cost (a : Loyal D) (p : Pins (navigate a) P) (f : Answers (navigate a) F)
    (size : 3 ≤ Fintype.card I) (g : NetGraph.good D G) :
    5*NetGraph.cost (install D (outcome (navigate a) P F)) + 3*Fintype.card I ≤ 10*NetGraph.cost G := by
  let d := navigate a
  let T := edges (NetGraph.rest D G)
  have z : d.serve T := (residual a g).1
  have t := (f.result p).2 _ z
  have c := crossing (words I).injective z (fun m =>
    t _ (mem_insert_of_mem (mem_image_of_mem _ (mem_univ m))))
  have b := by_degree z (t _ (mem_insert_self _ _))
  have r := active_sites (S:=T) g rfl z
  have m := installation (a:=a) (f.result p).1
  have u : NetGraph.cost (NetGraph.forced D) + T.card = NetGraph.cost G := (residual a g).2
  have _ : Nontrivial I := Fintype.one_lt_card_iff_nontrivial.mp (by omega)
  have l := NetGraph.forced_lower D
  rw [← NetGraph.twice] at l
  obtain ⟨y⟩ := (inferInstance : Nonempty I)
  have v := connected g y
  have tree : Fintype.card I ≤ NetGraph.cost (NetGraph.forced D) + T.card + 1 := by rw [u];exact v
  have e := five_thirds size l tree r c b
  rw [m.2,← u]
  dsimp only [d,T] at e ⊢
  omega

end
end EpsNets3D.Transversals.Choice
