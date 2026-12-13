module

public import EpsNetsAnalysis.Transversals.Hyperbolic.Guard

@[expose] public section

namespace EpsNets3D.Transversals.Hyp
noncomputable section
open scoped Classical
open Finset


open Nav Filter Topology
variable {I J K H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {x y z : I → H} {u v w : H} {r s m a b : ℝ} {d n : ℕ}

variable {R : I → J → Prop} {U : I → Space (d+1)} {p : J → Space (d+1)}

variable {Y : J → Space d} {X : I → Space d} {B : I → ℝ}

def rowspace (X : I → Space d) (B : I → ℝ) (Y : J → Space d) (i : I) (j : J) :=
  B i < inner ℝ (X i) (Y j)

def ray (u : Space d) := axis (append 1 u)
def tilt (u : Space d) (b : ℝ) := append (-1) (b⁻¹ • u)

theorem top_ne (u : Space d) : append 1 u ≠ 0 := by
  intro e
  simpa using congrArg (fun x : Space (d+1) => x 0) e

theorem ray_head (u : Space d) : ray u 0 = ‖append 1 u‖⁻¹ := by simp [ray,axis]

theorem ray_inj (d : ℕ) : Function.Injective (@ray d) := by
  intro u v e
  have t := congrArg (fun x : Space (d+1) => x 0) e
  simp only [ray_head] at t
  unfold ray axis at e
  rw [t] at e
  exact tail_inj _ _ (smul_right_injective _ (inv_ne_zero (norm_ne_zero_iff.mpr (top_ne v))) e)

theorem tilt_test (u v : Space d) (b : ℝ) (h : 0 < b) :
    0 < inner ℝ (tilt u b) (ray v) ↔ b < inner ℝ u v := by
  have l := norm_pos_iff.mpr (top_ne v)
  rw [ray,axis,real_inner_smul_right,tilt,dot,real_inner_smul_left,
    mul_pos_iff_of_pos_left (by positivity),←div_eq_inv_mul]
  field_simp
  constructor <;> intro e <;> linarith

variable [Fintype I] [Fintype J]

theorem prepare (t : Function.Injective Y) (z : ∀ i,0 < B i) :
    ∃ U, Setup (rowspace X B Y) U (fun j => ray (Y j)) := by
  let p (i : I) (j : J) := inner ℝ (tilt (X i) (B i)) (ray (Y j))
  obtain ⟨M,h⟩ := (Set.finite_range (fun u : I × J => (p u.1 u.2)⁻¹)).bddAbove
  let s (i : I) := max M 0 + 2 + (((Fintype.equivFin I) i).val:ℝ)
  let U (i : I) := s i • tilt (X i) (B i)
  have e (i) : U i 0 = -s i := by simp [U,tilt]
  have g (i) : 1 < s i := by unfold s;linarith [le_max_right M 0, Nat.cast_nonneg (α:=ℝ) ((Fintype.equivFin I) i).val]
  refine ⟨U,?_,fun i => by rw [e];linarith [g i],(ray_inj _).comp t,
    fun _ => axis_norm (top_ne _),fun j => ?_,?_,?_⟩
  · intro i j w
    have a := congrArg (fun u : Space (d+1) => u 0) w
    simp only [e,neg_inj,s,add_right_inj,Nat.cast_inj] at a
    exact (Fintype.equivFin I).injective (Fin.ext a)
  · rw [ray_head]
    exact inv_pos.mpr (norm_pos_iff.mpr (top_ne _))
  · intro i j b
    have v : 0 < p i j := (tilt_test _ _ _ (z i)).mpr b
    have k : (p i j)⁻¹ ≤ M := h ⟨(i,j),rfl⟩
    rw [show U i=s i • tilt (X i) (B i) from rfl,real_inner_smul_left]
    change 1 < s i*p i j
    rw [←div_lt_iff₀ v,one_div]
    unfold s
    linarith [le_max_left M 0,Nat.cast_nonneg (α:=ℝ) ((Fintype.equivFin I) i).val]
  intro i j b
  have v : p i j ≤ 0 := le_of_not_gt (mt (tilt_test _ _ _ (z i)).mp b)
  rw [show U i=s i • tilt (X i) (B i) from rfl,real_inner_smul_left]
  exact lt_of_le_of_lt (mul_nonpos_of_nonneg_of_nonpos (by linarith [g i] : 0 ≤ s i) v) zero_lt_one

end
end EpsNets3D.Transversals.Hyp
