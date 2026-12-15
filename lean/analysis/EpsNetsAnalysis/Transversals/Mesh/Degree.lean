module

public import EpsNetsAnalysis.BranchInscribed
public import Mathlib.Algebra.Polynomial.BigOperators

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open EpsNets3D.Branch

namespace Mesh
open Polynomial

variable {I : Type}


theorem linear (x y : ℝ) : (blend x y).natDegree ≤ 1 := by
  unfold blend
  refine (natDegree_add_le _ _).trans (max_le (natDegree_mul_le.trans ?_)
    (natDegree_mul_le.trans ?_))
  · rw [natDegree_C,add_zero]
    exact (natDegree_sub_le _ _).trans (by simp)
  simp

theorem quad (x y : ℝ) : ((blend x y)^2).natDegree ≤ 2 :=
  natDegree_pow_le.trans ((Nat.mul_le_mul_left 2 (linear x y)).trans_eq (by decide))

theorem deg {n : ℕ} (M : Matrix (Fin n) (Fin n) ℝ[X])
    (h : ∀ i j, (M i j).natDegree ≤ 2) : M.det.natDegree ≤ n * 2 := by
  rw [Matrix.det_apply]
  apply natDegree_sum_le_of_forall_le
  intro s _
  refine (natDegree_smul_le _ _).trans ((natDegree_prod_le _ _).trans ?_)
  simpa using (Finset.sum_le_sum (s:=univ) fun i _ => h (s i) i)

theorem absent {n : ℕ} (P : ℝ → Matrix (Fin n) (Fin n) ℝ)
    (R : Matrix (Fin n) (Fin n) ℝ[X])
    (e : ∀ t : ℝ, (evalRingHom t).mapMatrix R = P t)
    (h : ∀ i j, (R i j).natDegree ≤ 2)
    (g : (P 0).det ≠ 0) :
    ∃ S : Finset ℝ, S.card ≤ n*2 ∧ ∀ t, t ∉ S → (P t).det ≠ 0 := by
  have u (t : ℝ) : eval t R.det = (P t).det := by
    change evalRingHom t R.det = _
    rw [RingHom.map_det,e]
  have z : R.det ≠ 0 := fun h₀ => g (by rw [← u,h₀,eval_zero])
  refine ⟨R.det.roots.toFinset,(Multiset.toFinset_card_le _).trans
    ((card_roots' _).trans (deg R h)),?_⟩
  intro t ht f
  exact ht (Multiset.mem_toFinset.mpr ((mem_roots z).mpr ((u t).trans f)))

theorem avoid4 (P Q : I → Pt) (q : Quad I) (h : Good4 P q) :
    ∃ S : Finset ℝ, S.card ≤ 10 ∧ ∀ t, t ∉ S → Good4 (move P Q t) q := by
  by_cases hq : Function.Injective q
  · let R (i : Fin 4) : Fin 4 → ℝ[X] :=
      ![1,blend (P (q i)).1 (Q (q i)).1, blend (P (q i)).2.1 (Q (q i)).2.1,
        blend (P (q i)).2.2 (Q (q i)).2.2]
    have he (t : ℝ) :
        (evalRingHom t).mapMatrix (Matrix.of R) = matrix4 (move P Q t) q := by
      ext i j
      fin_cases j <;> simp [R,blend,matrix4,coords,row,move] <;> ring
    have hd (i j : Fin 4) : ((Matrix.of R) i j).natDegree ≤ 2 := by
      fin_cases j <;> simp [R] <;> exact (linear _ _).trans (by decide)
    obtain ⟨S,hs,hu⟩ := absent _ _ he hd (by simpa using h hq)
    exact ⟨S,hs.trans (by decide),fun t ht _ => hu t ht⟩
  exact ⟨∅,by simp,fun _ _ g => (hq g).elim⟩

set_option maxHeartbeats 650000 in
theorem avoid5 (P Q : I → Pt) (q : Five I) (h : Good5 P q) :
    ∃ S : Finset ℝ, S.card ≤ 10 ∧ ∀ t, t ∉ S → Good5 (move P Q t) q := by
  by_cases hq : Function.Injective q
  · let R (i : Fin 5) : Fin 5 → ℝ[X] :=
      let x := blend (P (q i)).1 (Q (q i)).1
      let y := blend (P (q i)).2.1 (Q (q i)).2.1
      let z := blend (P (q i)).2.2 (Q (q i)).2.2
      ![1,x,y,z,x^2+y^2+z^2]
    have he (t : ℝ) :
        (evalRingHom t).mapMatrix (Matrix.of R) = matrix5 (move P Q t) q := by
      ext i j
      fin_cases j <;> simp [R,blend,matrix5,norm3,move] <;> ring
    have hd (i j : Fin 5) : ((Matrix.of R) i j).natDegree ≤ 2 := by
      fin_cases j <;> simp [R]
      · exact (linear _ _).trans (by decide)
      · exact (linear _ _).trans (by decide)
      · exact (linear _ _).trans (by decide)
      exact (natDegree_add_le _ _).trans (max_le
        ((natDegree_add_le _ _).trans (max_le (quad _ _) (quad _ _))) (quad _ _))
    obtain ⟨S,hs,hu⟩ := absent _ _ he hd (by simpa using h hq)
    exact ⟨S,hs,fun t ht _ => hu t ht⟩
  exact ⟨∅,by simp,fun _ _ g => (hq g).elim⟩

end Mesh

end
end EpsNets3D.Transversals.Treetop
