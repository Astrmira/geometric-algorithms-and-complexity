module

public import EpsNetsAnalysis.Transversals.Lattice.Assembly

@[expose] public section

namespace EpsNets3D.Transversals.Lattice
noncomputable section
open scoped Classical
open Finset

open NetGraph

variable {I V E : Type} {s t : I} {P : I → ℤ × ℤ}

open Incidence

variable [Fintype V] [Fintype E] [Fintype I] {D : Incidence V E}


def IndependentYes (D : Incidence V E) (k : ℕ) := ∃ S, D.independent S ∧ k ≤ S.card

def complete (I : Type) [Fintype I] : Graph I where
  adj i := univ.erase i
  symm := fun i j => by simp [ne_comm]
  free := fun _ => notMem_erase _ _

theorem complete_good (h : Function.Injective P) : good (distP P) (complete I) := by
  intro i
  refine ⟨(complete I).free i,fun j m => ⟨j,mem_erase.mpr ⟨m,mem_univ _⟩,?_⟩⟩
  simp only [distP,metric,Function.comp_apply,dist_self]
  exact dist_pos.mpr ((point_inj.comp h).ne m.symm)

theorem edge_budget (G : Graph I) : cost G ≤ Fintype.card I ^ 2 := by
  have e : total G ≤ ∑ _i : I, Fintype.card I :=
    sum_le_sum fun i _ => card_le_univ (G.adj i)
  have b : total G ≤ Fintype.card I^2 := by simpa [pow_two] using e
  exact (Nat.div_le_self ..).trans b

namespace Assembly
variable (A : Assembly D P)

theorem base_ge : Fintype.card V ≤ A.baseline := by
  have b := Nat.mul_le_mul_left (Fintype.card V) (show 1 ≤ A.C from A.positive)
  unfold baseline
  omega

/-- 即使局部基准没有预设上界，全图方案也给出二次规模的总预算界。 -/
theorem base_le : A.baseline ≤ Fintype.card I ^ 2 + Fintype.card V := by
  obtain ⟨S,_,q⟩ := A.lower _ (complete_good A.distinct)
  exact q.trans (add_le_add (edge_budget _) (card_le_univ _))

theorem decision {k : ℕ} (h : k ≤ Fintype.card V) :
    IndependentYes D k ↔ UndirectedYes (distP P) (A.baseline - k) := by
  constructor
  · rintro ⟨S,e,w⟩
    obtain ⟨G,g,u⟩ := A.upper S e
    exact ⟨G,g,by omega⟩
  rintro ⟨G,g,u⟩
  obtain ⟨S,e,w⟩ := A.lower G g
  have t := A.base_ge
  exact ⟨S,e,by omega⟩

theorem optimum :
    ∃ (S : Finset V) (G : Graph I),
      D.independent S ∧ (∀ T, D.independent T → T.card ≤ S.card) ∧
      good (distP P) G ∧ (∀ H, good (distP P) H → cost G ≤ cost H) ∧
      cost G + S.card = A.baseline := by
  let R := univ.filter D.independent
  have r : R.Nonempty := ⟨∅,mem_filter.mpr ⟨mem_univ _,fun _ m => (notMem_empty _ m).elim⟩⟩
  obtain ⟨S,a,b⟩ := exists_max_image R Finset.card r
  have u : D.independent S := (mem_filter.mp a).2
  have m (T) (h : D.independent T) : T.card ≤ S.card :=
    b T (mem_filter.mpr ⟨mem_univ _,h⟩)
  have e (H) (g : good (distP P) H) : A.baseline ≤ cost H + S.card := by
    obtain ⟨T,t,q⟩ := A.lower H g
    exact q.trans (add_le_add le_rfl (m T t))
  obtain ⟨G,g,w⟩ := A.upper S u
  exact ⟨S,G,u,m,g,fun H h => by have := e H h;omega,le_antisymm w (e G g)⟩

/-- 装配前提原样保留。目标证书只涉及整数平方距离和布尔邻接表。 -/
theorem conditional {k : ℕ} (h : k ≤ Fintype.card V) :
    A.baseline - k ≤ Fintype.card I^2 + Fintype.card V ∧
    (IndependentYes D k ↔ ∃ b, verifyUndir (cmp P) (A.baseline-k) b) ∧
    (IndependentYes D k ↔ UndirectedYes (distP P) (A.baseline-k)) :=
  ⟨(Nat.sub_le _ _).trans A.base_le,(A.decision h).trans verified,A.decision h⟩

end Assembly

end
end EpsNets3D.Transversals.Lattice
