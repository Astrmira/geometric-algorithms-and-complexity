module

public import EpsNetsAnalysis.Transversals.Packet.Chain
public import EpsNetsAnalysis.Transversals.Packet.Digit

@[expose] public section

namespace EpsNets3D.Transversals.Packet
noncomputable section
open scoped Classical
open Finset

open Real Prob Switch Switch.Mark

variable {A B X L M Ω Ψ : Type} {k l m n : ℕ} {a b q η δ ξ : ℝ}


variable [Fintype Ω] [Fintype Ψ]

inductive Built (D : Roll A A Ω) : ℕ → {X L : Type} → (Sheet X L → Prop) → Prop where
  | unit : Built D 1 (fun G => ∃ z, G=D.sheet z)
  | grow {k : ℕ} {X L : Type} {P : Sheet X L → Prop} (h : Built D k P) :
      Built D (k+1) (fun W => ∃ (f : X → Ω) (g : A → Sheet X L),
        (∀ y,P (g y)) ∧ W=chain (D.sheet ∘ f) g)

variable [Fintype A] [DecidableEq A] [Fintype X] [DecidableEq X]
  [Fintype B] [Fintype L]

def Roll.extend (G : Roll A B Ω) (F : Roll X L Ψ) :
    Roll (A × X) (Label A B X L) ((X → Ω) × (A → Ψ)) where
  law := (product fun _ : X => G.law).both (product fun _ : A => F.law)
  sheet z := chain (G.sheet ∘ z.1) (F.sheet ∘ z.2)

theorem Roll.safe.extend {G : Roll A B Ω} {F : Roll X L Ψ}
    (g : G.safe η a b) (f : F.safe η a b) : (G.extend F).safe η a b := by
  intro c s
  have u := exp_pair G.law F.law
    (fun t x => risk η a b (G.sheet x) (along c t) (row s t))
    (fun x y z => risk η a b (F.sheet z) (across c y) (middle (G.sheet ∘ x) c s y))
    (fun _ => g _ _) (fun _ _ => f _ _)
  apply le_trans _ u
  apply Law.avg_le
  intro z
  exact le_of_eq (congrArg exp (total_risk (G.sheet ∘ z.1) (F.sheet ∘ z.2) c s))

variable [Nonempty A]

def feasible (D : Roll A A Ω) (k : ℕ) (η a b : ℝ) :=
  ∃ (X L Ψ : Type) (_ : Fintype X) (_ : DecidableEq X) (_ : Nonempty X)
    (_ : Fintype L) (_ : DecidableEq L) (_ : Fintype Ψ)
    (F : Roll X L Ψ) (P : Sheet X L → Prop),
    Fintype.card X=(Fintype.card A)^k ∧ Fintype.card L=Fintype.card X*k ∧
    Built D k P ∧ (∀ z,P (F.sheet z)) ∧ (∀ z,(F.sheet z).bound (Fintype.card A*k)) ∧
    F.safe η a b

theorem iterate {D : Roll A A Ω} (g : D.safe η a b) (h : 0 < k) :
    feasible D k η a b := by
  induction k with
  | zero => omega
  | succ k ih =>
    rcases Nat.eq_zero_or_pos k with e|e
    · subst k
      refine ⟨A,A,Ω,inferInstance,inferInstance,inferInstance,inferInstance,inferInstance,
        inferInstance,D,_,by simp,by simp,.unit,fun z => ⟨z,rfl⟩,?_,g⟩
      exact fun z x y => by simpa using card_le_univ ((D.sheet z).hit x y)
    obtain ⟨X,L,Ψ,fx,dx,nx,fl,dl,op,F,P,m,n,c,t,v,u⟩ := ih e
    refine ⟨A × X,Label A A X L,_,inferInstance,inferInstance,inferInstance,inferInstance,
      inferInstance,inferInstance,D.extend F,_,?_,?_,.grow c,?_,?_,g.extend u⟩
    · rw [Fintype.card_prod,m,pow_succ,mul_comm]
    · rw [Fintype.card_sum,Fintype.card_prod,Fintype.card_prod,Fintype.card_prod,n]
      ring
    · exact fun z => ⟨z.1,F.sheet ∘ z.2,fun _ => t _,rfl⟩
    · intro z
      rw [show Fintype.card A * (k+1) = Fintype.card A + Fintype.card A*k from by ring]
      exact chain_bound (D.sheet ∘ z.1) (F.sheet ∘ z.2) (fun _ _ _ => card_le_univ _) (fun _ => v _)

end
end EpsNets3D.Transversals.Packet
