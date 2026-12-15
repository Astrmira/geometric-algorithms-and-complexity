module

public import EpsNetsAnalysis.Transversals.Lines.Degree
public import EpsNetsAnalysis.Transversals.Lines.Avoid

@[expose] public section

namespace EpsNets3D.Transversals.Lines
noncomputable section
open scoped Classical
open Finset

open Prob Real Filter Topology
variable {A E : Type} [Fintype A] [DecidableEq A] [Fintype E] [DecidableEq E]
  {m n k : ℕ} {x y z : ℝ}

variable {F : E → Finset A} {D : ℕ}

omit [DecidableEq E] in
theorem sum_incident (F : E → Finset A) :
    ∑ i, ((incident F i).card:ℝ) = ∑ j, ((F j).card:ℝ) := by
  calc
    _ = ∑ i, ∑ j, if i ∈ F j then (1:ℝ) else 0 := by
      simp [incident]
    _ = _ := by rw [sum_comm];simp

def scale (k D : ℕ) : ℝ := (16*(D*(1/2:ℝ)^k))⁻¹

theorem Regular.mean (w : Regular F k D) :
    (Fintype.card A:ℝ)/512 ≤
      (toss A).avg (fun P => potential fun i => scale k D * degree F P i) := by
  let V := (D*(1/2:ℝ)^k)
  have p : 0 < D := (pow_pos (by decide : 0 < (2:ℕ)) k).trans_le w.rich
  have z : 0 < V := by unfold V;positivity
  have sc : 0 < scale k D := inv_pos.mpr (by positivity)
  have a : scale k D*V = 1/16 := by
    change (16*V)⁻¹ * V = 1/16
    field_simp
  have r (i : A) :
      scale k D * ((incident F i).card*(1/2:ℝ)^k)/4 - (scale k D)^2*(3*V^2)/2 ≤
        (toss A).avg (fun P => phi (scale k D*degree F P i)) := by
    simp only [phi,mul_pow,div_eq_mul_inv,Law.avg_sub,Law.avg_right,Law.avg_mul,w.first i]
    apply sub_le_sub le_rfl
    exact mul_le_mul_of_nonneg_right (mul_le_mul_of_nonneg_left (w.second i) (sq_nonneg _))
      (by norm_num)
  unfold potential
  rw [Law.avg_sum]
  refine le_trans ?_ (sum_le_sum (s:=univ) fun i _ => r i)
  simp only [sum_sub_distrib,sum_const,card_univ,nsmul_eq_mul,div_eq_mul_inv,←sum_mul,
    ←mul_sum,sum_incident,w.size]
  have e : (Fintype.card A:ℝ)*D ≤ 2*Fintype.card E*k := by exact_mod_cast w.mass
  have f := mul_le_mul_of_nonneg_right e
    (show 0 ≤ scale k D * (1/2:ℝ)^k by positivity)
  have u := congrArg (fun t => (Fintype.card A:ℝ)*t) a
  have v := congrArg (fun t => (Fintype.card A:ℝ)*t^2) a
  change scale k D * (D*(1/2:ℝ)^k)=_ at a
  unfold V at u v ⊢
  linarith only [f,u,v]

def useful (F : E → Finset A) (S : A → Bool) := univ.filter fun j => absent S (F j)

def weights (F : E → Finset A) (W : Finset E) (i : A) :=
  ∑ j ∈ W, if i ∈ F j then scale k D else 0

omit [Fintype A] [Fintype E] [DecidableEq E] in
theorem weights_nonneg (F : E → Finset A) (W : Finset E) (i : A) :
    0 ≤ weights (k:=k) (D:=D) F W i :=
  sum_nonneg fun _ _ => by unfold scale;split <;> positivity

omit [Fintype A] [DecidableEq E] in
theorem weights_on (F : E → Finset A) (P : A → Bool) (i : A) :
    weights (k:=k) (D:=D) F (useful F P) i = scale k D * degree F P i := by
  unfold weights useful degree incident
  rw [sum_filter,mul_sum,sum_filter]
  apply sum_congr rfl
  intro j _
  unfold vacant
  split_ifs <;> simp

end
end EpsNets3D.Transversals.Lines
