module

public import EpsNetsAnalysis.Transversals.Remaining.CubicCut

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {V E U F : Type} [Fintype V] [Fintype E] [Fintype U] [Fintype F]
variable {G : Cubic V E} {J : Cubic U F} {a b : ℕ}

def unionGraph (G : Cubic V E) (J : Cubic U F) : Cubic (V ⊕ U) (E ⊕ F) where
  left := Sum.elim (fun e => .inl (G.left e)) (fun e => .inr (J.left e))
  right := Sum.elim (fun e => .inl (G.right e)) (fun e => .inr (J.right e))
  law f := by
    rw [Fintype.sum_sum_type,Fintype.sum_sum_type,mul_add]
    exact congrArg₂ (·+·) (G.law (fun v => f (.inl v))) (J.law (fun v => f (.inr v)))

theorem union_witness (x : V → Bool) (y : U → Bool) :
    omitSize (Sum.elim x y) = omitSize x + omitSize y := by
  rw [omitSize,Fintype.sum_sum_type];rfl

theorem union_yes (h : Has G a) (k : Has J b) : Has (unionGraph G J) (a+b) := by
  obtain ⟨x,p,l⟩ := h
  obtain ⟨y,q,m⟩ := k
  refine ⟨Sum.elim x y,?_,(Nat.add_le_add l m).trans_eq (union_witness x y).symm⟩
  rintro (e|e)
  · exact p e
  exact q e

theorem union_bound (h : Bounded G a) (k : Bounded J b) :
    Bounded (unionGraph G J) (a+b) := by
  intro x u
  rw [omitSize,Fintype.sum_sum_type]
  exact Nat.add_le_add (h (fun v => x (.inl v)) (fun e => u (.inl e)))
    (k (fun v => x (.inr v)) (fun e => u (.inr e)))

def copies (m : ℕ) (G : Cubic V E) : Cubic (Fin m × V) (Fin m × E) where
  left e := (e.1,G.left e.2)
  right e := (e.1,G.right e.2)
  law f := by
    rw [Fintype.sum_prod_type,Fintype.sum_prod_type,mul_sum]
    exact sum_congr rfl fun i _ => G.law (fun v => f (i,v))

theorem copies_yes (m : ℕ) (h : Has G a) : Has (copies m G) (m*a) := by
  obtain ⟨x,p,t⟩ := h
  refine ⟨fun r => x r.2,fun e => p e.2,?_⟩
  rw [omitSize,Fintype.sum_prod_type]
  change m*a ≤ ∑ _ : Fin m, omitSize x
  rw [sum_const,card_univ,Fintype.card_fin,smul_eq_mul]
  exact Nat.mul_le_mul_left m t

theorem copies_bound (m : ℕ) (h : Bounded G a) : Bounded (copies m G) (m*a) := by
  intro x p
  have w := sum_le_sum (s:=univ) fun i _ => h (fun v => x (i,v)) (fun e => p (i,e))
  rw [sum_const,card_univ,Fintype.card_fin,smul_eq_mul] at w
  rw [omitSize,Fintype.sum_prod_type]
  exact w

end
end EpsNets3D.Transversals.LongGap
