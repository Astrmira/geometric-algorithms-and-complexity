module

public import EpsNetsAnalysis.Transversals.Dyadic16.Bound
public import EpsNetsAnalysis.Transversals.Transfer16.Strict
public import EpsNetsAnalysis.Transversals.Polar16.Growth

@[expose] public section

namespace EpsNets3D.Transversals.Dyadic16
noncomputable section
open scoped Classical
open Finset

open BinaryGrid Grid Nav Fusion16
variable {I J E : Type} {k h q i B x y : ℕ} {s : Bool}

open Shared Transfer16 Embedding16 Tower Polar16
variable {d n : ℕ}

abbrev Place (k : ℕ) := Transfer16.Axis (Dyadic16.Axis k) (Fin (2*(8*k)))

theorem size (k : ℕ) : Fintype.card (Place k)+3=20*k+5 := by
  simp [Place,Transfer16.Axis,Dyadic16.Axis]
  omega

theorem room (p : 1 ≤ k) :
    (Fintype.card (Core k k):ℝ)*(kappa (Fintype.card (Place k)+3)+1) < 2^(48*k^2) := by
  rw [size]
  have b : kappa (20*k+5)+1 ≤ 2^(8*(4*k+1)+1) := by
    have h : kappa (20*k+5) ≤ 2^(8*(4*k+1)) := by
      apply (volume_kappa _).trans
      rw [show 20*k+5=5*(4*k+1) by omega,pow_mul,pow_mul]
      exact pow_le_pow_left₀ (by norm_num) (by norm_num) _
    rw [pow_succ]
    linarith only [h,one_le_pow₀ (by norm_num : (1:ℝ)≤2) (n:=8*(4*k+1))]
  have a : (Fintype.card (Core k k):ℝ) ≤ 2^(2*k*k+2*k+1) := by
    exact_mod_cast count_core p le_rfl
  apply lt_of_le_of_lt (mul_le_mul a b (by unfold kappa;positivity) (by positivity))
  rw [←pow_add]
  exact pow_lt_pow_right₀ (by norm_num) (by nlinarith [Nat.mul_le_mul_left k p])

theorem both (p : 1 ≤ k) (a : 25*k ≤ d) (s : 2^(48*k^2) ≤ n) :
    Example d n (2^k+28) (((k:ℝ)*(k+3)/8)*2^k/(2^k+28)) (6*n*2^(288*k)) := by
  let _ := exists_query p p
  let m := Fintype.card (Rows k k)
  let R := Transfer16.copy (board k k) (Fin m)
  have f : Solvable (board k k) := possible (positive p p)
  have g : Solvable R := (liftCover f.all _).solvable
  have l : opt (board k k) ≤ Fintype.card (Fin m) := by rw [Fintype.card_fin];exact f.cap
  obtain ⟨w,u,q⟩ := g.optimal
  let B : Ledger (Core k k) (lp R) (opt R) :=
    ⟨R,R,w,u,q,fun _ o => Nat.cast_le.mpr o.opt_le⟩
  obtain ⟨W⟩ := codes (G:=Fin m) p (by rw [Fintype.card_fin];exact rows_le p le_rfl)
  have T : Nonempty (Encoded B.earns B.allows (Place k) (2^(288*k))) := by
    have h : ((height k k)^8)^9 = 2^(288*k) := by
      rw [height,show (4:ℝ)=2^2 by norm_num,←pow_mul,←pow_mul,←pow_mul]
      ring_nf
    rw [←h]
    exact ⟨encoded (matrix k p) W⟩
  obtain ⟨Q⟩ := T
  have c : lp R + fee ≤ 2^k+28 := by
    have z : lp R ≤ 2^k := by
      unfold R
      rw [fractional f l]
      simpa using budget (R:=tests k k) (N:=2^k) (positive p p)
    unfold fee
    linarith only [z,volume_kappa 3]
  have v : 1 < n :=
    lt_of_lt_of_le (one_lt_pow₀ (by decide : 1 < (2:ℕ)) (by positivity)) s
  refine hardness B Q (one_le_pow₀ (by norm_num)) v (by rw [size];omega)
    ((room p).trans_le (by exact_mod_cast s)) c (by positivity) ?_
  apply (mul_le_mul_of_nonneg_left c (by positivity :
    (0:ℝ) ≤ ((k:ℝ)*(k+3)/8)*2^k/(2^k+28))).trans
  rw [div_mul_cancel₀ _ (by positivity)]
  unfold R
  rw [Transfer16.integral f l]
  have t : (k:ℝ)*(k+3)*2^k ≤ 4*(2*(opt (board k k):ℝ)) := by
    exact_mod_cast (rows k p).symm.le.trans (Nat.mul_le_mul_left 4 (lower p p))
  linarith only [t]

end
end EpsNets3D.Transversals.Dyadic16
