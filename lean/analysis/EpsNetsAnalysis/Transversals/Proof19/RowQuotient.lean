module

public import EpsNetsAnalysis.Transversals.Proof19.ProjectiveSum

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Code
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {I J F : Type} [Fintype I] [Field F] [Fintype F]
  {S T : Finset I} {i j : I} {a b c : I → F} {d t τ : ℕ}
  {f g : Act I} {D : (I → F) → ℝ}
  {l : Option F ↪ I} {H : J → Option F ↪ I} {e : J} {A B : Finset J}
  {r : F}

def coord (l : Option F ↪ I) (x y : F) := atom (l (some 0)) x + atom (l none) y

def pair (l : Option F ↪ I) := bit (l (some 0)) * bit (l none)

omit [Fintype I] in
theorem in_column (l : Option F ↪ I) (s : Option F) (x : F) :
    InBox (row l) (atom (l s) x) := by
  intro i t
  have v : i ≠ l s := fun k => t (k ▸ mem_row s)
  simp [atom,v]

omit [Fintype I] in
theorem one_step (l : Option F ↪ I) (r x : F) :
    Dual l (atom (l (some r)) x - coord l x (r*x)) := by
  constructor
  · intro i h
    simp only [coord,Pi.add_apply,Pi.sub_apply]
    rw [in_column l _ _ i h,in_column l _ _ i h,in_column l _ _ i h]
    simp
  simp only [coord,sub_eq_add_neg,syn_add,syn_neg,syn_atom,tag,zero_mul]
  simp

theorem finite_direction (h : Expands H τ) (p : 2*(wt a+2) ≤ τ) (e : J) (r x : F) :
    density H τ (a + atom (H e (some r)) x) = density H τ (a + coord (H e) x (r*x)) := by
  have w := one_der (one_step (H e) r x) (show 1 ≤ τ by omega)
  have u := add_le a (atom (H e (some r)) x)
  have v := atom_wt (H e (some r)) x
  have c := add_le a (coord (H e) x (r*x))
  have k : wt (coord (H e) x (r*x)) ≤ 2 :=
    (add_le ..).trans (Nat.add_le_add (atom_wt ..) (atom_wt ..))
  suffices z : Der H τ (a + atom (H e (some r)) x) ↔
      Der H τ (a + coord (H e) x (r*x)) by simp only [density,z]
  exact stable h (by omega) (by omega) (by rwa [add_sub_add_left_eq_sub])

theorem shifted_row (h : Expands H τ) (p : 2*(wt a+2) ≤ τ) (e : J) :
    eval (fun u => density H τ (a+u)) (demand (row (H e))) =
      Fintype.card F * eval (fun u => density H τ (a+u)) (pair (H e)) := by
  let R (x y : F) := density H τ (a + coord (H e) x y)
  have q (y : F) : R 0 y = density H τ (a+atom (H e none) y) := by
    have z : atom (H e (some 0)) (0:F) = 0 := by ext;simp [atom]
    simp [R,coord,z]
  have z : R 0 0 = density H τ a := by
    rw [q,show atom (H e none) (0:F) = 0 from by ext;simp [atom],add_zero]
  have v : R 0 = fun y => density H τ (a+atom (H e none) y) := funext q
  have u := projective_sum R
  rw [z,v] at u
  rw [demand,line,row,sum_image (H e).injective.injOn,map_sub,map_sum,Fintype.sum_option,eval_unit,
    pair,bit_pair]
  simp only [on_bit,finite_direction h p,add_zero]
  exact sub_eq_iff_eq_add.mpr (u.trans (add_comm ..))

end
end EpsNets3D.Transversals.Hard.Code
