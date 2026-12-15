module

public import EpsNetsAnalysis.Transversals.Transfer16.Transfer

@[expose] public section

namespace EpsNets3D.Transversals.Transfer16
noncomputable section
open scoped Classical
open Finset

open Nav Fusion16
variable {I J G A B : Type} {R : I → J → Prop} {g b d : ℕ}

open Embedding16 Polar16
variable {H : ℝ} [Fintype A]

variable [Fintype I] [Fintype J] [Nonempty J]

def realRow (x : A → ℤ) (i : A) := (x i:ℝ)

omit [Nonempty J] in
/-- 任意有限整数矩阵都满足某一统一界。 -/
theorem bounds (u : I → A → ℤ) (v : J → A → ℤ) :
    ∃ n : ℕ,4 ≤ (n:ℝ) ∧ (Fintype.card A:ℝ) ≤ n ∧
      (∀ i,small n 1 (realRow (u i))) ∧ (∀ j,small n 1 (realRow (v j))) := by
  let f := fun z : I × A => (u z.1 z.2).natAbs
  let g := fun z : J × A => (v z.1 z.2).natAbs
  let n := 4+Fintype.card A+univ.sup f+univ.sup g
  refine ⟨n,by exact_mod_cast (by unfold n; omega : 4 ≤ n),
    by exact_mod_cast (by unfold n; omega : Fintype.card A ≤ n),?_,?_⟩
  · intro i a
    apply one_budget
    rw [realRow,←Int.cast_abs,←Int.natCast_natAbs,Int.cast_natCast]
    have h : (u i a).natAbs ≤ univ.sup f := le_sup (f:=f) (mem_univ (i,a))
    exact Nat.cast_le.mpr (by unfold n;omega)
  intro j a
  apply one_budget
  rw [realRow,←Int.cast_abs,←Int.natCast_natAbs,Int.cast_natCast]
  have h : (v j a).natAbs ≤ univ.sup g := le_sup (f:=g) (mem_univ (j,a))
  exact Nat.cast_le.mpr (by unfold n;omega)

omit [Fintype A] in
theorem realRow_inj : Function.Injective (realRow (A:=A)) :=
  fun _ _ h => funext fun i => Int.cast_injective (congrFun h i)

/-- 只假设行、列各自互异和整数点积的正负余量。列可诱导相同的集合。 -/
theorem exact_copy (p : Solvable R) (l : opt R ≤ g) (a : 1 ≤ b) (n : g ≤ 4^b)
    (u : I → A → ℤ) (v : J → A → ℤ) (i : Function.Injective u) (j : Function.Injective v)
    (yes : ∀ x y,R x y → 1 ≤ ∑ k,u x k*v y k)
    (no : ∀ x y,¬R x y → ∑ k,u x k*v y k ≤ -1) :
    Fintype.card (Item I (Fin g) J) = Fintype.card I + g * Fintype.card J ∧
    ∃ P : Item I (Fin g) J → Space (Fintype.card A+1+16*b),Function.Injective P ∧ Valid P ∧
      (∀ x k,∃ z : ℤ,P x k=z) ∧ Eucl P = copy R (Fin g) ∧
      opt (Eucl P) = opt R ∧ lp (Eucl P) = lp R := by
  obtain ⟨m,h,s,t,w⟩ := bounds u v
  have cast (x y) : dot (realRow (u x)) (realRow (v y)) = ((∑ k,u x k*v y k:ℤ):ℝ) :=
    by simp [dot,realRow]
  let T : Matrix R A m := ⟨fun x => realRow (u x),fun y => realRow (v y),
    realRow_inj.comp i,realRow_inj.comp j,fun _ _ => ⟨_,rfl⟩,fun _ _ => ⟨_,rfl⟩,h,s,t,w,
    fun x y e => by rw [cast];exact_mod_cast yes x y e,
    fun x y e => by rw [cast];exact_mod_cast no x y e,⟨m,by simp⟩⟩
  obtain ⟨P,b,c,e,f⟩ := transfer p l a n le_rfl T
  refine ⟨by simp [Item],P,b,c,?_,f⟩
  intro x k
  obtain ⟨z,t,_⟩ := e x k
  exact ⟨z,t⟩

end
end EpsNets3D.Transversals.Transfer16
