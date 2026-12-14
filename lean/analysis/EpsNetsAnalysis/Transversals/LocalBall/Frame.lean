module

public import EpsNetsAnalysis.Transversals.LocalBall.Transfer
public import EpsNetsAnalysis.Transversals.LocalBall.Grid

@[expose] public section

namespace EpsNets3D.Transversals.LocalBall
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology
variable {k m n : ℕ} {x y t u a b g : ℝ}

structure Frame where
  p : Space
  q : Space
  unit : dist q p = 1

/-- 单点查询的球心径向外移到单位距离，保留对近邻的外侧裕量。 -/
theorem extend_ray {p q : Space} (a : 0 < dist q p) (b : dist q p ≤ 1) :
    ∃ z : Space, dist z p = 1 ∧ dist z q = 1 - dist q p ∧
    ∀ x : Space, dist x p ≤ 1 → ∀ h : ℝ, 0 ≤ h → 1+h ≤ dist x q → 1+h ≤ dist x z := by
  let r := dist q p
  let v := r⁻¹ • (q-p)
  have ar : 0 < r := a
  have br : r ≤ 1 := b
  have nr : ‖q-p‖ = r := (dist_eq_norm q p).symm
  have nv : ‖v‖ = 1 := by
    unfold v
    rw [norm_smul,Real.norm_eq_abs,abs_of_pos (inv_pos.mpr ar),nr,inv_mul_cancel₀ ar.ne']
  have eq : r • v = q-p := smul_inv_smul₀ ar.ne' _
  refine ⟨p+v,by rw [dist_eq_norm,add_sub_cancel_left,nv],?_,?_⟩
  · rw [dist_eq_norm,show p+v-q=(1-r) • v by rw [sub_smul,one_smul,eq]; abel,
      norm_smul,Real.norm_eq_abs,abs_of_nonneg (sub_nonneg.mpr br),nv,mul_one]
  intro x l h u w
  have e : x-q=(1-r) • (x-p) + r • (x-(p+v)) := by
    rw [sub_smul,one_smul,sub_add_eq_sub_sub,smul_sub r (x-p),eq]
    abel
  have s := norm_add_le ((1-r) • (x-p)) (r • (x-(p+v)))
  rw [←e,norm_smul,norm_smul,Real.norm_eq_abs,Real.norm_eq_abs,
    abs_of_nonneg (sub_nonneg.mpr br),abs_of_pos ar,
    ←dist_eq_norm,←dist_eq_norm,←dist_eq_norm] at s
  by_contra! f
  linarith only [s,w,mul_lt_mul_of_pos_left f ar,
    mul_le_mul_of_nonneg_left (l.trans (le_add_of_nonneg_right u)) (sub_nonneg.mpr br)]

open Lines.Lattice

theorem Frame.place (A : Frame) (h : 0 < k) (T : Finset (Site k)) (o : Kid k) :
    ∃ (F : Kid k → Space) (G : Test k → Space),
      F o = A.p ∧ (∀ i, dist (F i) A.p ≤ 2 * radius k) ∧
      (∀ j,dist (G j) A.q ≤ 2 * radius k) ∧
      ∀ i j, Margin (hit T j i) (radius k ^ 50) (F i) (G j) := by
  obtain ⟨X,Y,b,c,v⟩ := lift h T
  obtain ⟨f,hf⟩ := rotate (A.q-A.p) (by rw [←dist_eq_norm,A.unit])
  let L := fun x : Space => A.p + f (x - X o)
  have P : L (X o) = A.p := by simp [L]
  have iso (x y : Space) : dist (L x) (L y) = dist x y := by
    unfold L
    rw [dist_add_left,f.isometry.dist_eq,dist_sub_right]
  refine ⟨fun i => L (X i),fun j => L (Y j),P,?_,?_,?_⟩
  · intro i
    rw [←P,iso]
    linarith [(dist_triangle_right (X i) (X o) 0),b i,b o]
  · intro j
    have w : dist (L pole) A.q = dist (X o) 0 := by
      unfold L
      rw [map_sub,hf,show A.p+(A.q-A.p-f (X o))= A.q-f (X o) by abel,
        dist_eq_norm,sub_right_comm,sub_self,zero_sub,norm_neg,f.norm_map,dist_zero_right]
    have l := dist_triangle (L (Y j)) (L pole) A.q
    rw [w,iso] at l
    linarith [b o,c j]
  intro i j
  unfold Margin
  rw [iso]
  exact v i j

end
end EpsNets3D.Transversals.LocalBall
