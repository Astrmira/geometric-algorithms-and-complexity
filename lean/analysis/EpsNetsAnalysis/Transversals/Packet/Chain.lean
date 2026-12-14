module

public import EpsNetsAnalysis.Transversals.Packet.Base

@[expose] public section

namespace EpsNets3D.Transversals.Packet
noncomputable section
open scoped Classical
open Finset

open Real Prob Switch Switch.Mark

variable {A B X L M Ω Ψ : Type} {k l m n : ℕ} {a b q η δ ξ : ℝ}


abbrev Label (A B X L : Type) := (X × B) ⊕ (A × L)

def along (c : Label A B X L → Bool) (t : X) (i : B) := c (.inl (t,i))
def across (c : Label A B X L → Bool) (y : A) (i : L) := c (.inr (y,i))

def pairWith {U W : Type} (u : U) : W ↪ U × W :=
  ⟨fun w => (u,w),fun _ _ h => congrArg Prod.snd h⟩

def combine (t : X) (y : A) (S : Finset B) (T : Finset L) :=
  (S.map (pairWith t)).disjSum (T.map (pairWith y))

theorem combine_card (t : X) (y : A) (S : Finset B) (T : Finset L) :
    (combine t y S T).card = S.card+T.card := by simp [combine]

theorem clear_both {c : Label A B X L → Bool} {t : X} {y : A}
    {S : Finset B} {T : Finset L}
    (g : clear (along c t) S) (h : clear (across c y) T) :
    clear c (combine t y S T) := by
  intro i k
  rcases mem_disjSum.mp k with ⟨b,m,rfl⟩|⟨l,m,rfl⟩
  · obtain ⟨z,e,rfl⟩ := mem_map.mp m
    exact g _ e
  obtain ⟨z,e,rfl⟩ := mem_map.mp m
  exact h _ e

variable (G : X → Sheet A B) (F : A → Sheet X L)

def middle (G : X → Sheet A B) (c : Label A B X L → Bool) (s : A × X → ℕ)
    (y : A) (t : X) := (G t).flow (along c t) (row s t) y

/-- 同一位置可在两个字中分别被选。第一字按输入后缀寻址，余下各字按输出前缀寻址。 -/
def chain : Sheet (A × X) (Label A B X L) where
  hit x y := combine x.2 y.1 ((G x.2).hit x.1 y.1) ((F y.1).hit x.2 y.2)
  flow c s y := (F y.1).flow (across c y.1) (middle G c s y.1) y.2
  route c s y := by
    obtain ⟨t,m,b⟩ := (F y.1).route (across c y.1) (middle G c s y.1) y.2
    obtain ⟨i,u,q⟩ := (G t).route (along c t) (row s t) y.1
    refine ⟨(i,t),clear_both u m,?_⟩
    rw [combine_card,←Nat.add_assoc]
    exact b.trans (Nat.add_le_add_right q _)
  live c x := by
    obtain ⟨y,h⟩ := (G x.2).live (along c x.2) x.1
    obtain ⟨z,g⟩ := (F y).live (across c y) x.2
    exact ⟨(y,z),clear_both h g⟩

theorem chain_bound (u : ∀ t,(G t).bound m) (v : ∀ y,(F y).bound n) :
    (chain G F).bound (m+n) := by
  intro x y
  rw [chain,combine_card]
  exact Nat.add_le_add (u ..) (v ..)

variable [Fintype A] [Fintype B] [Fintype X] [Fintype L]

theorem total_risk (c : Label A B X L → Bool) (s : A × X → ℕ) :
    risk η a b (chain G F) c s =
      (∑ t,risk η a b (G t) (along c t) (row s t)) +
      ∑ y,risk η a b (F y) (across c y) (middle G c s y) := by
  have e : demand a b c = (∑ t,demand a b (along c t)) + ∑ y,demand a b (across c y) := by
    simp only [demand,Fintype.sum_sum_type,Fintype.sum_prod_type,along,across]
    rfl
  have r : funds s = ∑ t,funds (row s t) := by
    rw [funds,Fintype.sum_prod_type,sum_comm]
    rfl
  have q : funds ((chain G F).flow c s) =
      ∑ y,funds ((F y).flow (across c y) (middle G c s y)) := by
    rw [funds,Fintype.sum_prod_type]
    rfl
  have l : (∑ y,funds (middle G c s y)) = ∑ t,funds ((G t).flow (along c t) (row s t)) := by
    unfold funds
    rw [sum_comm]
    rfl
  simp only [risk,profit,←mul_sum,sum_sub_distrib,e,q,r,l]
  ring

end
end EpsNets3D.Transversals.Packet
