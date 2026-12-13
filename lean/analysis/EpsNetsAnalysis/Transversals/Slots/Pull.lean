module

public import EpsNetsAnalysis.Transversals.Slots.Batch
public import EpsNetsAnalysis.Transversals.Slots.Price

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

open Nav
variable {I J U : Type} {d k l t m B n : ℕ} {a b : ℝ}
  {S T V : Finset I} {i : I} {j : J}

variable {f g : Act I} {E : Exp I}

variable [Fintype I] {R : I → J → Prop} {c : Bool}

variable {D M : ℕ} {A : Finset ℕ} {q : ℕ → ℕ}

variable (L : Slots R m M D) (e : Checkpoints m D A q)

def Slots.row (L : Slots R m M D) (k : ℕ) : Exp I := push L.take (avg (slice (Fin m) k))

theorem Slots.row_law (g : k ≤ m) : Law (L.row k) := by
  have t := avg_law (slice_ne (Fin m) (by simpa : k ≤ Fintype.card (Fin m)))
  exact ⟨t.unit,fun a => t.pos fun S => a (L.take S)⟩

theorem Slots.row_mean (f : Act I) (k : ℕ) :
    L.row k f=mean (slice (Fin m) k) (fun S => f (L.take S)) := by
  rw [row,push_apply,avg_eval]

theorem Slots.row_cost (g : k ≤ m) : L.row k cost=(M:ℝ)*k := by
  rw [L.row_mean]
  apply mean_eq (slice_ne _ (by simpa))
  intro S v
  rw [cost,L.card,slice_mem.mp v,Nat.cast_mul]

theorem Slots.row_gain (g : k ≤ m) (h : 1 ≤ D*k) (f : Act I) (j : J) :
    ((D:ℝ)*k-1)*(L.row k f)^2 ≤ L.row k (demand (req R j)*f^2) := by
  apply (mul_le_mul_of_nonneg_left ((L.row_law g).jensen f)
    (sub_nonneg.mpr (by exact_mod_cast h : 1 ≤ (D:ℝ)*k))).trans
  rw [L.row_mean,L.row_mean,←mean_mul]
  apply mean_le
  intro S u
  apply mul_le_mul_of_nonneg_right _ (sq_nonneg _)
  rw [demand_apply]
  refine sub_le_sub ?_ le_rfl
  exact_mod_cast (by rw [←slice_mem.mp u];exact L.meets S j : D*k ≤ (req R j ∩ L.take S).card)

include e in
theorem Slots.at_zero (u : Low d f) (v : d < A.card) :
    f ∅=∑ i ∈ A,coeff A q 0 i*L.row (q i) f := by
  have a := (L.low u).reconstruct (S:=∅) e.dist v
    (fun i _ => by simp) (fun i r => by simpa using e.fit i r)
  have g (k : ℕ) : fiber (∅:Finset (Fin m)) k=slice (Fin m) k := by ext;simp
  simpa only [L.empty,card_empty,g,L.row_mean] using a

end
end EpsNets3D.Transversals.Rank
