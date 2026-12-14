module

public import EpsNetsAnalysis.Transversals.Remaining.JointTask

@[expose] public section
namespace EpsNets3D.Transversals.Stars
open Finset
open scoped Classical
noncomputable section

variable {I : Type} {S T K : Graph I} {d : Task I} {v : I} {n : ℕ}

def Task.select (d : Task I) (v : I) (K : Graph I) (n : ℕ) :=
  if h : d.extend v K n then Classical.choose h else ∅

theorem Task.selected (h : d.extend v K n) :
    d.row v (d.select v K n) ∧ K ⊆ d.select v K n ∧ (d.select v K n).card = n := by
  rw [select,dite_eq_left h]
  exact Classical.choose_spec h

variable [Fintype I] {A : I → Graph I}

theorem Task.merge (h : ∀ v, d.row v (A v)) :
    d.serve (univ.biUnion A) := by
  constructor
  · intro e m
    obtain ⟨v,_,u⟩ := mem_biUnion.mp m
    exact inc_sub _ _ ((h v).1 u)
  intro v
  apply d.mono (h v).2
  exact fun e me => inc.mpr ⟨mem_biUnion.mpr ⟨v,mem_univ _,me⟩,(inc.mp ((h v).1 me)).2⟩

-- 共同指定的边两端都已付费，合并时每条只需保留一份。
theorem merge_size (k : Simple K) (h : ∀ v, incident K v ⊆ A v) :
    (univ.biUnion A).card + K.card ≤ ∑ v, (A v).card := by
  let F := fun v => A v \ incident K v
  have eq : (∑ v, (F v).card) + 2*K.card = ∑ v, (A v).card := by
    rw [← k.total,← sum_add_distrib]
    exact sum_congr rfl fun v _ => card_sdiff_add_card_eq_card (h v)
  have sub : univ.biUnion A ⊆ K ∪ univ.biUnion F := by
    intro e m
    obtain ⟨v,mv,u⟩ := mem_biUnion.mp m
    by_cases a : e ∈ K
    · exact mem_union_left _ a
    exact mem_union_right _ (mem_biUnion.mpr
      ⟨v,mv,mem_sdiff.mpr ⟨u,fun q => a (inc.mp q).1⟩⟩)
  have r := (card_le_card sub).trans
    ((card_union_le _ _).trans (Nat.add_le_add_left card_biUnion_le _))
  omega

def Task.buy (d : Task I) (K : Graph I) (r : I → ℕ) :=
  univ.biUnion (fun v => d.select v (incident K v) (r v))

theorem Task.purchase {r : I → ℕ} (ku : K ⊆ d.U) (h : ∀ v, d.extend v (incident K v) (r v)) :
    d.serve (d.buy K r) ∧ (d.buy K r).card + K.card ≤ ∑ v, r v := by
  let A := fun v => d.select v (incident K v) (r v)
  refine ⟨merge (A:=A) (fun v => (selected (h v)).1),?_⟩
  have b := merge_size (A:=A) (d.simple.mono ku) (fun v => (selected (h v)).2.1)
  exact b.trans_eq (sum_congr rfl fun v _ => (selected (h v)).2.2)

def Task.saved (d : Task I) (m : ℕ) := d.buy (pieces d.good d.U m) d.r

theorem Task.blocks {m : ℕ} (p : 0 < m) (f : d.four) (tu : T ⊆ d.U) (r : d.good T) :
    d.serve (d.saved m) ∧ (d.saved m).card + (pieces d.good d.U m).card ≤ ∑ v, d.r v ∧
    m*T.card ≤ 4*(m+1)*(pieces d.good d.U m).card := by
  obtain ⟨u,x,b⟩ := d.fit.pieces p
  have w := purchase u x
  exact ⟨w.1,w.2,b T tu r (tiny f r)⟩

end
end EpsNets3D.Transversals.Stars
