module

public import EpsNetsAnalysis.Transversals.Remaining.WireMass

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {V E : Type} [Fintype V] [Fintype E]

-- 每条边的两个端点任意排序，颜色为假的点被选入独立集。
structure Cubic (V E : Type) [Fintype V] [Fintype E] where
  left : E → V
  right : E → V
  law : ∀ f : V → ℕ, (∑ e, (f (left e)+f (right e))) = 3 * ∑ v, f v

def omitSize (x : V → Bool) := ∑ v, (!x v).toNat
def Safe (G : Cubic V E) (x : V → Bool) := ∀ e, x (G.left e)=true ∨ x (G.right e)=true
def Has (G : Cubic V E) (k : ℕ) := ∃ x, Safe G x ∧ k ≤ omitSize x
def Bounded (G : Cubic V E) (k : ℕ) := ∀ x, Safe G x → omitSize x ≤ k
def crossing (G : Cubic V E) (x : V → Bool) := ∑ e, (xor (x (G.left e)) (x (G.right e))).toNat
def inside (G : Cubic V E) (x : V → Bool) := ∑ e, ((!x (G.left e)) && (!x (G.right e))).toNat

theorem cubic_size (G : Cubic V E) : 2*Fintype.card E = 3*Fintype.card V := by
  simpa [mul_comm,show 1+1=2 by decide] using G.law (fun _ => 1)

theorem omit_comp (x : V → Bool) : size x + omitSize x = Fintype.card V := by
  have q (v : Bool) : v.toNat + (!v).toNat = 1 := by cases v <;> decide
  simp [size,omitSize,← sum_add_distrib,q]

theorem crossing_id (G : Cubic V E) (x : V → Bool) :
    crossing G x + 2*inside G x = 3*omitSize x := by
  rw [crossing,inside,omitSize,← G.law (fun i => (!x i).toNat),mul_sum,← sum_add_distrib]
  apply sum_congr rfl
  intro e _
  cases x (G.left e) <;> cases x (G.right e) <;> decide

theorem safe_credit {G : Cubic V E} {x : V → Bool} (a : Safe G x) :
    size x + crossing G x = Fintype.card V + 2*omitSize x := by
  have t : inside G x = 0 := by
    apply sum_eq_zero
    intro e _
    rcases a e with b|b <;> simp [b]
  have h := crossing_id G x
  have v := omit_comp x
  omega

theorem cubic_half (G : Cubic V E) {k : ℕ} (a : Fintype.card V = 2*k) :
    Bounded G k := by
  intro x h
  have t : crossing G x ≤ Fintype.card E := by
    have w (v : Bool) : v.toNat ≤ 1 := by cases v <;> decide
    simpa [crossing] using sum_le_sum (s:=univ) fun e _ =>
      w (xor (x (G.left e)) (x (G.right e)))
  have b := safe_credit h
  have v := omit_comp x
  have c := cubic_size G
  omega

end
end EpsNets3D.Transversals.LongGap
