module

public import EpsNetsAnalysis.Transversals.Orthants.Bound
public import Mathlib.Order.Bounds.Basic

@[expose] public section

namespace EpsNets3D.Transversals.Orthants
noncomputable section
open scoped Classical
open Finset

abbrev Triple := Fin 3 → ℕ

def p₀ : Fin 6 → Triple :=
  ![![0,3,3],![3,0,3],![3,3,0],![3,1,1],![1,3,1],![1,1,3]]

def q₀ : Fin 6 → Triple :=
  ![![0,4,4],![4,0,4],![4,4,0],![5,1,1],![1,5,1],![1,1,5]]

def s₀ (i : Fin 6) (l : Fin 3) := max (p₀ i l) (q₀ i l)
def t₀ (i : Fin 6) (l : Fin 3) := max 3 (q₀ i l)

-- 全集由共同上界 (5,5,5) 取得。
theorem realizes : Menu p₀ q₀ s₀ t₀ := by
  constructor
  · exact fun _ _ => le_max_left ..
  · exact fun _ _ => le_max_right ..
  · change ∀ i j, i ≠ j → ¬ ∀ l, p₀ j l ≤ s₀ i l
    decide +kernel
  · change ∀ i j l, p₀ j l ≤ t₀ i l
    decide +kernel
  · exact fun _ _ => le_max_right ..
  · change ∀ i j, i ≠ j → ¬ ∀ l, q₀ j l ≤ t₀ i l
    decide +kernel

theorem upper : ∀ i l, p₀ i l ≤ 5 ∧ q₀ i l ≤ 5 := by decide +kernel

theorem sharp : IsGreatest {m : ℕ | ∃ p q s t : Fin m → Triple, Menu p q s t} 6 := by
  refine ⟨⟨_,_,_,_,realizes⟩,?_⟩
  rintro _ ⟨p,q,s,t,h⟩
  exact six h

end
end EpsNets3D.Transversals.Orthants
