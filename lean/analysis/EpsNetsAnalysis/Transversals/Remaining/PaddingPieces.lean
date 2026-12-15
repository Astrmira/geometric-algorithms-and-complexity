module

public import EpsNetsAnalysis.Transversals.Remaining.CubicUnion

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

def tetra : Cubic (Fin 4) (Fin 6) where
  left := ![0,0,0,1,1,2]
  right := ![1,2,3,2,3,3]
  law f := by
    simp [Fin.sum_univ_succ]
    omega

def pairs : Cubic (Bool × Pin) (Pin × Pin) where
  left e := (false,e.1)
  right e := (true,e.2)
  law f := by
    simp [Fintype.sum_prod_type,Fin.sum_univ_succ]
    omega

theorem tetra_yes : Has tetra 1 := by
  refine ⟨![false,true,true,true],?_,?_⟩
  · intro e;fin_cases e <;> decide
  unfold omitSize
  decide

theorem pairs_yes : Has pairs 3 := by
  refine ⟨fun x => x.1,fun _ => Or.inr rfl,?_⟩
  simp [omitSize,Fintype.sum_prod_type]

theorem tetra_bound : Bounded tetra 1 := by
  intro x p
  have a := p 0
  have b := p 1
  have c := p 2
  have d := p 3
  have e := p 4
  have f := p 5
  simp [tetra,omitSize,Fin.sum_univ_succ] at *
  cases n₀ : x 0 <;> cases n₁ : x 1 <;> cases n₂ : x 2 <;> cases n₃ : x 3 <;> simp_all

theorem pairs_bound : Bounded pairs 3 := cubic_half _ (by simp)

end
end EpsNets3D.Transversals.LongGap
