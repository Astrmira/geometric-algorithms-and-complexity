module

public import EpsNetsAnalysis.Transversals.Proof19.CoinForm

@[expose] public section
namespace EpsNets3D.Transversals.Hard.ProductLaw
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {I J : Type} [Fintype I] {S T : Finset I}
  {R : I → J → Prop} {k : ℕ} {p : ℝ} {f g : Act I}

theorem with_unit (b : S.card*p=2) (g : Act I) :
    span p S (1*g) = form p S 1 g := by
  simp [form,unit b,energy,weight,delta]

theorem with_bits (b : S.card*p=2) (i j : I) :
    span p S (bit i * bit j) = form p S (bit i) (bit j) := by
  rw [form,single b,single b,energy_atom,energy_atom,weight_atom,weight_atom]
  by_cases n : i=j
  · subst j
    rw [←sq,bit_idem,single b]
    simp only [flag,mem_univ,↓reduceIte]
    split <;> ring
  rw [pair b n,ite_eq_right n,ite_eq_right n]
  ring

theorem extend {u : Act I} (h : Low 1 f)
    (o : span p S (1*u) = form p S 1 u)
    (v : ∀ i, span p S (bit i*u) = form p S (bit i) u) :
    span p S (f*u) = form p S f u := by
  induction h with
  | monoX T r =>
    rcases Nat.eq_zero_or_pos T.card with z|z
    · rw [card_eq_zero.mp z,X_empty]
      exact o
    obtain ⟨i,rfl⟩ := card_eq_one.mp (show T.card = 1 by omega)
    exact v i
  | add _ _ a b =>
    rw [linear_add,←a,←b,add_mul,span,mul_add,map_add]
    rfl
  | smul r _ a =>
    rw [linear_smul,←a,smul_mul_assoc,span,mul_smul_comm,map_smul,smul_eq_mul]
    rfl

theorem gram (b : S.card*p=2) (a : Low 1 f) (v : Low 1 g) :
    span p S (f*g) = form p S f g := by
  apply extend a (with_unit b g)
  intro i
  rw [mul_comm,symmetric]
  exact extend v (with_unit b _) (fun j => with_bits b j i)

end
end EpsNets3D.Transversals.Hard.ProductLaw
