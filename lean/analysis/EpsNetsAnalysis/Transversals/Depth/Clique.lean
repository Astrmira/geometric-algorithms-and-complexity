module

public import EpsNetsAnalysis.Transversals.Depth.Caps
public import EpsNetsAnalysis.Transversals.Exchange.Independent

@[expose] public section

namespace EpsNets3D.Transversals.Depth
noncomputable section
open scoped Classical
open Finset Nav FreeSites Prob

variable {I A : Type} [Fintype I] {v : I → Space 3} {P : Law I} {β : ℝ}


def pairs := (univ : Finset (Fin 5 × Fin 5)).filter fun q => q.1 < q.2

theorem ten : pairs.card = 10 := by decide +kernel

def Caps.test (B : Caps v P β) (i j k : I) := 0 < eval (B.form i j) (v k)

def Caps.bad (B : Caps v P β) (i j k : I) :=
  B.test i j k ∨ B.test j k i ∨ B.test k i j

variable (B : Caps v P β)

theorem Caps.outside (h : 10*β < 1) (x : Fin 5 → I) :
    ∃ k, ∀ i j, i ≠ j → ¬B.test (x i) (x j) k := by
  let G := fun q : Fin 5 × Fin 5 => B.test (x q.1) (x q.2)
  have r : P.pr (fun k => ∃ q ∈ pairs,G q k) < 1 := calc
    _ ≤ ∑ q ∈ pairs,P.pr (G q) := Exchange.pr_union _ _ _
    _ ≤ ∑ _q ∈ pairs,β := sum_le_sum fun q _ => B.cost (x q.1) (x q.2)
    _ < 1 := by simpa [ten] using h
  have y : ∃ k, ¬ ∃ q ∈ pairs,G q k := by
    by_contra! t
    simp [Law.pr,t] at r
  obtain ⟨k,z⟩ := y
  refine ⟨k,fun i j e m => z ?_⟩
  rcases e.lt_or_gt with l|l
  · exact ⟨(i,j),mem_filter.mpr ⟨mem_univ _,l⟩,m⟩
  refine ⟨(j,i),mem_filter.mpr ⟨mem_univ _,l⟩,?_⟩
  change 0 < eval (B.form (x j) (x i)) (v k)
  rwa [B.symm]

def Spread (e : A → A → A → Prop) : Prop :=
  (∀ i j k, e i j k ↔ e j i k) ∧ (∀ i j k, e i j k ↔ e j k i) ∧
  ∀ x : Fin 5 ↪ A, ∃ i j k, i ≠ j ∧ i ≠ k ∧ j ≠ k ∧ e (x i) (x j) (x k)

/-- 五元组若所有三元组都通过检验，十个半空间共同遗漏的点就是第六点。 -/
theorem Caps.spread (h : 10*β < 1) (z : A → I) :
    Spread (fun i j k => B.bad (z i) (z j) (z k)) := by
  refine ⟨?_,?_,?_⟩
  · intro i j k
    simp only [Caps.bad,Caps.test]
    rw [B.symm (z i) (z j),B.symm (z j) (z k),B.symm (z k) (z i)]
    tauto
  · intro i j k
    simp only [Caps.bad]
    tauto
  intro x
  let y := z ∘ x
  obtain ⟨o,m⟩ := B.outside h y
  by_contra! u
  apply sixth (I:=Fin 5) (by simp) (v ∘ y) (v o)
  intro i j l
  refine ⟨B.form (y i) (y j),lt_of_le_of_ne (not_lt.mp (m i j l)) (B.strict _ _ _),
    B.hit _ _,?_,?_⟩
  · rw [B.symm]
    exact B.hit _ _
  intro k a b
  have t : ¬B.bad (y i) (y j) (y k) := u i j k l a.symm b.symm
  exact lt_of_le_of_ne (not_lt.mp (fun e => t (.inl e))) (B.strict _ _ _)

end
end EpsNets3D.Transversals.Depth
